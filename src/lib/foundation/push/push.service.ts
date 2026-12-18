import { HttpContext } from '@angular/common/http';
import { Injectable, inject } from '@angular/core';
import { Observable, map } from 'rxjs';
import { ApiService, PaginatedResponse } from '../../core/services/api.service';
import { SKIP_ERROR_TOAST } from '../../core/http/http-context.tokens';

export type PushPlatform = 'android' | 'ios' | 'desktop' | 'other';
export type PushDeviceStatus = 'online' | 'offline' | 'invalid';
export type PushAccountType = 'user' | 'employee';
export type PushDeliveryStatus = 'sent' | 'failed' | 'invalid';

export interface PushConfig {
  enabled: boolean;
  publicKey: string;
  onlineThresholdMs: number;
  heartbeatIntervalMs: number;
  maxDevicesPerAccount?: number;
}

export interface PushDevice {
  id: number;
  accountType: PushAccountType;
  accountId: number;
  accountName: string;
  accountEmail: string;
  companyId: number | null;
  label: string;
  platform: PushPlatform;
  status: PushDeviceStatus;
  canReceivePush: boolean;
  lastHeartbeatAt: string | null;
  lastPushAt: string | null;
  lastPushStatus: string | null;
  failureCount: number;
  revokedAt: string | null;
  revokedReason: string | null;
  createdAt: string | null;
  updatedAt: string | null;
  userAgent?: string;
  recordStatus?: string;
}

export interface PushMineResponse {
  enabled: boolean;
  devices: PushDevice[];
  serverTime: string;
  onlineThresholdMs: number;
}

export interface PushSummary {
  total: number;
  online: number;
  offline: number;
  invalid: number;
  enabled: boolean;
  onlineThresholdMs: number;
}

export interface PushDeviceListResponse extends PaginatedResponse<PushDevice> {
  summary: PushSummary;
}

export interface PushRegistrationPayload {
  endpoint: string;
  keys: { p256dh: string; auth: string };
  label?: string;
  platform?: PushPlatform;
}

export interface PushRegisterResponse {
  device: PushDevice;
  created?: boolean;
}

export interface PushHeartbeatResponse {
  active: boolean;
  device: PushDevice;
}

export interface PushInboxItem {
  campaignId: number;
  title: string;
  body: string;
  url: string;
  tag: string;
  sentAt: string | null;
  createdAt?: string | null;
  isRead: boolean;
}

export interface PushInboxResponse {
  items: PushInboxItem[];
  unread: number;
  pagination?: {
    page: number;
    limit: number;
    total: number;
    totalPages: number;
    hasNext: boolean;
    hasPrev: boolean;
  };
}

export interface PushMarkReadResponse {
  campaignId: number;
  readAt: string;
}

export interface PushSendPayload {
  target: 'all' | 'devices';
  deviceIds?: number[];
  title: string;
  body: string;
  url?: string;
  tag?: string;
}

export interface PushCampaign {
  id: number;
  title: string;
  body: string;
  url: string;
  tag: string;
  targetType: 'all' | 'devices';
  total: number;
  sent: number;
  failed: number;
  invalid: number;
  createdAt?: string | null;
  updatedAt?: string | null;
}

export interface PushDelivery {
  id: number;
  campaignId: number;
  deviceId: number;
  deviceLabel: string;
  accountType: PushAccountType;
  accountId: number;
  accountName: string;
  accountEmail: string;
  status: PushDeliveryStatus;
  errorCode: string;
  errorMessage: string;
  sentAt: string | null;
  createdAt?: string | null;
}

export interface PushCampaignDetail extends PushCampaign {
  deliveries: PushDelivery[];
}

export interface PushSendResponse {
  campaign: PushCampaign;
  results: { total: number; sent: number; failed: number; invalid: number };
}

const EMPTY_SUMMARY: PushSummary = {
  total: 0,
  online: 0,
  offline: 0,
  invalid: 0,
  enabled: false,
  onlineThresholdMs: 180000,
};

