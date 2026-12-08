import React, { createContext, useCallback, useContext, useEffect, useState } from 'react';
import { localRepository } from '../services/repository';
import type {
  AvailabilityStatus,
  CreateRequestPayload,
  Department,
  PermissionRequest,
  RequestStatus,
  SessionUser,
  StaffMember,
  UserRole,
} from '../types';

const SESSION_KEY = 'campusconnect_session_v1';

interface CampusContextValue {
  staff: StaffMember[];
  requests: PermissionRequest[];
  session: SessionUser | null;
  isLoading: boolean;
  loginAsStudent: (name: string, department: Department) => void;
  loginAsStaff: (staffId: string) => void;
  switchRole: (role: UserRole, staffId?: string) => void;
  logout: () => void;
  updateAvailability: (staffId: string, availability: AvailabilityStatus) => Promise<void>;
  submitRequest: (payload: CreateRequestPayload) => Promise<PermissionRequest>;
  updateRequestStatus: (
    requestId: string,
    status: RequestStatus,
    proposedDate?: string,
    proposedTimeSlot?: string,
    autoNote?: string,
    staffName?: string
  ) => Promise<void>;
  sendMessage: (
    requestId: string,
    senderRole: UserRole,
    senderName: string,
    body: string
  ) => Promise<void>;
  resetDemoData: () => Promise<void>;
}

const CampusContext = createContext<CampusContextValue | null>(null);

function loadSession(): SessionUser | null {
  try {
    const raw = localStorage.getItem(SESSION_KEY);
    return raw ? (JSON.parse(raw) as SessionUser) : null;
  } catch {
    return null;
  }
}

export const CampusProvider: React.FC<{ children: React.ReactNode }> = ({ children }) => {
  const [staff, setStaff] = useState<StaffMember[]>([]);
  const [requests, setRequests] = useState<PermissionRequest[]>([]);
  const [session, setSession] = useState<SessionUser | null>(() => loadSession());
  const [isLoading, setIsLoading] = useState(true);

  const refreshAll = useCallback(async () => {
    const [nextStaff, nextRequests] = await Promise.all([
      localRepository.getStaff(),
      localRepository.getRequests(),
    ]);
    setStaff(nextStaff);
    setRequests(nextRequests);
    setIsLoading(false);
  }, []);

  useEffect(() => {
    void refreshAll();
    const unsubscribe = localRepository.subscribe(() => {
      void refreshAll();
    });
    return unsubscribe;
  }, [refreshAll]);

  const persistSession = useCallback((next: SessionUser | null) => {
    setSession(next);
    if (next) {
      localStorage.setItem(SESSION_KEY, JSON.stringify(next));
    } else {
      localStorage.removeItem(SESSION_KEY);
    }
  }, []);

  const loginAsStudent = useCallback(
    (name: string, department: Department) => {
      persistSession({
        role: 'student',
        name: name.trim() || 'Aarav Sharma',
        department,
      });
    },
    [persistSession]
  );

  const loginAsStaff = useCallback(
    (staffId: string) => {
      const member = staff.find((s) => s.id === staffId) ?? staff[0];
      if (!member) return;
      persistSession({
        role: 'staff',
        name: member.name,
        department: member.department,
        staffId: member.id,
      });
    },
    [persistSession, staff]
  );

  const switchRole = useCallback(
    (role: UserRole, staffId?: string) => {
      if (role === 'student') {
        persistSession({
          role: 'student',
          name: session?.role === 'student' ? session.name : 'Aarav Sharma',
          department: session?.role === 'student' ? session.department : 'CSE',
        });
      } else {
        const targetStaff =
          staff.find((s) => s.id === (staffId ?? session?.staffId)) ?? staff[0];
        if (!targetStaff) return;
        persistSession({
          role: 'staff',
          name: targetStaff.name,
          department: targetStaff.department,
          staffId: targetStaff.id,
        });
      }
    },
    [persistSession, session, staff]
  );

  const logout = useCallback(() => {
    persistSession(null);
  }, [persistSession]);

  const updateAvailability = useCallback(
    async (staffId: string, availability: AvailabilityStatus) => {
      await localRepository.updateStaffAvailability(staffId, availability);
      await refreshAll();
    },
    [refreshAll]
  );

  const submitRequest = useCallback(
    async (payload: CreateRequestPayload) => {
      const created = await localRepository.createRequest(payload);
      await refreshAll();
      return created;
    },
    [refreshAll]
  );

  const updateRequestStatus = useCallback(
    async (
      requestId: string,
      status: RequestStatus,
      proposedDate?: string,
      proposedTimeSlot?: string,
      autoNote?: string,
      staffName?: string
    ) => {
      await localRepository.updateRequestStatus(
        requestId,
        status,
        proposedDate,
        proposedTimeSlot
      );
      if (autoNote && autoNote.trim() && staffName) {
        await localRepository.addMessage(requestId, 'staff', staffName, autoNote);
      }
      await refreshAll();
    },
    [refreshAll]
  );

  const sendMessage = useCallback(
    async (requestId: string, senderRole: UserRole, senderName: string, body: string) => {
      if (!body.trim()) return;
      await localRepository.addMessage(requestId, senderRole, senderName, body);
      await refreshAll();
    },
    [refreshAll]
  );

  const resetDemoData = useCallback(async () => {
    localRepository.resetDemoData();
    await refreshAll();
  }, [refreshAll]);

  return (
    <CampusContext.Provider
      value={{
        staff,
        requests,
        session,
        isLoading,
        loginAsStudent,
        loginAsStaff,
        switchRole,
        logout,
        updateAvailability,
        submitRequest,
        updateRequestStatus,
        sendMessage,
        resetDemoData,
      }}
    >
      {children}
    </CampusContext.Provider>
  );
};

export function useCampus(): CampusContextValue {
  const ctx = useContext(CampusContext);
  if (!ctx) {
    throw new Error('useCampus must be used within a CampusProvider');
  }
  return ctx;
}
