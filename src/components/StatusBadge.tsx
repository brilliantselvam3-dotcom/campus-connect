import React from 'react';
import { AnimatePresence, motion } from 'framer-motion';
import type { AvailabilityStatus, RequestStatus } from '../types';

const AVAILABILITY_STYLES: Record<
  AvailabilityStatus,
  { bg: string; text: string; dot: string; ring: string }
> = {
  Available: {
    bg: 'bg-emerald-50/90',
    text: 'text-emerald-700',
    dot: 'bg-emerald-500',
    ring: 'ring-emerald-600/20',
  },
  Busy: {
    bg: 'bg-amber-50/90',
    text: 'text-amber-700',
    dot: 'bg-amber-500',
    ring: 'ring-amber-600/20',
  },
  'In Class': {
    bg: 'bg-rose-50/90',
    text: 'text-rose-700',
    dot: 'bg-rose-500',
    ring: 'ring-rose-600/20',
  },
};

const REQUEST_STATUS_STYLES: Record<
  RequestStatus,
  { bg: string; text: string; dot: string; ring: string }
> = {
  Pending: {
    bg: 'bg-amber-50/95',
    text: 'text-amber-800',
    dot: 'bg-amber-500',
    ring: 'ring-amber-600/25',
  },
  Approved: {
    bg: 'bg-emerald-50/95',
    text: 'text-emerald-800',
    dot: 'bg-emerald-500',
    ring: 'ring-emerald-600/25',
  },
  Declined: {
    bg: 'bg-rose-50/95',
    text: 'text-rose-800',
    dot: 'bg-rose-500',
    ring: 'ring-rose-600/25',
  },
  Rescheduled: {
    bg: 'bg-indigo-50/95',
    text: 'text-indigo-800',
    dot: 'bg-indigo-500',
    ring: 'ring-indigo-600/25',
  },
};

export const AvailabilityBadge: React.FC<{ status: AvailabilityStatus }> = ({ status }) => {
  const style = AVAILABILITY_STYLES[status];
  return (
    <AnimatePresence mode="wait">
      <motion.span
        key={status}
        initial={{ opacity: 0, scale: 0.92 }}
        animate={{ opacity: 1, scale: 1 }}
        exit={{ opacity: 0, scale: 0.92 }}
        transition={{ duration: 0.18 }}
        className={`inline-flex items-center gap-1.5 rounded-full px-2.5 py-1 text-xs font-medium ring-1 ring-inset ${style.bg} ${style.text} ${style.ring}`}
      >
        <span className="relative flex h-2 w-2">
          {status === 'Available' && (
            <span
              className={`absolute inline-flex h-full w-full animate-ping rounded-full opacity-75 ${style.dot}`}
            />
          )}
          <span className={`relative inline-flex h-2 w-2 rounded-full ${style.dot}`} />
        </span>
        {status}
      </motion.span>
    </AnimatePresence>
  );
};

export const RequestStatusBadge: React.FC<{ status: RequestStatus }> = ({ status }) => {
  const style = REQUEST_STATUS_STYLES[status];
  return (
    <AnimatePresence mode="wait">
      <motion.span
        key={status}
        initial={{ opacity: 0, scale: 0.9 }}
        animate={{ opacity: 1, scale: 1 }}
        exit={{ opacity: 0, scale: 0.9 }}
        transition={{ duration: 0.2 }}
        className={`inline-flex items-center gap-1.5 rounded-full px-2.5 py-1 text-xs font-semibold ring-1 ring-inset ${style.bg} ${style.text} ${style.ring}`}
      >
        {status === 'Approved' ? (
          <svg viewBox="0 0 16 16" className="h-3.5 w-3.5 text-emerald-600" fill="none">
            <motion.path
              d="M3.5 8.5L6.5 11.5L12.5 4.5"
              stroke="currentColor"
              strokeWidth="2"
              strokeLinecap="round"
              strokeLinejoin="round"
              initial={{ pathLength: 0 }}
              animate={{ pathLength: 1 }}
              transition={{ duration: 0.35, ease: 'easeOut' }}
            />
          </svg>
        ) : (
          <span className={`h-1.5 w-1.5 rounded-full ${style.dot}`} />
        )}
        {status}
      </motion.span>
    </AnimatePresence>
  );
};