const SILENT_HTTP = new HttpContext().set(SKIP_ERROR_TOAST, true);

@Injectable({ providedIn: 'root' })
export class PushService {
  private readonly api = inject(ApiService);

  // ── Endpoints autenticados (dispositivo de la cuenta actual) ──

  getConfig(): Observable<PushConfig> {
    return this.api.get<PushConfig>('/foundation/push/config', undefined, SILENT_HTTP).pipe(map((r) => r.data));
  }

  register(payload: PushRegistrationPayload): Observable<PushRegisterResponse> {
    return this.api.post<PushRegisterResponse>('/foundation/push/devices', payload).pipe(map((r) => r.data));
  }

  heartbeat(deviceId: number): Observable<PushHeartbeatResponse> {
    return this.api
      .post<PushHeartbeatResponse>('/foundation/push/devices/heartbeat', { deviceId }, SILENT_HTTP)
      .pipe(map((r) => r.data));
  }

  listMine(): Observable<PushMineResponse> {
    return this.api.get<PushMineResponse>('/foundation/push/devices/me').pipe(map((r) => r.data));
  }

  unregisterOwn(deviceId: number): Observable<unknown> {
    return this.api.delete(`/foundation/push/devices/${deviceId}`);
  }

  listInbox(params: { page?: number; limit?: number } = {}): Observable<PushInboxResponse> {
    return this.api
      .get<PushInboxItem[]>('/foundation/push/inbox', params, SILENT_HTTP)
      .pipe(
        map((response) => ({
          items: response.data ?? [],
          unread: Number(response.metadata?.unread ?? 0),
          pagination: response.metadata?.pagination,
        })),
      );
  }

  markInboxRead(campaignId: number): Observable<PushMarkReadResponse> {
    return this.api
      .post<PushMarkReadResponse>(`/foundation/push/inbox/${campaignId}/read`, {}, SILENT_HTTP)
      .pipe(map((response) => response.data));
  }

  markAllInboxRead(): Observable<unknown> {
    return this.api
      .post('/foundation/push/inbox/read-all', {}, SILENT_HTTP)
      .pipe(map((response) => response.data));
  }

  removeInboxItem(campaignId: number): Observable<unknown> {
    return this.api
      .delete(`/foundation/push/inbox/${campaignId}`, SILENT_HTTP)
      .pipe(map((response) => response.data));
  }

  // ── Endpoints de superadministrador de plataforma ──

  listDevices(params: Record<string, unknown> = {}): Observable<PushDeviceListResponse> {
    return this.api.list<PushDevice>('/foundation/sys/push/devices', params).pipe(
      map((response) => ({
        ...response,
        summary: (response.metadata as { summary?: PushSummary } | undefined)?.summary ?? EMPTY_SUMMARY,
      })),
    );
  }

  getDevice(id: number): Observable<PushDevice> {
    return this.api.get<PushDevice>(`/foundation/sys/push/devices/${id}`).pipe(map((r) => r.data));
  }

  removeDevice(id: number): Observable<unknown> {
    return this.api.delete(`/foundation/sys/push/devices/${id}`);
  }

  send(payload: PushSendPayload): Observable<PushSendResponse> {
    return this.api.post<PushSendResponse>('/foundation/sys/push/send', payload).pipe(map((r) => r.data));
  }

  listCampaigns(params: Record<string, unknown> = {}): Observable<PaginatedResponse<PushCampaign>> {
    return this.api.list<PushCampaign>('/foundation/sys/push/campaigns', params);
  }

  getCampaign(id: number): Observable<PushCampaignDetail> {
    return this.api.get<PushCampaignDetail>(`/foundation/sys/push/campaigns/${id}`).pipe(map((r) => r.data));
  }

  removeCampaign(id: number): Observable<unknown> {
    return this.api.delete(`/foundation/sys/push/campaigns/${id}`).pipe(map((r) => r.data));
  }
}
