import React from 'react';
import { motion } from 'framer-motion';
import { GraduationCap, LogOut, RotateCcw, UserCheck, Users } from 'lucide-react';
import { useCampus } from '../context/CampusContext';
import { AnimatedBell } from './MotionPrimitives';

export const Navbar: React.FC = () => {
  const { session, requests, switchRole, logout, resetDemoData } = useCampus();

  if (!session) return null;

  const pendingCount =
    session.role === 'staff'
      ? requests.filter((r) => r.staffId === session.staffId && r.status === 'Pending').length
      : requests.filter(
          (r) =>
            r.studentName.trim().toLowerCase() === session.name.trim().toLowerCase() &&
            r.status === 'Pending'
        ).length;

  return (
    <header className="glass-nav sticky top-0 z-30 border-b border-slate-200/70">
      <div className="mx-auto flex max-w-6xl flex-wrap items-center justify-between gap-3 px-4 py-3 sm:px-6">
        {/* Brand */}
        <motion.div
          whileHover={{ scale: 1.01 }}
          className="flex items-center gap-2.5"
        >
          <div className="flex h-9 w-9 items-center justify-center rounded-xl bg-gradient-to-br from-blue-600 via-indigo-600 to-violet-600 text-white shadow-sm shadow-indigo-600/25">
            <GraduationCap className="h-5 w-5" />
          </div>
          <div>
            <span className="font-display text-base font-bold tracking-tight text-slate-900 sm:text-lg">
              CampusConnect
            </span>
            <p className="hidden text-xs text-slate-500 sm:block">
              Academic Permission &amp; Appointment Portal
            </p>
          </div>
        </motion.div>

        {/* Role Switcher & Actions */}
        <div className="flex flex-wrap items-center gap-2 sm:gap-3">
          <div
            className="relative inline-flex rounded-xl border border-slate-200/80 bg-slate-100/90 p-1"
            role="group"
            aria-label="Switch role"
          >
            {(['student', 'staff'] as const).map((role) => {
              const isActive = session.role === role;
              return (
                <button
                  key={role}
                  type="button"
                  onClick={() => switchRole(role)}
                  className={`relative z-10 inline-flex items-center gap-1.5 rounded-lg px-3 py-1.5 text-xs font-semibold transition-colors sm:text-sm ${
                    isActive ? 'text-indigo-700' : 'text-slate-600 hover:text-slate-900'
                  }`}
                >
                  {isActive && (
                    <motion.span
                      layoutId="navbar-role-pill"
                      transition={{ type: 'spring', stiffness: 420, damping: 32 }}
                      className="absolute inset-0 -z-10 rounded-lg bg-white shadow-xs"
                    />
                  )}
                  {role === 'student' ? (
                    <Users className="h-3.5 w-3.5" />
                  ) : (
                    <UserCheck className="h-3.5 w-3.5" />
                  )}
                  <span className="capitalize">{role}</span>
                </button>
              );
            })}
          </div>

          <div className="hidden items-center gap-2.5 rounded-xl border border-slate-200/80 bg-white/80 px-3 py-1.5 text-xs text-slate-600 md:flex">
            <AnimatedBell count={pendingCount} />
            <span className="font-semibold text-slate-800">{session.name}</span>
            <span className="text-slate-300">•</span>
            <span>{session.department}</span>
          </div>

          <motion.button
            type="button"
            whileTap={{ scale: 0.96 }}
            onClick={() => void resetDemoData()}
            title="Reset demo data"
            className="inline-flex items-center gap-1 rounded-xl border border-slate-200/80 bg-white/85 px-2.5 py-1.5 text-xs font-medium text-slate-600 transition hover:bg-white hover:text-slate-900"
          >
            <RotateCcw className="h-3.5 w-3.5" />
            <span className="hidden sm:inline">Reset</span>
          </motion.button>

          <motion.button
            type="button"
            whileTap={{ scale: 0.96 }}
            onClick={logout}
            title="Return to Home Screen"
            className="inline-flex items-center gap-1.5 rounded-xl border border-slate-200/80 bg-white/85 px-2.5 py-1.5 text-xs font-medium text-slate-700 transition hover:bg-white hover:text-slate-900"
          >
            <LogOut className="h-3.5 w-3.5" />
            <span className="hidden sm:inline">Home</span>
          </motion.button>
        </div>
      </div>
    </header>
  );
};
