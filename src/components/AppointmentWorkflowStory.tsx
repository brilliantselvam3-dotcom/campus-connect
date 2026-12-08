import React, { useEffect, useState } from 'react';
import { AnimatePresence, motion } from 'framer-motion';
import {
  Bell,
  Calendar,
  CheckCircle2,
  Clock,
  FileCheck2,
  Inbox,
  Send,
  UserCheck,
  Users,
} from 'lucide-react';

interface WorkflowStep {
  id: number;
  title: string;
  subtitle: string;
  actor: 'Student' | 'System' | 'Staff';
  Icon: React.ComponentType<{ className?: string }>;
  accent: string;
}

const WORKFLOW_STEPS: WorkflowStep[] = [
  {
    id: 1,
    title: 'Select Staff Member',
    subtitle: 'Student checks live faculty availability in the directory.',
    actor: 'Student',
    Icon: Users,
    accent: 'bg-blue-50 text-blue-700 border-blue-200',
  },
  {
    id: 2,
    title: 'Calendar Opens',
    subtitle: 'Appointment calendar displays open dates.',
    actor: 'System',
    Icon: Calendar,
    accent: 'bg-indigo-50 text-indigo-700 border-indigo-200',
  },
  {
    id: 3,
    title: 'Pick Date & Time Slot',
    subtitle: 'Preferred slot (e.g., 10:00 AM) highlights cleanly.',
    actor: 'Student',
    Icon: Clock,
    accent: 'bg-violet-50 text-violet-700 border-violet-200',
  },
  {
    id: 4,
    title: 'Submit Request Document',
    subtitle: 'Leave, OD, or project request is dispatched.',
    actor: 'Student',
    Icon: Send,
    accent: 'bg-blue-50 text-blue-700 border-blue-200',
  },
  {
    id: 5,
    title: 'Arrives in Staff Inbox',
    subtitle: 'Request appears instantly in the faculty inbox.',
    actor: 'System',
    Icon: Inbox,
    accent: 'bg-indigo-50 text-indigo-700 border-indigo-200',
  },
  {
    id: 6,
    title: 'Staff Reviews Details',
    subtitle: 'Faculty checks student department, reason & slot.',
    actor: 'Staff',
    Icon: UserCheck,
    accent: 'bg-slate-100 text-slate-800 border-slate-300',
  },
  {
    id: 7,
    title: 'Approve, Decline or Reschedule',
    subtitle: 'Staff stamps approval or proposes a new time.',
    actor: 'Staff',
    Icon: FileCheck2,
    accent: 'bg-emerald-50 text-emerald-700 border-emerald-200',
  },
  {
    id: 8,
    title: 'Student Notified',
    subtitle: 'Student receives instant status & reply update.',
    actor: 'Student',
    Icon: Bell,
    accent: 'bg-emerald-50 text-emerald-700 border-emerald-200',
  },
];

export const AppointmentWorkflowStory: React.FC = () => {
  const [activeIndex, setActiveIndex] = useState(0);

  useEffect(() => {
    const id = window.setInterval(() => {
      setActiveIndex((prev) => (prev + 1) % WORKFLOW_STEPS.length);
    }, 2400);
    return () => window.clearInterval(id);
  }, []);

  const current = WORKFLOW_STEPS[activeIndex];
  const CurrentIcon = current.Icon;

  return (
    <section className="mt-14">
      <div className="mx-auto max-w-2xl text-center">
        <span className="text-xs font-semibold uppercase tracking-wider text-indigo-600">
          How CampusConnect Works
        </span>
        <h2 className="mt-1 font-display text-2xl font-bold text-slate-900 sm:text-3xl">
          From Request to Approval in Real Time
        </h2>
      </div>

      {/* Active Step Spotlight */}
      <div className="glass-card mx-auto mt-6 max-w-3xl rounded-2xl p-5 sm:p-6">
        <div className="flex flex-col items-start justify-between gap-4 sm:flex-row sm:items-center">
          <AnimatePresence mode="wait">
            <motion.div
              key={current.id}
              initial={{ opacity: 0, x: 10 }}
              animate={{ opacity: 1, x: 0 }}
              exit={{ opacity: 0, x: -10 }}
              transition={{ duration: 0.22 }}
              className="flex items-center gap-3.5"
            >
              <div
                className={`flex h-12 w-12 shrink-0 items-center justify-center rounded-xl border ${current.accent}`}
              >
                <CurrentIcon className="h-6 w-6" />
              </div>
              <div>
                <div className="flex items-center gap-2">
                  <span className="rounded-md bg-slate-900 px-2 py-0.5 text-[10px] font-bold text-white">
                    STEP {current.id} OF 8
                  </span>
                  <span className="text-xs font-semibold text-indigo-600">
                    {current.actor}
                  </span>
                </div>
                <h3 className="mt-1 font-display text-base font-bold text-slate-900 sm:text-lg">
                  {current.title}
                </h3>
                <p className="text-xs text-slate-600 sm:text-sm">{current.subtitle}</p>
              </div>
            </motion.div>
          </AnimatePresence>

          <div className="flex items-center gap-1.5 self-end sm:self-center">
            <CheckCircle2 className="h-4 w-4 text-emerald-600" />
            <span className="text-xs font-medium text-slate-500">Live Synced</span>
          </div>
        </div>

        {/* 8-Step Interactive Timeline Bar */}
        <div className="mt-5 grid grid-cols-4 gap-2 sm:grid-cols-8">
          {WORKFLOW_STEPS.map((step, idx) => {
            const StepIcon = step.Icon;
            const isActive = idx === activeIndex;
            const isPast = idx < activeIndex;
            return (
              <button
                key={step.id}
                type="button"
                onClick={() => setActiveIndex(idx)}
                className={`group flex flex-col items-center gap-1.5 rounded-xl border p-2 text-center transition ${
                  isActive
                    ? 'border-indigo-500 bg-indigo-50/90 shadow-xs'
                    : isPast
                    ? 'border-emerald-200/80 bg-emerald-50/40'
                    : 'border-slate-200/70 bg-white/60 hover:bg-white'
                }`}
              >
                <StepIcon
                  className={`h-4 w-4 transition-transform group-hover:scale-110 ${
                    isActive
                      ? 'text-indigo-600'
                      : isPast
                      ? 'text-emerald-600'
                      : 'text-slate-400'
                  }`}
                />
                <span className="text-[10px] font-semibold text-slate-700">
                  {step.id}. {step.title.split(' ')[0]}
                </span>
              </button>
            );
          })}
        </div>
      </div>
    </section>
  );
};
