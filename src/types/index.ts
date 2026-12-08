export type UserRole = 'student' | 'staff';

export type AvailabilityStatus = 'Available' | 'Busy' | 'In Class';

export type RequestStatus = 'Pending' | 'Approved' | 'Declined' | 'Rescheduled';

export type Department = 'CSE' | 'ECE' | 'IT' | 'Mechanical' | 'Civil';

export type RequestSubject =
  | 'Leave Permission'
  | 'Project Discussion'
  | 'OD Request'
  | 'General Query';

export interface StaffMember {
  id: string;
  name: string;
  department: Department;
  designation: string;
  office: string;
  email: string;
  availability: AvailabilityStatus;
  updatedAt: string;
}

export interface ThreadMessage {
  id: string;
  requestId: string;
  senderRole: UserRole;
  senderName: string;
  body: string;
  createdAt: string;
}

export interface PermissionRequest {
  id: string;
  staffId: string;
  staffName: string;
  staffDepartment: Department;
  studentName: string;
  studentDepartment: Department;
  subject: RequestSubject;
  preferredDate: string;
  preferredTimeSlot: string;
  proposedDate?: string;
  proposedTimeSlot?: string;
  message: string;
  status: RequestStatus;
  createdAt: string;
  updatedAt: string;
  messages: ThreadMessage[];
}

export interface CreateRequestPayload {
  staffId: string;
  studentName: string;
  studentDepartment: Department;
  subject: RequestSubject;
  preferredDate: string;
  preferredTimeSlot: string;
  message: string;
}

export interface SessionUser {
  role: UserRole;
  name: string;
  department: Department;
  staffId?: string;
}

/**
 * Repository interface designed to match Supabase tables 1:1.
 * Swap LocalStorageRepository for SupabaseRepository without touching UI components.
 */
export interface CampusRepository {
  getStaff(): Promise<StaffMember[]>;
  updateStaffAvailability(staffId: string, availability: AvailabilityStatus): Promise<StaffMember>;
  getRequests(): Promise<PermissionRequest[]>;
  createRequest(payload: CreateRequestPayload): Promise<PermissionRequest>;
  updateRequestStatus(
    requestId: string,
    status: RequestStatus,
    proposedDate?: string,
    proposedTimeSlot?: string
  ): Promise<PermissionRequest>;
  addMessage(
    requestId: string,
    senderRole: UserRole,
    senderName: string,
    body: string
  ): Promise<ThreadMessage>;
  subscribe(onChange: () => void): () => void;
}
