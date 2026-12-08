import React, { useMemo, useState } from 'react';
import { AnimatePresence, motion } from 'framer-motion';
import {
  Building2,
  CalendarClock,
  Inbox,
  Mail,
  MapPin,
  Search,
  Send,
  Users,
} from 'lucide-react';
import { DEPARTMENTS } from '../data/seed';
import { useCampus } from '../context/CampusContext';
import type { AvailabilityStatus, Department, StaffMember } from '../types';
import { AnimatedToast, StaggerGrid, StaggerItem } from './MotionPrimitives';
import { RequestModal } from './RequestModal';
import { RequestThread } from './RequestThread';
import { AvailabilityBadge, RequestStatusBadge } from './StatusBadge';

type StudentTab = 'directory' | 'requests';

export const StudentDashboard: React.FC = () => {
  const { staff, requests, session, sendMessage } = useCampus();
  const [activeTab, setActiveTab] = useState<StudentTab>('directory');
  const [searchQuery, setSearchQuery] = useState('');
  const [deptFilter, setDeptFilter] = useState<'All' | Department>('All');
  const [statusFilter, setStatusFilter] = useState<'All' | AvailabilityStatus>('All');
  const [selectedStaff, setSelectedStaff] = useState<StaffMember | null>(null);
  const [toast, setToast] = useState<string | null>(null);

  const filteredStaff = useMemo(() => {
    const q = searchQuery.trim().toLowerCase();
    return staff.filter((member) => {
      const matchesDept = deptFilter === 'All' || member.department === deptFilter;
      const matchesStatus =
        statusFilter === 'All' || member.availability === statusFilter;
      const matchesQuery =
        !q ||
        member.name.toLowerCase().includes(q) ||
        member.designation.toLowerCase().includes(q) ||
        member.department.toLowerCase().includes(q);
      return matchesDept && matchesStatus && matchesQuery;
    });
  }, [staff, searchQuery, deptFilter, statusFilter]);

  const myRequests = useMemo(() => {
    if (!session) return requests;
    const target = session.name.trim().toLowerCase();
    return requests.filter((r) => r.studentName.trim().toLowerCase() === target);
  }, [requests, session]);

  const pendingCount = myRequests.filter((r) => r.status === 'Pending').length;

  const handleRequestSuccess = () => {
    setSelectedStaff(null);
    setActiveTab('requests');
    setToast('Request sent! You can track staff updates and reply below.');
    setTimeout(() => setToast(null), 4000);
  };

  return (
    <main className="relative z-10 mx-auto max-w-6xl px-4 py-6 sm:px-6 sm:py-8">
      {/* Header & Animated Tabs */}
      <div className="flex flex-col gap-4 sm:flex-row sm:items-end sm:justify-between">
        <div>
          <span className="text-xs font-semibold uppercase tracking-wider text-indigo-600">
            Student Dashboard
          </span>
          <h1 className="mt-1 font-display text-2xl font-bold text-slate-900 sm:text-3xl">
            Welcome, {session?.name}
          </h1>
          <p className="mt-1 text-sm text-slate-600">
            Check live faculty availability or track your permission requests.
          </p>
        </div>

        {/* Animated Navigation Tabs */}
        <div className="relative inline-flex w-full rounded-xl border border-slate-200/80 bg-white/80 p-1 shadow-xs backdrop-blur-md sm:w-auto">
          {(
            [
              { id: 'directory', label: 'Staff Directory', Icon: Users },
              { id: 'requests', label: 'My Requests', Icon: Inbox },
            ] as const
          ).map(({ id, label, Icon }) => {
            const isActive = activeTab === id;
            return (
              <button
                key={id}
                type="button"
                onClick={() => setActiveTab(id)}
                className={`relative z-10 inline-flex flex-1 items-center justify-center gap-2 rounded-lg px-4 py-2 text-sm font-semibold transition-colors sm:flex-initial ${
                  isActive ? 'text-white' : 'text-slate-600 hover:text-slate-900'
                }`}
              >
                {isActive && (
                  <motion.span
                    layoutId="student-tab-pill"
                    transition={{ type: 'spring', stiffness: 420, damping: 32 }}
                    className="btn-gradient-primary absolute inset-0 -z-10 rounded-lg"
                  />
                )}
                <Icon className="h-4 w-4" />
                <span>{label}</span>
                {id === 'requests' && (
                  <>
                    <span
                      className={`rounded-full px-2 py-0.5 text-xs font-bold ${
                        isActive
                          ? 'bg-white/25 text-white'
                          : 'bg-slate-100 text-slate-700'
                      }`}
                    >
                      {myRequests.length}
                    </span>
                    {pendingCount > 0 && (
                      <span
                        className="h-2 w-2 animate-pulse rounded-full bg-amber-400"
                        title="Pending requests"
                      />
                    )}
                  </>
                )}
              </button>
            );
          })}
        </div>
      </div>

      {/* Animated Success Toast */}
      <AnimatedToast message={toast} />

      <AnimatePresence mode="wait">
        {/* DIRECTORY TAB */}
        {activeTab === 'directory' && (
          <motion.section
            key="directory-tab"
            initial={{ opacity: 0, y: 10 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -8 }}
            transition={{ duration: 0.2 }}
            className="mt-6"
          >
            {/* Search & Filters */}
            <div className="glass-card flex flex-col gap-3 rounded-2xl p-4 sm:flex-row sm:items-center">
              <div className="relative flex-1">
                <Search className="pointer-events-none absolute top-1/2 left-3.5 h-4 w-4 -translate-y-1/2 text-slate-400" />
                <input
                  type="text"
                  value={searchQuery}
                  onChange={(e) => setSearchQuery(e.target.value)}
                  placeholder="Search faculty by name, department, or role..."
                  className="input-glow w-full rounded-xl border border-slate-200 bg-white/80 py-2 pr-3.5 pl-10 text-sm text-slate-900 outline-none"
                />
              </div>

              <div className="grid grid-cols-2 gap-2 sm:flex sm:items-center">
                <select
                  aria-label="Filter by department"
                  value={deptFilter}
                  onChange={(e) => setDeptFilter(e.target.value as 'All' | Department)}
                  className="input-glow rounded-xl border border-slate-200 bg-white/80 px-3 py-2 text-sm text-slate-700 outline-none"
                >
                  <option value="All">All Depts</option>
                  {DEPARTMENTS.map((dept) => (
                    <option key={dept} value={dept}>
                      {dept}
                    </option>
                  ))}
                </select>

                <select
                  aria-label="Filter by availability"
                  value={statusFilter}
                  onChange={(e) =>
                    setStatusFilter(e.target.value as 'All' | AvailabilityStatus)
                  }
                  className="input-glow rounded-xl border border-slate-200 bg-white/80 px-3 py-2 text-sm text-slate-700 outline-none"
                >
                  <option value="All">All Statuses</option>
                  <option value="Available">Available</option>
                  <option value="Busy">Busy</option>
                  <option value="In Class">In Class</option>
                </select>
              </div>
            </div>

            {/* Staff Cards Grid */}
            {filteredStaff.length === 0 ? (
              <div className="glass-card mt-8 rounded-2xl border-dashed p-10 text-center">
                <p className="text-sm font-medium text-slate-700">
                  No faculty members match your filters.
                </p>
                <button
                  type="button"
                  onClick={() => {
                    setSearchQuery('');
                    setDeptFilter('All');
                    setStatusFilter('All');
                  }}
                  className="mt-3 text-xs font-semibold text-indigo-600 hover:underline"
                >
                  Clear all filters
                </button>
              </div>
            ) : (
              <StaggerGrid className="mt-5 grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
                {filteredStaff.map((member) => (
                  <StaggerItem key={member.id}>
                    <motion.article
                      whileHover={{ y: -3 }}
                      className="glass-card flex h-full flex-col justify-between rounded-2xl p-5 transition-shadow hover:shadow-xl"
                    >
                      <div>
                        <div className="flex items-start justify-between gap-2">
                          <span className="inline-flex items-center gap-1 rounded-lg bg-indigo-50/90 px-2.5 py-1 text-xs font-semibold text-indigo-700">
                            <Building2 className="h-3.5 w-3.5 text-indigo-500" />
                            {member.department}
                          </span>
                          <AvailabilityBadge status={member.availability} />
                        </div>

                        <h3 className="mt-3.5 font-display text-lg font-bold text-slate-900">
                          {member.name}
                        </h3>
                        <p className="text-xs font-medium text-slate-500">
                          {member.designation}
                        </p>

                        <div className="mt-4 space-y-1.5 text-xs text-slate-600">
                          <div className="flex items-center gap-2">
                            <MapPin className="h-3.5 w-3.5 shrink-0 text-slate-400" />
                            <span>{member.office}</span>
                          </div>
                          <div className="flex items-center gap-2">
                            <Mail className="h-3.5 w-3.5 shrink-0 text-slate-400" />
                            <span className="truncate">{member.email}</span>
                          </div>
                        </div>
                      </div>

                      <motion.button
                        type="button"
                        whileHover={{ scale: 1.01 }}
                        whileTap={{ scale: 0.97 }}
                        onClick={() => setSelectedStaff(member)}
                        className="mt-5 inline-flex w-full items-center justify-center gap-2 rounded-xl bg-indigo-50 px-4 py-2.5 text-sm font-semibold text-indigo-700 transition hover:bg-indigo-600 hover:text-white"
                      >
                        <Send className="h-4 w-4" />
                        Request Appointment
                      </motion.button>
                    </motion.article>
                  </StaggerItem>
                ))}
              </StaggerGrid>
            )}
          </motion.section>
        )}

        {/* MY REQUESTS TAB */}
        {activeTab === 'requests' && (
          <motion.section
            key="requests-tab"
            initial={{ opacity: 0, y: 10 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -8 }}
            transition={{ duration: 0.2 }}
            className="mt-6 space-y-4"
          >
            {myRequests.length === 0 ? (
              <div className="glass-card rounded-2xl border-dashed p-10 text-center">
                <Inbox className="mx-auto h-8 w-8 text-slate-300" />
                <h3 className="mt-3 font-display text-base font-semibold text-slate-900">
                  No requests sent yet
                </h3>
                <p className="mt-1 text-sm text-slate-500">
                  Select a staff member from the Staff Directory to submit your first request.
                </p>
                <motion.button
                  type="button"
                  whileTap={{ scale: 0.97 }}
                  onClick={() => setActiveTab('directory')}
                  className="btn-gradient-primary mt-4 inline-flex items-center gap-2 rounded-xl px-4 py-2 text-sm font-semibold text-white"
                >
                  Browse Staff Directory
                </motion.button>
              </div>
            ) : (
              <StaggerGrid className="space-y-4">
                {myRequests.map((req) => (
                  <StaggerItem key={req.id}>
                    <article className="glass-card rounded-2xl p-5 sm:p-6">
                      <div className="flex flex-col gap-3 sm:flex-row sm:items-start sm:justify-between">
                        <div>
                          <div className="flex flex-wrap items-center gap-2">
                            <span className="rounded-lg bg-indigo-50 px-2.5 py-1 text-xs font-semibold text-indigo-700">
                              {req.subject}
                            </span>
                            <RequestStatusBadge status={req.status} />
                          </div>
                          <h3 className="mt-2.5 font-display text-lg font-bold text-slate-900">
                            To: {req.staffName}{' '}
                            <span className="text-sm font-medium text-slate-500">
                              ({req.staffDepartment})
                            </span>
                          </h3>
                        </div>

                        <div className="flex flex-col items-start gap-1 text-xs text-slate-600 sm:items-end">
                          <div className="inline-flex items-center gap-1.5 font-medium text-slate-700">
                            <CalendarClock className="h-3.5 w-3.5 text-slate-400" />
                            <span>
                              Requested: {req.preferredDate} • {req.preferredTimeSlot}
                            </span>
                          </div>
                          {req.status === 'Rescheduled' && req.proposedDate && (
                            <div className="inline-flex items-center gap-1.5 rounded-lg bg-indigo-50 px-2.5 py-1 font-semibold text-indigo-700">
                              <CalendarClock className="h-3.5 w-3.5" />
                              <span>
                                Proposed: {req.proposedDate} • {req.proposedTimeSlot}
                              </span>
                            </div>
                          )}
                        </div>
                      </div>

                      <p className="mt-3 rounded-xl bg-slate-50/90 px-3.5 py-2.5 text-sm leading-relaxed text-slate-700">
                        {req.message}
                      </p>

                      <RequestThread
                        messages={req.messages}
                        currentRole="student"
                        placeholder="Send a follow-up reply to staff..."
                        onSendReply={(body) =>
                          sendMessage(req.id, 'student', session?.name ?? req.studentName, body)
                        }
                      />
                    </article>
                  </StaggerItem>
                ))}
              </StaggerGrid>
            )}
          </motion.section>
        )}
      </AnimatePresence>

      {/* Animated Request Modal */}
      <AnimatePresence>
        {selectedStaff && (
          <RequestModal
            staffMember={selectedStaff}
            onClose={() => setSelectedStaff(null)}
            onSuccess={handleRequestSuccess}
          />
        )}
      </AnimatePresence>
    </main>
  );
};
