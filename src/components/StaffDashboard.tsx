import React, { useMemo, useState } from 'react';
import { AnimatePresence, motion } from 'framer-motion';
import {
  Calendar,
  CalendarClock,
  Check,
  Clock,
  Inbox,
  UserCheck,
  X,
} from 'lucide-react';
import { TIME_SLOTS } from '../data/seed';
import { useCampus } from '../context/CampusContext';
import type { AvailabilityStatus, RequestStatus } from '../types';
import { StaggerGrid, StaggerItem } from './MotionPrimitives';
import { RequestThread } from './RequestThread';
import { AvailabilityBadge, RequestStatusBadge } from './StatusBadge';

const AVAILABILITY_OPTIONS: AvailabilityStatus[] = ['Available', 'Busy', 'In Class'];

export const StaffDashboard: React.FC = () => {
  const {
    staff,
    requests,
    session,
    switchRole,
    updateAvailability,
    updateRequestStatus,
    sendMessage,
  } = useCampus();

  const currentStaff =
    staff.find((s) => s.id === session?.staffId) ?? staff[0];

  const [statusFilter, setStatusFilter] = useState<'All' | RequestStatus>('All');
  const [rescheduleTargetId, setRescheduleTargetId] = useState<string | null>(null);
  const [proposedDate, setProposedDate] = useState(
    new Date().toISOString().slice(0, 10)
  );
  const [proposedTimeSlot, setProposedTimeSlot] = useState(TIME_SLOTS[2]);

  const incomingRequests = useMemo(() => {
    if (!currentStaff) return [];
    const mine = requests.filter((r) => r.staffId === currentStaff.id);
    if (statusFilter === 'All') return mine;
    return mine.filter((r) => r.status === statusFilter);
  }, [requests, currentStaff, statusFilter]);

  const counts = useMemo(() => {
    if (!currentStaff) return { All: 0, Pending: 0, Approved: 0, Rescheduled: 0, Declined: 0 };
    const mine = requests.filter((r) => r.staffId === currentStaff.id);
    return {
      All: mine.length,
      Pending: mine.filter((r) => r.status === 'Pending').length,
      Approved: mine.filter((r) => r.status === 'Approved').length,
      Rescheduled: mine.filter((r) => r.status === 'Rescheduled').length,
      Declined: mine.filter((r) => r.status === 'Declined').length,
    };
  }, [requests, currentStaff]);

  if (!currentStaff) return null;

  const handleApprove = async (requestId: string) => {
    await updateRequestStatus(
      requestId,
      'Approved',
      undefined,
      undefined,
      'Your request has been approved.',
      currentStaff.name
    );
  };

  const handleDecline = async (requestId: string) => {
    await updateRequestStatus(
      requestId,
      'Declined',
      undefined,
      undefined,
      'Unable to accommodate this request at the moment.',
      currentStaff.name
    );
  };

  const handleProposeTimeSubmit = async (e: React.FormEvent, requestId: string) => {
    e.preventDefault();
    await updateRequestStatus(
      requestId,
      'Rescheduled',
      proposedDate,
      proposedTimeSlot,
      `Proposed new time slot: ${proposedDate} (${proposedTimeSlot}).`,
      currentStaff.name
    );
    setRescheduleTargetId(null);
  };

  return (
    <main className="relative z-10 mx-auto max-w-6xl px-4 py-6 sm:px-6 sm:py-8">
      {/* Top Staff Header + Animated Availability Toggle */}
      <section className="glass-card rounded-2xl p-5 sm:p-6">
        <div className="flex flex-col gap-5 lg:flex-row lg:items-center lg:justify-between">
          <div>
            <div className="flex flex-wrap items-center gap-2">
              <span className="inline-flex items-center gap-1 rounded-full bg-emerald-50 px-2.5 py-1 text-xs font-semibold text-emerald-700 ring-1 ring-emerald-200/60">
                <UserCheck className="h-3.5 w-3.5" />
                Staff Dashboard
              </span>
              <AvailabilityBadge status={currentStaff.availability} />
            </div>

            <div className="mt-2 flex flex-wrap items-center gap-3">
              <h1 className="font-display text-2xl font-bold text-slate-900">
                {currentStaff.name}
              </h1>
              <select
                aria-label="Switch active staff profile"
                value={currentStaff.id}
                onChange={(e) => switchRole('staff', e.target.value)}
                className="input-glow rounded-lg border border-slate-200 bg-white/80 px-2.5 py-1 text-xs font-medium text-slate-700 outline-none"
              >
                {staff.map((s) => (
                  <option key={s.id} value={s.id}>
                    Switch: {s.name} ({s.department})
                  </option>
                ))}
              </select>
            </div>
            <p className="mt-1 text-sm text-slate-500">
              {currentStaff.designation} • {currentStaff.department} • {currentStaff.office}
            </p>
          </div>

          {/* Live Availability Toggle with animated active pill */}
          <div className="flex flex-col gap-2">
            <span className="text-xs font-semibold uppercase tracking-wider text-slate-500">
              Live Availability Status
            </span>
            <div
              className="relative grid grid-cols-3 gap-1.5 rounded-xl border border-slate-200/80 bg-slate-100/90 p-1 sm:inline-flex"
              role="group"
              aria-label="Availability toggle"
            >
              {AVAILABILITY_OPTIONS.map((status) => {
                const isActive = currentStaff.availability === status;
                const activeBg =
                  status === 'Available'
                    ? 'bg-emerald-600'
                    : status === 'Busy'
                    ? 'bg-amber-500'
                    : 'bg-rose-600';
                return (
                  <button
                    key={status}
                    type="button"
                    onClick={() => void updateAvailability(currentStaff.id, status)}
                    className={`relative z-10 rounded-lg px-3 py-2 text-xs font-semibold transition-colors sm:px-4 sm:text-sm ${
                      isActive ? 'text-white' : 'text-slate-600 hover:text-slate-900'
                    }`}
                  >
                    {isActive && (
                      <motion.span
                        layoutId="staff-availability-pill"
                        transition={{ type: 'spring', stiffness: 420, damping: 32 }}
                        className={`absolute inset-0 -z-10 rounded-lg shadow-xs ${activeBg}`}
                      />
                    )}
                    {status}
                  </button>
                );
              })}
            </div>
          </div>
        </div>
      </section>

      {/* Incoming Requests Inbox */}
      <section className="mt-6">
        <div className="flex flex-col gap-3 sm:flex-row sm:items-center sm:justify-between">
          <h2 className="font-display text-lg font-bold text-slate-900 sm:text-xl">
            Incoming Requests Inbox
          </h2>

          {/* Filter pills */}
          <div className="flex flex-wrap gap-1.5">
            {(['All', 'Pending', 'Approved', 'Rescheduled', 'Declined'] as const).map(
              (tab) => {
                const isActive = statusFilter === tab;
                return (
                  <motion.button
                    key={tab}
                    type="button"
                    whileTap={{ scale: 0.96 }}
                    onClick={() => setStatusFilter(tab)}
                    className={`inline-flex items-center gap-1.5 rounded-xl px-3 py-1.5 text-xs font-semibold transition ${
                      isActive
                        ? 'btn-gradient-navy text-white'
                        : 'border border-slate-200/80 bg-white/80 text-slate-600 hover:bg-white'
                    }`}
                  >
                    <span>{tab}</span>
                    <span
                      className={`rounded-full px-1.5 py-0.5 text-[10px] ${
                        isActive
                          ? 'bg-white/20 text-white'
                          : 'bg-slate-100 text-slate-700'
                      }`}
                    >
                      {counts[tab]}
                    </span>
                  </motion.button>
                );
              }
            )}
          </div>
        </div>

        {/* Request List */}
        <div className="mt-4 space-y-4">
          {incomingRequests.length === 0 ? (
            <div className="glass-card rounded-2xl border-dashed p-10 text-center">
              <Inbox className="mx-auto h-8 w-8 text-slate-300" />
              <p className="mt-2 text-sm font-medium text-slate-700">
                No {statusFilter === 'All' ? '' : statusFilter.toLowerCase()} requests for{' '}
                {currentStaff.name}.
              </p>
            </div>
          ) : (
            <StaggerGrid className="space-y-4">
              {incomingRequests.map((req) => {
                const isRescheduling = rescheduleTargetId === req.id;

                return (
                  <StaggerItem key={req.id}>
                    <article className="glass-card rounded-2xl p-5 sm:p-6">
                      {/* Top Row */}
                      <div className="relative flex flex-col gap-3 sm:flex-row sm:items-start sm:justify-between">
                        <div>
                          <div className="flex flex-wrap items-center gap-2">
                            <span className="rounded-lg bg-slate-100 px-2.5 py-1 text-xs font-semibold text-slate-700">
                              {req.studentDepartment}
                            </span>
                            <span className="rounded-lg bg-indigo-50 px-2.5 py-1 text-xs font-semibold text-indigo-700">
                              {req.subject}
                            </span>
                            <RequestStatusBadge status={req.status} />
                          </div>
                          <h3 className="mt-2.5 font-display text-lg font-bold text-slate-900">
                            {req.studentName}
                          </h3>
                        </div>

                        {/* Animated Green Approval Stamp */}
                        <AnimatePresence>
                          {req.status === 'Approved' && (
                            <motion.div
                              initial={{ opacity: 0, scale: 1.5, rotate: -14 }}
                              animate={{ opacity: 1, scale: 1, rotate: -6 }}
                              exit={{ opacity: 0, scale: 0.8 }}
                              transition={{ type: 'spring', stiffness: 360, damping: 20 }}
                              className="pointer-events-none hidden select-none rounded-lg border-2 border-emerald-500/60 bg-emerald-50/70 px-2.5 py-1 text-[11px] font-extrabold tracking-widest text-emerald-700 uppercase sm:block"
                            >
                              ✓ Approved
                            </motion.div>
                          )}
                        </AnimatePresence>

                        <div className="flex flex-col items-start gap-1 text-xs sm:items-end">
                          <div className="inline-flex items-center gap-1.5 font-medium text-slate-700">
                            <CalendarClock className="h-3.5 w-3.5 text-slate-400" />
                            <span>
                              Preferred: {req.preferredDate} • {req.preferredTimeSlot}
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

                      {/* Student Message */}
                      <p className="mt-3 rounded-xl bg-slate-50/90 px-3.5 py-2.5 text-sm leading-relaxed text-slate-700">
                        {req.message}
                      </p>

                      {/* Action Buttons */}
                      <div className="mt-4 flex flex-wrap items-center gap-2">
                        <motion.button
                          type="button"
                          whileTap={{ scale: 0.96 }}
                          onClick={() => void handleApprove(req.id)}
                          disabled={req.status === 'Approved'}
                          className="inline-flex items-center gap-1.5 rounded-xl bg-emerald-600 px-3.5 py-2 text-xs font-semibold text-white shadow-xs transition hover:bg-emerald-700 disabled:cursor-not-allowed disabled:opacity-50 sm:text-sm"
                        >
                          <Check className="h-4 w-4" />
                          Approve
                        </motion.button>

                        <motion.button
                          type="button"
                          whileTap={{ scale: 0.96 }}
                          onClick={() => void handleDecline(req.id)}
                          disabled={req.status === 'Declined'}
                          className="inline-flex items-center gap-1.5 rounded-xl bg-rose-600 px-3.5 py-2 text-xs font-semibold text-white shadow-xs transition hover:bg-rose-700 disabled:cursor-not-allowed disabled:opacity-50 sm:text-sm"
                        >
                          <X className="h-4 w-4" />
                          Decline
                        </motion.button>

                        <motion.button
                          type="button"
                          whileTap={{ scale: 0.96 }}
                          onClick={() =>
                            setRescheduleTargetId(isRescheduling ? null : req.id)
                          }
                          className="inline-flex items-center gap-1.5 rounded-xl border border-indigo-200 bg-indigo-50 px-3.5 py-2 text-xs font-semibold text-indigo-700 transition hover:bg-indigo-100 sm:text-sm"
                        >
                          <CalendarClock className="h-4 w-4" />
                          Propose New Time
                        </motion.button>
                      </div>

                      {/* Animated Propose New Time Dialog */}
                      <AnimatePresence>
                        {isRescheduling && (
                          <motion.form
                            initial={{ opacity: 0, scale: 0.97, y: -6 }}
                            animate={{ opacity: 1, scale: 1, y: 0 }}
                            exit={{ opacity: 0, scale: 0.97, y: -6 }}
                            transition={{ duration: 0.2, ease: [0.22, 1, 0.36, 1] }}
                            onSubmit={(e) => void handleProposeTimeSubmit(e, req.id)}
                            className="mt-3 rounded-xl border border-indigo-200 bg-indigo-50/75 p-3.5 backdrop-blur-xs sm:p-4"
                          >
                            <p className="text-xs font-semibold text-indigo-900">
                              Select an alternate date &amp; time slot:
                            </p>
                            <div className="mt-2.5 grid gap-3 sm:grid-cols-3">
                              <div className="relative">
                                <Calendar className="pointer-events-none absolute top-1/2 left-3 h-3.5 w-3.5 -translate-y-1/2 text-slate-400" />
                                <input
                                  type="date"
                                  required
                                  value={proposedDate}
                                  onChange={(e) => setProposedDate(e.target.value)}
                                  className="input-glow w-full rounded-lg border border-indigo-200 bg-white py-2 pr-3 pl-8 text-xs text-slate-900 outline-none"
                                />
                              </div>
                              <div className="relative">
                                <Clock className="pointer-events-none absolute top-1/2 left-3 h-3.5 w-3.5 -translate-y-1/2 text-slate-400" />
                                <select
                                  value={proposedTimeSlot}
                                  onChange={(e) => setProposedTimeSlot(e.target.value)}
                                  className="input-glow w-full rounded-lg border border-indigo-200 bg-white py-2 pr-3 pl-8 text-xs text-slate-900 outline-none"
                                >
                                  {TIME_SLOTS.map((slot) => (
                                    <option key={slot} value={slot}>
                                      {slot}
                                    </option>
                                  ))}
                                </select>
                              </div>
                              <div className="flex gap-2">
                                <motion.button
                                  type="submit"
                                  whileTap={{ scale: 0.96 }}
                                  className="btn-gradient-primary flex-1 rounded-lg px-3 py-2 text-xs font-semibold text-white"
                                >
                                  Confirm Time
                                </motion.button>
                                <motion.button
                                  type="button"
                                  whileTap={{ scale: 0.96 }}
                                  onClick={() => setRescheduleTargetId(null)}
                                  className="rounded-lg border border-slate-200 bg-white px-3 py-2 text-xs font-semibold text-slate-600 hover:bg-slate-50"
                                >
                                  Cancel
                                </motion.button>
                              </div>
                            </div>
                          </motion.form>
                        )}
                      </AnimatePresence>

                      {/* Conversation Thread */}
                      <RequestThread
                        messages={req.messages}
                        currentRole="staff"
                        placeholder={`Reply to ${req.studentName}...`}
                        onSendReply={(body) =>
                          sendMessage(req.id, 'staff', currentStaff.name, body)
                        }
                      />
                    </article>
                  </StaggerItem>
                );
              })}
            </StaggerGrid>
          )}
        </div>
      </section>
    </main>
  );
};
