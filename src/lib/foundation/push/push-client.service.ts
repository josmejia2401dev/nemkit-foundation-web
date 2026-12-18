import { Injectable } from '@angular/core';
import { PushPlatform, PushRegistrationPayload } from './push.service';

export type PushClientErrorCode = 'unsupported' | 'denied' | 'subscribe_failed';

export class PushClientError extends Error {
  constructor(readonly code: PushClientErrorCode, message: string) {
    super(message);
    this.name = 'PushClientError';
  }
}

const SW_URL = '/push-sw.js';
const SW_SCOPE = '/';

function urlBase64ToUint8Array(value: string): Uint8Array<ArrayBuffer> {
  const padding = '='.repeat((4 - (value.length % 4)) % 4);
  const base64 = (value + padding).replace(/-/g, '+').replace(/_/g, '/');
  const raw = atob(base64);
  const output = new Uint8Array(raw.length);
  for (let index = 0; index < raw.length; index += 1) output[index] = raw.charCodeAt(index);
  return output;
}

function arrayBufferToBase64Url(buffer: ArrayBuffer): string {
  const bytes = new Uint8Array(buffer);
  let binary = '';
  for (let index = 0; index < bytes.length; index += 1) binary += String.fromCharCode(bytes[index]);
  return btoa(binary).replace(/\+/g, '-').replace(/\//g, '_').replace(/=+$/g, '');
}

function sameKey(left: ArrayBuffer | null | undefined, right: Uint8Array<ArrayBuffer>): boolean {
  if (!left) return false;
  const leftBytes = new Uint8Array(left);
  if (leftBytes.length !== right.length) return false;
  for (let index = 0; index < leftBytes.length; index += 1) {
    if (leftBytes[index] !== right[index]) return false;
  }
  return true;
}

export function detectPushPlatform(): PushPlatform {
  if (typeof navigator === 'undefined') return 'other';
  const ua = navigator.userAgent ?? '';
  if (/android/i.test(ua)) return 'android';
  if (/iphone|ipad|ipod/i.test(ua)) return 'ios';
  if (/windows|macintosh|mac os x|linux|cros/i.test(ua)) return 'desktop';
  return 'other';
}

export function detectDeviceLabel(): string {
  if (typeof navigator === 'undefined') return 'Dispositivo';
  const ua = navigator.userAgent ?? '';
  const platform = /android/i.test(ua)
    ? 'Android'
    : /iphone|ipad|ipod/i.test(ua)
      ? 'iOS'
      : /windows/i.test(ua)
        ? 'Windows'
        : /macintosh|mac os x/i.test(ua)
          ? 'macOS'
          : /linux/i.test(ua)
            ? 'Linux'
            : 'Dispositivo';
  const browser = /edg\//i.test(ua)
    ? 'Edge'
    : /opr\/|opera/i.test(ua)
      ? 'Opera'
      : /chrome|crios/i.test(ua)
        ? 'Chrome'
        : /firefox|fxios/i.test(ua)
          ? 'Firefox'
          : /safari/i.test(ua)
            ? 'Safari'
            : 'Navegador';
  return `${platform} · ${browser}`.slice(0, 80);
}

/**
 * Cliente Web Push del navegador: encapsula permiso, Service Worker,
 * suscripción y conversión al contrato de `POST /foundation/push/devices`.
 */
@Injectable({ providedIn: 'root' })
export class PushClientService {
  isSupported(): boolean {
    return typeof window !== 'undefined'
      && typeof navigator !== 'undefined'
      && 'serviceWorker' in navigator
      && 'PushManager' in window
      && 'Notification' in window;
  }

  permission(): NotificationPermission {
    return this.isSupported() ? Notification.permission : 'denied';
  }

  async getExistingSubscription(): Promise<PushSubscription | null> {
    if (!this.isSupported()) return null;
    const registration = await navigator.serviceWorker.getRegistration(SW_SCOPE);
    if (!registration?.pushManager) return null;
    return registration.pushManager.getSubscription();
  }

  async subscribe(publicKey: string): Promise<PushRegistrationPayload> {
    if (!this.isSupported()) {
      throw new PushClientError('unsupported', 'Este navegador no soporta notificaciones push.');
    }
    if (!publicKey) {
      throw new PushClientError('subscribe_failed', 'El servidor no tiene Web Push configurado.');
    }

    const permission = Notification.permission === 'default'
      ? await this.requestPermission()
      : Notification.permission;
    if (permission !== 'granted') {
      throw new PushClientError('denied', 'Debes permitir las notificaciones en este dispositivo.');
    }

    const applicationServerKey = urlBase64ToUint8Array(publicKey);
    try {
      const registration = await navigator.serviceWorker.register(SW_URL, { scope: SW_SCOPE });
      const activeRegistration = await navigator.serviceWorker.ready;
      const manager = (activeRegistration ?? registration).pushManager;
      let subscription = await manager.getSubscription();
      if (subscription && !sameKey(subscription.options.applicationServerKey, applicationServerKey)) {
        await subscription.unsubscribe();
        subscription = null;
      }
      if (!subscription) {
        subscription = await manager.subscribe({ userVisibleOnly: true, applicationServerKey });
      }
      return this.toPayload(subscription);
    } catch (error) {
      if (error instanceof PushClientError) throw error;
      throw new PushClientError(
        'subscribe_failed',
        error instanceof Error && error.message ? error.message : 'No se pudo activar el dispositivo.',
      );
    }
  }

  async unsubscribe(): Promise<void> {
    if (!this.isSupported()) return;
    try {
      const subscription = await this.getExistingSubscription();
      if (subscription) await subscription.unsubscribe();
    } catch {
      // El navegador puede no tener registro activo; no bloquea la desactivación.
    }
  }

  toPayload(subscription: PushSubscription): PushRegistrationPayload {
    const json = subscription.toJSON();
    const p256dh = json.keys?.p256dh ?? this.keyAsBase64Url(subscription, 'p256dh');
    const auth = json.keys?.auth ?? this.keyAsBase64Url(subscription, 'auth');
    return {
      endpoint: subscription.endpoint,
      keys: { p256dh, auth },
      label: detectDeviceLabel(),
      platform: detectPushPlatform(),
    };
  }

  private async requestPermission(): Promise<NotificationPermission> {
    try {
      const result = Notification.requestPermission();
      if (result && typeof (result as Promise<NotificationPermission>).then === 'function') {
        return await result;
      }
      return await new Promise<NotificationPermission>((resolve) => {
        Notification.requestPermission((permission) => resolve(permission));
      });
    } catch {
      return Notification.permission;
    }
  }

  private keyAsBase64Url(subscription: PushSubscription, name: 'p256dh' | 'auth'): string {
    const key = subscription.getKey?.(name);
    return key ? arrayBufferToBase64Url(key) : '';
  }
}
