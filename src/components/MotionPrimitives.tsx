import React from 'react';
import { AnimatePresence, motion } from 'framer-motion';
import { Bell, CheckCircle2 } from 'lucide-react';

export const PageTransition: React.FC<{
  routeKey: string;
  children: React.ReactNode;
}> = ({ routeKey, children }) => (
  <AnimatePresence mode="wait">
    <motion.div
      key={routeKey}
      initial={{ opacity: 0, y: 12 }}
      animate={{ opacity: 1, y: 0 }}
      exit={{ opacity: 0, y: -10 }}
      transition={{ duration: 0.24, ease: [0.22, 1, 0.36, 1] }}
      className="relative z-10"
    >
      {children}
    </motion.div>
  </AnimatePresence>
);

export const StaggerGrid: React.FC<{
  children: React.ReactNode;
  className?: string;
}> = ({ children, className = '' }) => (
  <motion.div
    initial="hidden"
    animate="visible"
    variants={{
      hidden: {},
      visible: {
        transition: {
          staggerChildren: 0.05,
        },
      },
    }}
    className={className}
  >
    {children}
  </motion.div>
);

export const StaggerItem: React.FC<{
  children: React.ReactNode;
  className?: string;
}> = ({ children, className = '' }) => (
  <motion.div
    layout
    variants={{
      hidden: { opacity: 0, y: 14, scale: 0.98 },
      visible: {
        opacity: 1,
        y: 0,
        scale: 1,
        transition: { duration: 0.28, ease: [0.22, 1, 0.36, 1] },
      },
    }}
    className={className}
  >
    {children}
  </motion.div>
);

export const AnimatedToast: React.FC<{
  message: string | null;
}> = ({ message }) => (
  <AnimatePresence>
    {message && (
      <motion.div
        initial={{ opacity: 0, y: -12, scale: 0.97 }}
        animate={{ opacity: 1, y: 0, scale: 1 }}
        exit={{ opacity: 0, y: -10, scale: 0.97 }}
        transition={{ duration: 0.22 }}
        className="mt-5 flex items-center gap-2.5 rounded-xl border border-emerald-200/80 bg-emerald-50/90 px-4 py-3 text-sm font-medium text-emerald-900 shadow-sm backdrop-blur-sm"
      >
        <CheckCircle2 className="h-4 w-4 shrink-0 text-emerald-600" />
        <span>{message}</span>
      </motion.div>
    )}
  </AnimatePresence>
);

export const AnimatedBell: React.FC<{ count: number }> = ({ count }) => (
  <div className="relative inline-flex items-center justify-center">
    <motion.div
      animate={
        count > 0
          ? { rotate: [0, -12, 12, -8, 8, 0] }
          : { rotate: 0 }
      }
      transition={{ duration: 0.6, repeat: count > 0 ? Infinity : 0, repeatDelay: 5 }}
    >
      <Bell className="h-4 w-4 text-indigo-600" />
    </motion.div>
    {count > 0 && (
      <span className="absolute -top-1.5 -right-1.5 flex h-4 min-w-4 items-center justify-center rounded-full bg-amber-500 px-1 text-[10px] font-bold text-white shadow-xs">
        {count}
      </span>
    )}
  </div>
);

export const LoadingSkeleton: React.FC = () => (
  <div className="relative z-10 mx-auto max-w-6xl px-4 py-10 sm:px-6">
    <div className="mb-6 h-8 w-56 rounded-xl skeleton-shimmer" />
    <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
      {[1, 2, 3].map((i) => (
        <div
          key={i}
          className="glass-card h-48 rounded-2xl p-5"
        >
          <div className="h-5 w-24 rounded-lg skeleton-shimmer" />
          <div className="mt-4 h-6 w-44 rounded-lg skeleton-shimmer" />
          <div className="mt-2 h-4 w-32 rounded-lg skeleton-shimmer" />
          <div className="mt-8 h-10 w-full rounded-xl skeleton-shimmer" />
        </div>
      ))}
    </div>
  </div>
);
