import { Injectable, computed, inject, signal } from "@angular/core";
import { firstValueFrom } from "rxjs";
import { NotificationService } from "../../core/services/notification.service";
import { AuthStore } from "../../core/store/auth.store";
import { PushClientError, PushClientService } from "./push-client.service";
import {
  PushConfig,
  PushDevice,
  PushDeviceStatus,
  PushService,
} from "./push.service";

interface StoredPushDevice {
  deviceId: number;
  endpoint: string;
}

const STORAGE_KEY = "nk:push-device";

function readStoredDevice(): StoredPushDevice | null {
  try {
    const raw = localStorage.getItem(STORAGE_KEY);
    if (!raw) return null;
    const parsed = JSON.parse(raw) as StoredPushDevice;
    return typeof parsed?.deviceId === "number" && typeof parsed?.endpoint === "string"
      ? parsed
      : null;
  } catch {
    return null;
  }
}

/**
 * Estado de Web Push del dispositivo actual para la sesión abierta.
 *
 * Vive en la raíz para que el heartbeat de presencia siga corriendo mientras
 * la app esté visible aunque el usuario no esté en su perfil. El registro y la
 * baja siempre requieren una acción explícita del usuario.
 */
@Injectable({ providedIn: "root" })
export class PushDeviceSessionService {
  private readonly push = inject(PushService);
  private readonly client = inject(PushClientService);
  private readonly notifications = inject(NotificationService);
  private readonly authStore = inject(AuthStore);

  private heartbeatTimer: ReturnType<typeof setInterval> | null = null;
  private started = false;
  private generation = 0;

  readonly supported = signal(this.client.isSupported());
  readonly config = signal<PushConfig | null>(null);
  readonly loading = signal(true);
  readonly busy = signal(false);
  readonly devices = signal<PushDevice[]>([]);
  readonly currentDeviceId = signal<number | null>(null);
  readonly currentStatus = signal<PushDeviceStatus | null>(null);
  readonly permissionDenied = signal(this.client.permission() === "denied");

  readonly isSuperAdmin = computed(() =>
    (this.authStore.user()?.roles ?? []).includes("SUPERADMIN"),
  );

  readonly visible = computed(() =>
    this.supported() && !this.isSuperAdmin() && this.config()?.enabled === true,
  );

  readonly currentDevice = computed(() => {
    const id = this.currentDeviceId();
    return id == null ? null : this.devices().find((device) => device.id === id) ?? null;
  });

  readonly activeHere = computed(() =>
    this.currentDeviceId() !== null && this.currentStatus() !== "invalid",
  );

  readonly statusTitle = computed(() => {
    if (!this.activeHere()) return "Notificaciones desactivadas en este dispositivo";
    const status = this.currentStatus();
    if (status === "online") return "Notificaciones activas";
    if (status === "offline") return "Notificaciones activas · sin conexión reciente";
    return "Notificaciones activas en este dispositivo";
  });

  readonly statusDetail = computed(() => {
    if (!this.activeHere()) {
      return "Actívalas para recibir avisos importantes aunque no tengas la aplicación abierta.";
    }
    if (this.currentStatus() === "offline") {
      return "El dispositivo no ha reportado recientemente, pero seguirá recibiendo los envíos.";
    }
    return "Recibirás avisos en este dispositivo mientras la suscripción esté vigente.";
  });

  async start(): Promise<void> {
    if (this.started) return;
    this.started = true;
    this.supported.set(this.client.isSupported());
    this.permissionDenied.set(this.client.permission() === "denied");
    const current = ++this.generation;

    if (!this.supported() || this.isSuperAdmin()) {
      this.loading.set(false);
      return;
    }

    try {
      const config = await firstValueFrom(this.push.getConfig());
      if (current !== this.generation) return;
      this.config.set(config);
      this.loading.set(false);
      if (config.enabled) await this.syncState(current);
    } catch {
      if (current === this.generation) this.loading.set(false);
    }
  }

  stop(): void {
    this.generation += 1;
    this.started = false;
    this.stopHeartbeat();
    this.config.set(null);
    this.loading.set(true);
    this.busy.set(false);
    this.devices.set([]);
    this.currentDeviceId.set(null);
    this.currentStatus.set(null);
  }

  onVisibilityChange(): void {
    if (document.visibilityState === "visible" && this.activeHere()) this.sendHeartbeat();
  }

  onOnline(): void {
    if (this.activeHere()) this.sendHeartbeat();
  }

