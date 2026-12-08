import React, { useState } from 'react';
import { motion } from 'framer-motion';
import { Calendar, CheckCircle2, Clock, FileText, Send, X } from 'lucide-react';
import { DEPARTMENTS, SUBJECT_OPTIONS, TIME_SLOTS } from '../data/seed';
import { useCampus } from '../context/CampusContext';
import type { Department, RequestSubject, StaffMember } from '../types';
import { AvailabilityBadge } from './StatusBadge';

interface RequestModalProps {
  staffMember: StaffMember;
  onClose: () => void;
  onSuccess: () => void;
}

export const RequestModal: React.FC<RequestModalProps> = ({
  staffMember,
  onClose,
  onSuccess,
}) => {
  const { session, submitRequest } = useCampus();
  const today = new Date().toISOString().slice(0, 10);

  const [studentName, setStudentName] = useState(session?.name ?? '');
  const [studentDepartment, setStudentDepartment] = useState<Department>(
    session?.department ?? 'CSE'
  );
  const [subject, setSubject] = useState<RequestSubject>('Project Discussion');
  const [preferredDate, setPreferredDate] = useState(today);
  const [preferredTimeSlot, setPreferredTimeSlot] = useState(TIME_SLOTS[1]);
  const [message, setMessage] = useState('');
  const [submitting, setSubmitting] = useState(false);
  const [submitted, setSubmitted] = useState(false);

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!studentName.trim() || !message.trim() || submitting) return;
    setSubmitting(true);
    try {
      await submitRequest({
        staffId: staffMember.id,
        studentName,
        studentDepartment,
        subject,
        preferredDate,
        preferredTimeSlot,
        message,
      });
      setSubmitted(true);
      setTimeout(() => {
        onSuccess();
      }, 950);
    } finally {
      setSubmitting(false);
    }
  };

  return (
    <motion.div
      initial={{ opacity: 0 }}
      animate={{ opacity: 1 }}
      exit={{ opacity: 0 }}
      transition={{ duration: 0.2 }}
      className="fixed inset-0 z-50 flex items-end justify-center bg-slate-950/50 p-0 backdrop-blur-sm sm:items-center sm:p-4"
      role="dialog"
      aria-modal="true"
      aria-labelledby="request-modal-title"
      onClick={(e) => {
        if (e.target === e.currentTarget && !submitting) onClose();
      }}
    >
      <motion.div
        initial={{ opacity: 0, scale: 0.95, y: 20 }}
        animate={{ opacity: 1, scale: 1, y: 0 }}
        exit={{ opacity: 0, scale: 0.95, y: 16 }}
        transition={{ type: 'spring', stiffness: 380, damping: 28 }}
        className="max-h-[92vh] w-full overflow-y-auto rounded-t-2xl border border-white/60 bg-white/95 shadow-2xl backdrop-blur-xl sm:max-w-lg sm:rounded-2xl"
      >
        {submitted ? (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            className="flex flex-col items-center justify-center px-6 py-14 text-center"
          >
            {/* Paper-send animation followed by green checkmark */}
            <div className="relative flex h-20 w-20 items-center justify-center">
              <motion.div
                initial={{ y: 12, x: -12, opacity: 1, scale: 1, rotate: 0 }}
                animate={{ y: -38, x: 38, opacity: 0, scale: 0.55, rotate: 16 }}
                transition={{ duration: 0.5, ease: [0.22, 1, 0.36, 1] }}
                className="absolute flex h-12 w-12 items-center justify-center rounded-xl border border-indigo-200 bg-indigo-50 text-indigo-600 shadow-sm"
              >
                <FileText className="h-6 w-6" />
              </motion.div>

              <motion.div
                initial={{ scale: 0, opacity: 0 }}
                animate={{ scale: 1, opacity: 1 }}
                transition={{ delay: 0.25, type: 'spring', stiffness: 360, damping: 18 }}
                className="flex h-16 w-16 items-center justify-center rounded-full bg-emerald-100 text-emerald-600"
              >
                <CheckCircle2 className="h-9 w-9" />
              </motion.div>
            </div>
            <h3 className="mt-3 font-display text-xl font-bold text-slate-900">
              Request Dispatched!
            </h3>
            <p className="mt-1.5 text-sm text-slate-600">
              Your request to <span className="font-semibold">{staffMember.name}</span> is
              now in their inbox.
            </p>
          </motion.div>
        ) : (
          <>
            {/* Header */}
            <div className="sticky top-0 z-10 flex items-start justify-between border-b border-slate-100 bg-white/90 px-5 py-4 backdrop-blur-md sm:px-6">
              <div>
                <p className="text-xs font-semibold uppercase tracking-wider text-indigo-600">
                  New Permission / Appointment Request
                </p>
                <h2
                  id="request-modal-title"
                  className="mt-0.5 font-display text-lg font-bold text-slate-900"
                >
                  {staffMember.name}
                </h2>
                <div className="mt-1 flex flex-wrap items-center gap-2 text-xs text-slate-500">
                  <span>{staffMember.department}</span>
                  <span>•</span>
                  <span>{staffMember.office}</span>
                  <AvailabilityBadge status={staffMember.availability} />
                </div>
              </div>
              <motion.button
                type="button"
                whileTap={{ scale: 0.9 }}
                onClick={onClose}
                aria-label="Close modal"
                className="rounded-lg p-1.5 text-slate-400 transition hover:bg-slate-100 hover:text-slate-700"
              >
                <X className="h-5 w-5" />
              </motion.button>
            </div>

            {/* Form */}
            <form onSubmit={handleSubmit} className="space-y-4 p-5 sm:p-6">
              <div className="grid gap-4 sm:grid-cols-2">
                <div>
                  <label
                    htmlFor="req-student-name"
                    className="block text-xs font-semibold text-slate-700"
                  >
                    Student Name <span className="text-rose-500">*</span>
                  </label>
                  <input
                    id="req-student-name"
                    type="text"
                    required
                    value={studentName}
                    onChange={(e) => setStudentName(e.target.value)}
                    placeholder="Your full name"
                    className="input-glow mt-1 w-full rounded-xl border border-slate-200 bg-slate-50/80 px-3 py-2 text-sm text-slate-900 outline-none"
                  />
                </div>

                <div>
                  <label
                    htmlFor="req-student-dept"
                    className="block text-xs font-semibold text-slate-700"
                  >
                    Department <span className="text-rose-500">*</span>
                  </label>
                  <select
                    id="req-student-dept"
                    value={studentDepartment}
                    onChange={(e) => setStudentDepartment(e.target.value as Department)}
                    className="input-glow mt-1 w-full rounded-xl border border-slate-200 bg-slate-50/80 px-3 py-2 text-sm text-slate-900 outline-none"
                  >
                    {DEPARTMENTS.map((dept) => (
                      <option key={dept} value={dept}>
                        {dept}
                      </option>
                    ))}
                  </select>
                </div>
              </div>

              <div>
                <label
                  htmlFor="req-subject"
                  className="block text-xs font-semibold text-slate-700"
                >
                  Subject <span className="text-rose-500">*</span>
                </label>
                <select
                  id="req-subject"
                  value={subject}
                  onChange={(e) => setSubject(e.target.value as RequestSubject)}
                  className="input-glow mt-1 w-full rounded-xl border border-slate-200 bg-slate-50/80 px-3 py-2 text-sm text-slate-900 outline-none"
                >
                  {SUBJECT_OPTIONS.map((opt) => (
                    <option key={opt} value={opt}>
                      {opt}
                    </option>
                  ))}
                </select>
              </div>

              <div className="grid gap-4 sm:grid-cols-2">
                <div>
                  <label
                    htmlFor="req-date"
                    className="flex items-center gap-1.5 text-xs font-semibold text-slate-700"
                  >
                    <Calendar className="h-3.5 w-3.5 text-slate-400" />
                    Preferred Date <span className="text-rose-500">*</span>
                  </label>
                  <input
                    id="req-date"
                    type="date"
                    required
                    min={today}
                    value={preferredDate}
                    onChange={(e) => setPreferredDate(e.target.value)}
                    className="input-glow mt-1 w-full rounded-xl border border-slate-200 bg-slate-50/80 px-3 py-2 text-sm text-slate-900 outline-none"
                  />
                </div>

                <div>
                  <label className="flex items-center gap-1.5 text-xs font-semibold text-slate-700">
                    <Clock className="h-3.5 w-3.5 text-slate-400" />
                    Preferred Time Slot <span className="text-rose-500">*</span>
                  </label>
                  <div className="mt-1 grid grid-cols-1 gap-1.5 max-h-36 overflow-y-auto rounded-xl border border-slate-200 bg-slate-50/70 p-1.5">
                    {TIME_SLOTS.map((slot) => {
                      const isSelected = preferredTimeSlot === slot;
                      return (
                        <button
                          key={slot}
                          type="button"
                          onClick={() => setPreferredTimeSlot(slot)}
                          className={`relative z-10 rounded-lg px-2.5 py-1.5 text-left text-xs font-medium transition-colors ${
                            isSelected
                              ? 'text-white'
                              : 'text-slate-700 hover:bg-white/80'
                          }`}
                        >
                          {isSelected && (
                            <motion.span
                              layoutId="modal-slot-pill"
                              transition={{ type: 'spring', stiffness: 420, damping: 32 }}
                              className="btn-gradient-primary absolute inset-0 -z-10 rounded-lg"
                            />
                          )}
                          {slot}
                        </button>
                      );
                    })}
                  </div>
                </div>
              </div>

              <div>
                <label
                  htmlFor="req-message"
                  className="block text-xs font-semibold text-slate-700"
                >
                  Message / Reason <span className="text-rose-500">*</span>
                </label>
                <textarea
                  id="req-message"
                  rows={4}
                  required
                  value={message}
                  onChange={(e) => setMessage(e.target.value)}
                  placeholder="Briefly explain your request, leave dates, or discussion agenda..."
                  className="input-glow mt-1 w-full rounded-xl border border-slate-200 bg-slate-50/80 px-3 py-2 text-sm text-slate-900 outline-none"
                />
              </div>

              <div className="flex flex-col-reverse gap-2 pt-2 sm:flex-row sm:justify-end">
                <motion.button
                  type="button"
                  whileTap={{ scale: 0.97 }}
                  onClick={onClose}
                  className="rounded-xl border border-slate-200 bg-white px-4 py-2.5 text-sm font-semibold text-slate-700 transition hover:bg-slate-50"
                >
                  Cancel
                </motion.button>
                <motion.button
                  type="submit"
                  whileHover={{ scale: 1.01 }}
                  whileTap={{ scale: 0.97 }}
                  disabled={submitting || !studentName.trim() || !message.trim()}
                  className="btn-gradient-primary inline-flex items-center justify-center gap-2 rounded-xl px-5 py-2.5 text-sm font-semibold text-white disabled:cursor-not-allowed disabled:opacity-50"
                >
                  <Send className="h-4 w-4" />
                  {submitting ? 'Sending...' : 'Send Request'}
                </motion.button>
              </div>
            </form>
          </>
        )}
      </motion.div>
    </motion.div>
  );
};
