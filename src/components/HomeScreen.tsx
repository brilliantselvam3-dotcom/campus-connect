import React, { useState } from 'react';
import { motion } from 'framer-motion';
import {
  ArrowRight,
  CalendarClock,
  CheckCircle2,
  GraduationCap,
  MessageSquare,
  ShieldCheck,
  Sparkles,
  UserCheck,
  Users,
} from 'lucide-react';
import { DEPARTMENTS } from '../data/seed';
import { useCampus } from '../context/CampusContext';
import type { Department } from '../types';
import { AppointmentWorkflowStory } from './AppointmentWorkflowStory';
import { HeroAcademicScene } from './HeroAcademicScene';
import { AvailabilityBadge } from './StatusBadge';

export const HomeScreen: React.FC = () => {
  const { staff, loginAsStudent, loginAsStaff } = useCampus();
  const [studentName, setStudentName] = useState('Aarav Sharma');
  const [studentDept, setStudentDept] = useState<Department>('CSE');
  const [selectedStaffId, setSelectedStaffId] = useState<string>(staff[0]?.id ?? 'staff-1');

  const handleStudentSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    loginAsStudent(studentName, studentDept);
  };

  const handleStaffSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    loginAsStaff(selectedStaffId || (staff[0]?.id ?? 'staff-1'));
  };

  const activeStaffId = selectedStaffId || staff[0]?.id || '';
  const previewStaff = staff.find((s) => s.id === activeStaffId);

  return (
    <div className="relative min-h-screen overflow-hidden">
      {/* Subtle decorative particles */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-0 bg-[radial-gradient(circle_at_20%_20%,rgba(59,130,246,0.08),transparent_40%),radial-gradient(circle_at_80%_30%,rgba(124,58,237,0.08),transparent_40%)]"
      />

      <div className="relative z-10 mx-auto max-w-6xl px-4 pt-10 pb-16 sm:px-6 sm:pt-16">
        {/* Animated Hero Heading */}
        <motion.div
          initial={{ opacity: 0, y: 18 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.45, ease: [0.22, 1, 0.36, 1] }}
          className="mx-auto max-w-2xl text-center"
        >
          <motion.div
            initial={{ opacity: 0, scale: 0.94 }}
            animate={{ opacity: 1, scale: 1 }}
            transition={{ duration: 0.35, delay: 0.05 }}
            className="mb-5 inline-flex items-center gap-2 rounded-full border border-indigo-200/80 bg-white/80 px-4 py-1.5 text-xs font-semibold text-indigo-700 shadow-xs backdrop-blur-md"
          >
            <Sparkles className="h-3.5 w-3.5 text-violet-600" />
            <span>CampusConnect Academic Platform</span>
          </motion.div>

          <h1 className="font-display text-3xl font-extrabold tracking-tight text-slate-900 sm:text-5xl">
            Student–Staff Permissions &amp; Appointments,{' '}
            <span className="bg-gradient-to-r from-blue-600 via-indigo-600 to-violet-600 bg-clip-text text-transparent">
              Simplified.
            </span>
          </h1>

          <motion.p
            initial={{ opacity: 0, y: 10 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.4, delay: 0.12 }}
            className="mt-4 text-sm leading-relaxed text-slate-600 sm:text-base"
          >
            Check live faculty availability, submit leave or OD requests, book project slots,
            and coordinate in real time—all from one modern academic dashboard.
          </motion.p>
        </motion.div>

        {/* Animated 3D Academic Hero Scene */}
        <HeroAcademicScene />

        {/* Animated Role Selection Cards */}
        <div className="mt-10 grid gap-6 md:grid-cols-2 lg:gap-8">
          {/* Student Card */}
          <motion.form
            onSubmit={handleStudentSubmit}
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.4, delay: 0.16, ease: [0.22, 1, 0.36, 1] }}
            whileHover={{ y: -3 }}
            className="glass-card flex flex-col justify-between rounded-2xl p-6 transition-shadow hover:shadow-xl sm:p-8"
          >
            <div>
              <div className="flex items-center justify-between">
                <div className="flex h-12 w-12 items-center justify-center rounded-xl bg-gradient-to-br from-blue-500/15 to-indigo-500/20 text-indigo-600 ring-1 ring-indigo-200/70">
                  <Users className="h-6 w-6" />
                </div>
                <span className="rounded-full bg-indigo-50 px-3 py-1 text-xs font-semibold text-indigo-700 ring-1 ring-indigo-200/60">
                  Student View
                </span>
              </div>

              <h2 className="mt-5 font-display text-xl font-bold text-slate-900">
                Continue as Student
              </h2>
              <p className="mt-1.5 text-sm text-slate-600">
                Browse live staff availability, request appointments or permissions, and track
                responses.
              </p>

              <div className="mt-6 space-y-4">
                <div>
                  <label
                    htmlFor="home-student-name"
                    className="block text-xs font-semibold uppercase tracking-wider text-slate-500"
                  >
                    Student Name
                  </label>
                  <input
                    id="home-student-name"
                    type="text"
                    required
                    value={studentName}
                    onChange={(e) => setStudentName(e.target.value)}
                    placeholder="e.g., Aarav Sharma"
                    className="input-glow mt-1.5 w-full rounded-xl border border-slate-200 bg-white/80 px-3.5 py-2.5 text-sm text-slate-900 outline-none"
                  />
                </div>

                <div>
                  <label
                    htmlFor="home-student-dept"
                    className="block text-xs font-semibold uppercase tracking-wider text-slate-500"
                  >
                    Department
                  </label>
                  <select
                    id="home-student-dept"
                    value={studentDept}
                    onChange={(e) => setStudentDept(e.target.value as Department)}
                    className="input-glow mt-1.5 w-full rounded-xl border border-slate-200 bg-white/80 px-3.5 py-2.5 text-sm text-slate-900 outline-none"
                  >
                    {DEPARTMENTS.map((dept) => (
                      <option key={dept} value={dept}>
                        {dept}
                      </option>
                    ))}
                  </select>
                </div>
              </div>
            </div>

            <motion.button
              type="submit"
              whileHover={{ scale: 1.01 }}
              whileTap={{ scale: 0.98 }}
              className="btn-gradient-primary mt-6 inline-flex w-full items-center justify-center gap-2 rounded-xl px-4 py-3 text-sm font-semibold text-white focus:outline-none focus:ring-2 focus:ring-indigo-500 focus:ring-offset-2"
            >
              <span>Enter Student Dashboard</span>
              <ArrowRight className="h-4 w-4" />
            </motion.button>
          </motion.form>

          {/* Staff Card */}
          <motion.form
            onSubmit={handleStaffSubmit}
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.4, delay: 0.22, ease: [0.22, 1, 0.36, 1] }}
            whileHover={{ y: -3 }}
            className="glass-card flex flex-col justify-between rounded-2xl p-6 transition-shadow hover:shadow-xl sm:p-8"
          >
            <div>
              <div className="flex items-center justify-between">
                <div className="flex h-12 w-12 items-center justify-center rounded-xl bg-gradient-to-br from-cyan-500/15 to-emerald-500/20 text-emerald-700 ring-1 ring-emerald-200/70">
                  <UserCheck className="h-6 w-6" />
                </div>
                <span className="rounded-full bg-emerald-50 px-3 py-1 text-xs font-semibold text-emerald-700 ring-1 ring-emerald-200/60">
                  Staff View
                </span>
              </div>

              <h2 className="mt-5 font-display text-xl font-bold text-slate-900">
                Continue as Faculty / Staff
              </h2>
              <p className="mt-1.5 text-sm text-slate-600">
                Update your live availability status, review incoming student requests, and
                approve or reschedule.
              </p>

              <div className="mt-6">
                <label
                  htmlFor="home-staff-select"
                  className="block text-xs font-semibold uppercase tracking-wider text-slate-500"
                >
                  Select Faculty Profile
                </label>
                <select
                  id="home-staff-select"
                  value={activeStaffId}
                  onChange={(e) => setSelectedStaffId(e.target.value)}
                  className="input-glow mt-1.5 w-full rounded-xl border border-slate-200 bg-white/80 px-3.5 py-2.5 text-sm text-slate-900 outline-none"
                >
                  {staff.map((member) => (
                    <option key={member.id} value={member.id}>
                      {member.name} ({member.department}) — {member.availability}
                    </option>
                  ))}
                </select>

                {previewStaff && (
                  <div className="mt-4 flex items-center justify-between rounded-xl border border-slate-200/70 bg-slate-50/80 px-3.5 py-2.5">
                    <div>
                      <p className="text-xs font-semibold text-slate-800">
                        {previewStaff.designation}
                      </p>
                      <p className="text-xs text-slate-500">{previewStaff.office}</p>
                    </div>
                    <AvailabilityBadge status={previewStaff.availability} />
                  </div>
                )}
              </div>
            </div>

            <motion.button
              type="submit"
              whileHover={{ scale: 1.01 }}
              whileTap={{ scale: 0.98 }}
              className="btn-gradient-navy mt-6 inline-flex w-full items-center justify-center gap-2 rounded-xl px-4 py-3 text-sm font-semibold text-white focus:outline-none focus:ring-2 focus:ring-slate-900 focus:ring-offset-2"
            >
              <span>Enter Staff Dashboard</span>
              <ArrowRight className="h-4 w-4" />
            </motion.button>
          </motion.form>
        </div>

        {/* Feature highlights */}
        <motion.div
          initial={{ opacity: 0, y: 16 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.4, delay: 0.28 }}
          className="mt-12 grid gap-4 sm:grid-cols-3"
        >
          <div className="glass-card flex items-start gap-3 rounded-xl p-4">
            <CheckCircle2 className="mt-0.5 h-5 w-5 shrink-0 text-emerald-600" />
            <div>
              <h3 className="text-sm font-semibold text-slate-900">Live Availability</h3>
              <p className="mt-0.5 text-xs text-slate-600">
                Staff toggle Available, Busy, or In Class with instant sync to the directory.
              </p>
            </div>
          </div>
          <div className="glass-card flex items-start gap-3 rounded-xl p-4">
            <CalendarClock className="mt-0.5 h-5 w-5 shrink-0 text-indigo-600" />
            <div>
              <h3 className="text-sm font-semibold text-slate-900">Smart Rescheduling</h3>
              <p className="mt-0.5 text-xs text-slate-600">
                Approve, decline, or propose an alternate date &amp; time slot in one click.
              </p>
            </div>
          </div>
          <div className="glass-card flex items-start gap-3 rounded-xl p-4">
            <MessageSquare className="mt-0.5 h-5 w-5 shrink-0 text-violet-600" />
            <div>
              <h3 className="text-sm font-semibold text-slate-900">Threaded Replies</h3>
              <p className="mt-0.5 text-xs text-slate-600">
                Direct two-way conversation threads attached to every permission request.
              </p>
            </div>
          </div>
        </motion.div>

        {/* 8-Step Student-Staff Appointment Sequence */}
        <AppointmentWorkflowStory />

        <div className="mt-10 flex items-center justify-center gap-2 text-xs text-slate-500">
          <GraduationCap className="h-4 w-4 text-indigo-500" />
          <ShieldCheck className="h-4 w-4 text-slate-400" />
          <span>
            Structured with a Supabase-ready repository layer &amp; cross-tab real-time sync.
          </span>
        </div>
      </div>
    </div>
  );
};