  async activate(): Promise<void> {
    const config = this.config();
    if (!config?.enabled || this.busy()) return;
    const current = this.generation;
    this.busy.set(true);
    try {
      const payload = await this.client.subscribe(config.publicKey);
      const result = await firstValueFrom(this.push.register(payload));
      if (current !== this.generation) return;
      this.saveStored({ deviceId: result.device.id, endpoint: payload.endpoint });
      this.currentDeviceId.set(result.device.id);
      this.currentStatus.set(result.device.status);
      this.permissionDenied.set(false);
      await this.refreshMine();
      if (current !== this.generation) return;
      this.startHeartbeat();
      this.notifications.success(
        "Notificaciones activadas",
        "Este dispositivo recibirá los avisos de la cuenta.",
      );
    } catch (error) {
      if (error instanceof PushClientError) {
        this.permissionDenied.set(this.client.permission() === "denied");
        this.notifications.error("No se pudo activar", error.message);
      }
    } finally {
      this.busy.set(false);
    }
  }

  async deactivateCurrent(): Promise<void> {
    const id = this.currentDeviceId();
    this.stopHeartbeat();
    if (id != null) {
      try {
        await firstValueFrom(this.push.unregisterOwn(id));
      } catch {
        // Si el registro ya no existe, igualmente se limpia la suscripción local.
      }
    }
    await this.client.unsubscribe();
    this.clearStored();
    this.currentDeviceId.set(null);
    this.currentStatus.set(null);
    await this.refreshMine();
    this.notifications.success("Notificaciones desactivadas");
  }

  async removeDevice(device: PushDevice): Promise<void> {
    try {
      await firstValueFrom(this.push.unregisterOwn(device.id));
      if (device.id === this.currentDeviceId()) {
        this.stopHeartbeat();
        this.clearStored();
        this.currentDeviceId.set(null);
        this.currentStatus.set(null);
        await this.client.unsubscribe();
      }
      await this.refreshMine();
      this.notifications.success("Dispositivo eliminado");
    } catch {
      // El interceptor global muestra el error.
    }
  }

  private async syncState(generation: number): Promise<void> {
    await this.refreshMine();
    if (generation !== this.generation) return;

    const subscription = await this.client.getExistingSubscription();
    if (generation !== this.generation) return;
    const stored = readStoredDevice();

    if (!subscription) {
      if (stored) this.clearStored();
      this.currentDeviceId.set(null);
      this.currentStatus.set(null);
      return;
    }

    const owned = stored
      ? this.devices().find((device) => device.id === stored.deviceId)
      : null;
    if (stored && owned && stored.endpoint === subscription.endpoint) {
      this.currentDeviceId.set(stored.deviceId);
      this.currentStatus.set(owned.status);
      this.startHeartbeat();
      this.sendHeartbeat();
      return;
    }

    // La suscripción del navegador puede pertenecer a otra cuenta o registro
    // revocado: no se toca hasta que el usuario la active explícitamente.
    if (stored) this.clearStored();
    this.currentDeviceId.set(null);
    this.currentStatus.set(null);
  }

  private startHeartbeat(): void {
    this.stopHeartbeat();
    const interval = Math.max(15_000, this.config()?.heartbeatIntervalMs ?? 60_000);
    this.heartbeatTimer = setInterval(() => {
      if (document.visibilityState === "visible" && navigator.onLine !== false) {
        this.sendHeartbeat();
      }
    }, interval);
  }

  private stopHeartbeat(): void {
    if (this.heartbeatTimer != null) {
      clearInterval(this.heartbeatTimer);
      this.heartbeatTimer = null;
    }
  }

  private sendHeartbeat(): void {
    const id = this.currentDeviceId();
    if (id == null) return;
    this.push.heartbeat(id).subscribe({
      next: (response) => {
        if (id !== this.currentDeviceId()) return;
        this.currentStatus.set(response.device.status);
        const updated = response.device;
        this.devices.update((list) =>
          list.map((device) => (device.id === updated.id ? updated : device)),
        );
      },
      error: (error) => {
        if (error?.status === 404 || error?.status === 410) void this.handleRevoked(id);
      },
    });
  }

  private async handleRevoked(revokedId: number): Promise<void> {
    if (revokedId !== this.currentDeviceId()) return;
    this.stopHeartbeat();
    this.clearStored();
    this.currentDeviceId.set(null);
    this.currentStatus.set(null);
    await this.client.unsubscribe();
    await this.refreshMine();
    if (this.visible()) {
      this.notifications.info(
        "Notificaciones desactivadas",
        "Este dispositivo ya no está registrado. Puedes activarlas de nuevo cuando quieras.",
      );
    }
  }

  private async refreshMine(): Promise<void> {
    try {
      const response = await firstValueFrom(this.push.listMine());
      this.devices.set(response.devices);
    } catch {
      // El estado propio se refresca en el próximo evento.
    }
  }

  private saveStored(value: StoredPushDevice): void {
    try {
      localStorage.setItem(STORAGE_KEY, JSON.stringify(value));
    } catch {
      // Sin almacenamiento local el heartbeat se resuelve al reabrir la app.
    }
  }

  private clearStored(): void {
    try {
      localStorage.removeItem(STORAGE_KEY);
    } catch {
      // ignore
    }
  }
}
