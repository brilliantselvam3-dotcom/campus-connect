import { INITIAL_REQUESTS, INITIAL_STAFF } from '../data/seed';
import type {
  AvailabilityStatus,
  CampusRepository,
  CreateRequestPayload,
  PermissionRequest,
  RequestStatus,
  StaffMember,
  ThreadMessage,
  UserRole,
} from '../types';

const STAFF_KEY = 'campusconnect_staff_v1';
const REQUESTS_KEY = 'campusconnect_requests_v1';
const CHANNEL_NAME = 'campusconnect_realtime_sync';

function readJson<T>(key: string, fallback: T): T {
  try {
    const raw = localStorage.getItem(key);
    if (!raw) return fallback;
    return JSON.parse(raw) as T;
  } catch {
    return fallback;
  }
}

function writeJson<T>(key: string, value: T): void {
  localStorage.setItem(key, JSON.stringify(value));
}

function generateId(prefix: string): string {
  if (typeof crypto !== 'undefined' && typeof crypto.randomUUID === 'function') {
    return `${prefix}-${crypto.randomUUID().slice(0, 8)}`;
  }
  return `${prefix}-${Date.now().toString(36)}-${Math.random().toString(36).slice(2, 6)}`;
}

/**
 * LocalStorage + BroadcastChannel implementation of CampusRepository.
 * Mirrors async Supabase operations and broadcasts real-time updates across tabs.
 */
export class LocalStorageRepository implements CampusRepository {
  private channel: BroadcastChannel | null =
    typeof BroadcastChannel !== 'undefined' ? new BroadcastChannel(CHANNEL_NAME) : null;

  private ensureSeeded(): void {
    if (!localStorage.getItem(STAFF_KEY)) {
      writeJson(STAFF_KEY, INITIAL_STAFF);
    }
    if (!localStorage.getItem(REQUESTS_KEY)) {
      writeJson(REQUESTS_KEY, INITIAL_REQUESTS);
    }
  }

  private notify(): void {
    this.channel?.postMessage({ type: 'SYNC', timestamp: Date.now() });
  }

  async getStaff(): Promise<StaffMember[]> {
    this.ensureSeeded();
    return readJson<StaffMember[]>(STAFF_KEY, INITIAL_STAFF);
  }

  async updateStaffAvailability(
    staffId: string,
    availability: AvailabilityStatus
  ): Promise<StaffMember> {
    const staffList = await this.getStaff();
    let updatedMember: StaffMember | undefined;

    const next = staffList.map((member) => {
      if (member.id !== staffId) return member;
      updatedMember = {
        ...member,
        availability,
        updatedAt: new Date().toISOString(),
      };
      return updatedMember;
    });

    if (!updatedMember) {
      throw new Error(`Staff member ${staffId} not found`);
    }

    writeJson(STAFF_KEY, next);
    this.notify();
    return updatedMember;
  }

  async getRequests(): Promise<PermissionRequest[]> {
    this.ensureSeeded();
    const list = readJson<PermissionRequest[]>(REQUESTS_KEY, INITIAL_REQUESTS);
    return [...list].sort(
      (a, b) => new Date(b.updatedAt).getTime() - new Date(a.updatedAt).getTime()
    );
  }

  async createRequest(payload: CreateRequestPayload): Promise<PermissionRequest> {
    const staffList = await this.getStaff();
    const staff = staffList.find((s) => s.id === payload.staffId);
    if (!staff) {
      throw new Error(`Staff member ${payload.staffId} not found`);
    }

    const now = new Date().toISOString();
    const newRequest: PermissionRequest = {
      id: generateId('req'),
      staffId: staff.id,
      staffName: staff.name,
      staffDepartment: staff.department,
      studentName: payload.studentName.trim(),
      studentDepartment: payload.studentDepartment,
      subject: payload.subject,
      preferredDate: payload.preferredDate,
      preferredTimeSlot: payload.preferredTimeSlot,
      message: payload.message.trim(),
      status: 'Pending',
      createdAt: now,
      updatedAt: now,
      messages: [],
    };

    const existing = await this.getRequests();
    writeJson(REQUESTS_KEY, [newRequest, ...existing]);
    this.notify();
    return newRequest;
  }

  async updateRequestStatus(
    requestId: string,
    status: RequestStatus,
    proposedDate?: string,
    proposedTimeSlot?: string
  ): Promise<PermissionRequest> {
    const requests = await this.getRequests();
    let updated: PermissionRequest | undefined;

    const next = requests.map((req) => {
      if (req.id !== requestId) return req;
      updated = {
        ...req,
        status,
        proposedDate: status === 'Rescheduled' ? proposedDate : req.proposedDate,
        proposedTimeSlot: status === 'Rescheduled' ? proposedTimeSlot : req.proposedTimeSlot,
        updatedAt: new Date().toISOString(),
      };
      return updated;
    });

    if (!updated) {
      throw new Error(`Request ${requestId} not found`);
    }

    writeJson(REQUESTS_KEY, next);
    this.notify();
    return updated;
  }

  async addMessage(
    requestId: string,
    senderRole: UserRole,
    senderName: string,
    body: string
  ): Promise<ThreadMessage> {
    const requests = await this.getRequests();
    const now = new Date().toISOString();
    const newMsg: ThreadMessage = {
      id: generateId('msg'),
      requestId,
      senderRole,
      senderName: senderName.trim(),
      body: body.trim(),
      createdAt: now,
    };

    let found = false;
    const next = requests.map((req) => {
      if (req.id !== requestId) return req;
      found = true;
      return {
        ...req,
        updatedAt: now,
        messages: [...req.messages, newMsg],
      };
    });

    if (!found) {
      throw new Error(`Request ${requestId} not found`);
    }

    writeJson(REQUESTS_KEY, next);
    this.notify();
    return newMsg;
  }

  resetDemoData(): void {
    writeJson(STAFF_KEY, INITIAL_STAFF);
    writeJson(REQUESTS_KEY, INITIAL_REQUESTS);
    this.notify();
  }

  subscribe(onChange: () => void): () => void {
    const handleStorage = (event: StorageEvent) => {
      if (event.key === STAFF_KEY || event.key === REQUESTS_KEY) {
        onChange();
      }
    };
    const handleChannel = () => onChange();

    window.addEventListener('storage', handleStorage);
    this.channel?.addEventListener('message', handleChannel);

    return () => {
      window.removeEventListener('storage', handleStorage);
      this.channel?.removeEventListener('message', handleChannel);
    };
  }
}

export const localRepository = new LocalStorageRepository();
