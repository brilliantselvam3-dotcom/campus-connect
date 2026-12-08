import React, { useEffect, useRef, useState } from 'react';
import { motion } from 'framer-motion';
import { Bell, Calendar, Check, FileText, MessageSquare, UserCheck } from 'lucide-react';

/**
 * Layered 3D-styled Academic Hero Scene:
 * - Student at desk with glowing laptop, opening book, writing pencil
 * - Floating appointment calendar & moving-hand clock
 * - Permission request document & message bubble traveling to Staff
 * - Ringing notification bell & animated approval checkmark
 */
export const HeroAcademicScene: React.FC = () => {
  const sceneRef = useRef<HTMLDivElement>(null);
  const [phase, setPhase] = useState<'sending' | 'reviewing' | 'approved'>('sending');

  // Cycle the meaningful hero story every 3.2s
  useEffect(() => {
    const order: Array<'sending' | 'reviewing' | 'approved'> = [
      'sending',
      'reviewing',
      'approved',
    ];
    let idx = 0;
    const id = window.setInterval(() => {
      idx = (idx + 1) % order.length;
      setPhase(order[idx]);
    }, 3200);
    return () => window.clearInterval(id);
  }, []);

  // Subtle desktop parallax
  useEffect(() => {
    const isFine = window.matchMedia('(pointer: fine)').matches;
    const reduced = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    if (!isFine || reduced) return;

    let raf = 0;
    const onMove = (e: MouseEvent) => {
      if (raf) return;
      raf = requestAnimationFrame(() => {
        raf = 0;
        const el = sceneRef.current;
        if (!el) return;
        const x = (e.clientX / window.innerWidth - 0.5) * 14;
        const y = (e.clientY / window.innerHeight - 0.5) * 10;
        el.style.setProperty('--px', `${x.toFixed(1)}px`);
        el.style.setProperty('--py', `${y.toFixed(1)}px`);
      });
    };
    window.addEventListener('mousemove', onMove, { passive: true });
    return () => {
      window.removeEventListener('mousemove', onMove);
      if (raf) cancelAnimationFrame(raf);
    };
  }, []);

  return (
    <div
      ref={sceneRef}
      style={{ '--px': '0px', '--py': '0px' } as React.CSSProperties}
      className="relative mx-auto mt-8 w-full max-w-4xl overflow-hidden rounded-3xl border border-indigo-200/70 bg-gradient-to-br from-slate-900 via-indigo-950 to-slate-900 p-5 text-white shadow-2xl shadow-indigo-950/25 sm:p-7"
    >
      {/* Subtle depth grid inside hero stage */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-0 opacity-20"
        style={{
          backgroundImage:
            'linear-gradient(to right, rgba(148,163,184,0.18) 1px, transparent 1px), linear-gradient(to bottom, rgba(148,163,184,0.18) 1px, transparent 1px)',
          backgroundSize: '32px 32px',
        }}
      />

      <div className="relative z-10 grid items-center gap-6 md:grid-cols-[1.15fr_0.9fr_1fr]">
        {/* LEFT: Student at Desk with Laptop, Book, Pencil, Calendar & Clock */}
        <div
          className="relative rounded-2xl border border-white/10 bg-white/5 p-4 backdrop-blur-md"
          style={{
            transform: 'translate3d(calc(var(--px) * -0.4), calc(var(--py) * -0.4), 0)',
            transition: 'transform 200ms ease-out',
          }}
        >
          {/* Top Bar: Clock + Floating Appointment Calendar */}
          <div className="mb-3 flex items-center justify-between gap-2">
            {/* Moving-hand Clock */}
            <div className="flex items-center gap-2 rounded-xl border border-white/10 bg-slate-900/70 px-2.5 py-1.5">
              <svg viewBox="0 0 36 36" className="h-7 w-7 shrink-0">
                <circle
                  cx="18"
                  cy="18"
                  r="15"
                  fill="rgba(30,41,59,0.9)"
                  stroke="#60a5fa"
                  strokeWidth="2"
                />
                <line
                  x1="18"
                  y1="18"
                  x2="18"
                  y2="10"
                  stroke="#e2e8f0"
                  strokeWidth="2"
                  strokeLinecap="round"
                  className="animate-clock-hour"
                />
                <line
                  x1="18"
                  y1="18"
                  x2="25"
                  y2="18"
                  stroke="#38bdf8"
                  strokeWidth="1.6"
                  strokeLinecap="round"
                  className="animate-clock-minute"
                />
                <circle cx="18" cy="18" r="1.8" fill="#60a5fa" />
              </svg>
              <div className="text-[11px] leading-tight">
                <p className="font-semibold text-blue-200">10:00 AM</p>
                <p className="text-slate-400">Live Slot</p>
              </div>
            </div>

            {/* Floating Appointment Calendar with turning page */}
            <motion.div
              animate={{ y: [0, -4, 0] }}
              transition={{ duration: 4.5, repeat: Infinity, ease: 'easeInOut' }}
              className="animate-calendar-turn flex items-center gap-2 rounded-xl border border-indigo-400/30 bg-indigo-500/20 px-2.5 py-1.5 shadow-lg shadow-indigo-950/40"
            >
              <Calendar className="h-4 w-4 text-cyan-300" />
              <div className="text-[11px] leading-tight">
                <p className="font-semibold text-white">Tue, Dec 8</p>
                <p className="text-cyan-200">Slot Selected</p>
              </div>
            </motion.div>
          </div>

          {/* 3D-styled Student Character at Desk with Laptop, Book & Pencil */}
          <div className="flex items-end justify-between gap-3 pt-1">
            <svg
              viewBox="0 0 210 132"
              className="h-32 w-full drop-shadow-[0_14px_20px_rgba(15,23,42,0.55)]"
              aria-label="Student sitting at desk with laptop, book, and pencil"
            >
              <defs>
                <linearGradient id="deskGrad" x1="0" y1="0" x2="1" y2="1">
                  <stop offset="0%" stopColor="#334155" />
                  <stop offset="100%" stopColor="#1e293b" />
                </linearGradient>
                <linearGradient id="laptopScreen" x1="0" y1="0" x2="1" y2="1">
                  <stop offset="0%" stopColor="#38bdf8" />
                  <stop offset="100%" stopColor="#6366f1" />
                </linearGradient>
                <linearGradient id="hoodieGrad" x1="0" y1="0" x2="1" y2="1">
                  <stop offset="0%" stopColor="#3b82f6" />
                  <stop offset="100%" stopColor="#4f46e5" />
                </linearGradient>
              </defs>

              {/* Student Silhouette / 3D Character */}
              {/* Head */}
              <circle cx="58" cy="34" r="15" fill="#fde68a" />
              <path
                d="M44 31 C45 18, 71 18, 72 31 C68 24, 48 24, 44 31 Z"
                fill="#1e293b"
              />
              {/* Torso / Jacket */}
              <path
                d="M32 88 C32 62, 84 62, 84 88 Z"
                fill="url(#hoodieGrad)"
              />

              {/* Desk Surface */}
              <rect x="8" y="88" width="194" height="12" rx="6" fill="url(#deskGrad)" />
              <rect x="20" y="100" width="8" height="24" rx="3" fill="#1e293b" />
              <rect x="182" y="100" width="8" height="24" rx="3" fill="#1e293b" />

              {/* Laptop with glowing screen */}
              <g className="animate-laptop-glow">
                <polygon
                  points="86,88 128,88 138,54 96,54"
                  fill="url(#laptopScreen)"
                  stroke="#93c5fd"
                  strokeWidth="1.5"
                />
                <rect x="78" y="85" width="54" height="5" rx="2.5" fill="#94a3b8" />
                {/* UI lines on laptop screen */}
                <line x1="99" y1="64" x2="124" y2="64" stroke="#ffffff" strokeWidth="2" strokeLinecap="round" opacity="0.85" />
                <line x1="96" y1="71" x2="118" y2="71" stroke="#e0f2fe" strokeWidth="1.8" strokeLinecap="round" opacity="0.7" />
              </g>

              {/* Opening & Closing Book */}
              <g className="animate-book-open" style={{ transformOrigin: '164px 86px' }}>
                <path
                  d="M144 84 Q154 76 164 84 Q174 76 184 84 L184 88 L144 88 Z"
                  fill="#f8fafc"
                  stroke="#cbd5e1"
                  strokeWidth="1"
                />
                <line x1="164" y1="82" x2="164" y2="88" stroke="#64748b" strokeWidth="1.2" />
              </g>

              {/* Writing Pencil */}
              <g className="animate-pencil-write" style={{ transformOrigin: '172px 74px' }}>
                <rect x="168" y="60" width="4" height="18" rx="1.5" fill="#fbbf24" />
                <polygon points="168,78 172,78 170,83" fill="#fde68a" />
              </g>
            </svg>
          </div>
          <p className="mt-1 text-center text-[11px] font-medium text-slate-300">
            Student preparing &amp; submitting request
          </p>
        </div>

        {/* CENTER: Traveling Permission Document + Message Bubble */}
        <div className="relative flex flex-col items-center justify-center gap-3 py-2">
          {/* Connecting track */}
          <div className="hidden h-0.5 w-full bg-gradient-to-r from-blue-400/40 via-indigo-400/60 to-emerald-400/50 md:block" />

          {/* Traveling Permission Document */}
          <motion.div
            animate={
              phase === 'sending'
                ? { x: [-28, 28], opacity: [0.4, 1, 0.9] }
                : phase === 'reviewing'
                ? { x: 28, opacity: 1, scale: 1.03 }
                : { x: 28, opacity: 0.95, scale: 1 }
            }
            transition={{ duration: 1.1, ease: [0.22, 1, 0.36, 1] }}
            className="flex items-center gap-2 rounded-xl border border-blue-300/30 bg-white/10 px-3 py-2 shadow-lg backdrop-blur-md"
          >
            <FileText className="h-4 w-4 text-cyan-300" />
            <div className="text-[11px] leading-tight">
              <p className="font-semibold text-white">OD Permission.pdf</p>
              <p className="text-blue-200">
                {phase === 'sending'
                  ? 'Sending to Staff...'
                  : phase === 'reviewing'
                  ? 'In Staff Inbox'
                  : 'Approved'}
              </p>
            </div>
          </motion.div>

          {/* Traveling Message Bubble */}
          <motion.div
            animate={
              phase === 'sending'
                ? { x: [-18, 18], opacity: [0, 1] }
                : { x: 0, opacity: 1 }
            }
            transition={{ duration: 0.7, delay: 0.2 }}
            className="flex items-center gap-1.5 rounded-full border border-violet-300/30 bg-violet-500/20 px-3 py-1 text-[11px] font-medium text-violet-100"
          >
            <MessageSquare className="h-3 w-3 text-violet-300" />
            <span>
              {phase === 'approved'
                ? '“See you at 10:00 AM!”'
                : '“Requesting 10 AM slot”'}
            </span>
          </motion.div>
        </div>

        {/* RIGHT: Staff Card + Ringing Bell + Approved Checkmark */}
        <div
          className="relative rounded-2xl border border-white/15 bg-white/10 p-4 backdrop-blur-md"
          style={{
            transform: 'translate3d(calc(var(--px) * 0.4), calc(var(--py) * 0.4), 0)',
            transition: 'transform 200ms ease-out',
          }}
        >
          <div className="flex items-center justify-between">
            <div className="flex items-center gap-2">
              <div className="flex h-8 w-8 items-center justify-center rounded-lg bg-emerald-500/20 text-emerald-300">
                <UserCheck className="h-4 w-4" />
              </div>
              <div>
                <p className="text-xs font-bold text-white">Dr. Priya Nair</p>
                <p className="text-[11px] text-emerald-300">● Available</p>
              </div>
            </div>

            {/* Notification Bell ringing on update */}
            <motion.div
              animate={
                phase === 'reviewing' || phase === 'approved'
                  ? { rotate: [0, -16, 16, -10, 10, 0] }
                  : { rotate: 0 }
              }
              transition={{ duration: 0.65 }}
              className="relative rounded-lg bg-white/10 p-2"
            >
              <Bell className="h-4 w-4 text-amber-300" />
              <span className="absolute top-1 right-1 h-2 w-2 rounded-full bg-amber-400" />
            </motion.div>
          </div>

          {/* Staff Status / Approval Checkmark */}
          <div className="mt-4 rounded-xl border border-white/10 bg-slate-900/60 p-3">
            <div className="flex items-center justify-between">
              <span className="text-[11px] font-medium text-slate-300">
                Request Status
              </span>
              {phase === 'approved' ? (
                <motion.span
                  initial={{ scale: 0.7, opacity: 0 }}
                  animate={{ scale: 1, opacity: 1 }}
                  transition={{ type: 'spring', stiffness: 380, damping: 20 }}
                  className="inline-flex items-center gap-1 rounded-full bg-emerald-500/20 px-2.5 py-0.5 text-[11px] font-bold text-emerald-300 ring-1 ring-emerald-400/40"
                >
                  <Check className="h-3 w-3" />
                  APPROVED
                </motion.span>
              ) : (
                <span className="inline-flex items-center gap-1 rounded-full bg-amber-500/20 px-2.5 py-0.5 text-[11px] font-semibold text-amber-200 ring-1 ring-amber-400/30">
                  {phase === 'sending' ? 'Receiving...' : 'Reviewing...'}
                </span>
              )}
            </div>
            <p className="mt-1.5 text-[11px] text-slate-400">
              {phase === 'approved'
                ? 'Student notified with instant confirmation.'
                : 'Aarav Sharma • CSE • Project Discussion'}
            </p>
          </div>
        </div>
      </div>
    </div>
  );
};
