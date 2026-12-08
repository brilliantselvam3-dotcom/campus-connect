/**
 * Supabase Adapter Blueprint
 * --------------------------
 * To connect CampusConnect to a live Supabase project for cross-device real-time sync:
 * 1. Run `npm install @supabase/supabase-js`
 * 2. Execute `supabase/schema.sql` in your Supabase SQL Editor
 * 3. Add VITE_SUPABASE_URL and VITE_SUPABASE_ANON_KEY to `.env`
 * 4. Implement the methods below using `supabase.from(...)` and `supabase.channel(...)`,
 *    then swap `localRepository` in `src/context/CampusContext.tsx` for `SupabaseRepository`.
 */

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

export interface SupabaseConfig {
  url: string;
  anonKey: string;
}

export class SupabaseRepository implements CampusRepository {
  private readonly config: SupabaseConfig;

  constructor(config: SupabaseConfig) {
    this.config = config;
  }

  get isConfigured(): boolean {
    return Boolean(this.config.url && this.config.anonKey);
  }

  async getStaff(): Promise<StaffMember[]> {
    throw new Error('Connect @supabase/supabase-js client to use SupabaseRepository.getStaff');
  }

  async updateStaffAvailability(
    _staffId: string,
    _availability: AvailabilityStatus
  ): Promise<StaffMember> {
    throw new Error('Connect @supabase/supabase-js client to update staff_members');
  }

  async getRequests(): Promise<PermissionRequest[]> {
    throw new Error('Connect @supabase/supabase-js client to query permission_requests');
  }

  async createRequest(_payload: CreateRequestPayload): Promise<PermissionRequest> {
    throw new Error('Connect @supabase/supabase-js client to insert into permission_requests');
  }

  async updateRequestStatus(
    _requestId: string,
    _status: RequestStatus,
    _proposedDate?: string,
    _proposedTimeSlot?: string
  ): Promise<PermissionRequest> {
    throw new Error('Connect @supabase/supabase-js client to update permission_requests');
  }

  async addMessage(
    _requestId: string,
    _senderRole: UserRole,
    _senderName: string,
    _body: string
  ): Promise<ThreadMessage> {
    throw new Error('Connect @supabase/supabase-js client to insert into request_messages');
  }

  subscribe(_onChange: () => void): () => void {
    // Example:
    // const channel = supabase.channel('campus-realtime')
    //   .on('postgres_changes', { event: '*', schema: 'public', table: 'staff_members' }, onChange)
    //   .on('postgres_changes', { event: '*', schema: 'public', table: 'permission_requests' }, onChange)
    //   .on('postgres_changes', { event: '*', schema: 'public', table: 'request_messages' }, onChange)
    //   .subscribe();
    // return () => { supabase.removeChannel(channel); };
    return () => {};
  }
}
