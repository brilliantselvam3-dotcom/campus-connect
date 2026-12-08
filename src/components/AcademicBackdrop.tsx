import React, { useEffect, useRef } from 'react';
import {
  Bell,
  BookOpen,
  Calendar,
  CheckCircle2,
  Clock,
  FileText,
  GraduationCap,
  Laptop,
  Mail,
  MessageSquare,
  NotebookPen,
  Pencil,
} from 'lucide-react';

interface FloatingItem {
  id: string;
  Icon: React.ComponentType<{ className?: string }>;
  top: string;
  left: string;
  size: string;
  iconSize: string;
  opacity: string;
  tint: string;
  variant: 'animate-float-a' | 'animate-float-b' | 'animate-float-c';
  duration: string;
  delay: string;
  depth: number;
  hideOnMobile?: boolean;
}

const FLOATING_ACADEMIC_ELEMENTS: FloatingItem[] = [
  {
    id: 'grad-cap',
    Icon: GraduationCap,
    top: '8%',
    left: '5%',
    size: 'h-14 w-14 sm:h-16 sm:w-16',
    iconSize: 'h-7 w-7 sm:h-8 sm:w-8',
    opacity: 'opacity-50 sm:opacity-60',
    tint: 'from-blue-500/20 to-indigo-500/10 text-indigo-600 border-indigo-200/80',
    variant: 'animate-float-a',
    duration: '15s',
    delay: '0s',
    depth: 18,
  },
  {
    id: 'calendar',
    Icon: Calendar,
    top: '14%',
    left: '87%',
    size: 'h-12 w-12 sm:h-15 sm:w-15',
    iconSize: 'h-6 w-6 sm:h-7 sm:w-7',
    opacity: 'opacity-45 sm:opacity-55',
    tint: 'from-indigo-500/20 to-violet-500/10 text-indigo-600 border-indigo-200/80',
    variant: 'animate-float-b',
    duration: '18s',
    delay: '-2s',
    depth: 22,
  },
  {
    id: 'book',
    Icon: BookOpen,
    top: '30%',
    left: '8%',
    size: 'h-12 w-12 sm:h-14 sm:w-14',
    iconSize: 'h-6 w-6',
    opacity: 'opacity-40 sm:opacity-50',
    tint: 'from-blue-500/20 to-cyan-500/10 text-blue-600 border-blue-200/80',
    variant: 'animate-float-c',
    duration: '20s',
    delay: '-5s',
    depth: 14,
    hideOnMobile: true,
  },
  {
    id: 'clock',
    Icon: Clock,
    top: '48%',
    left: '4%',
    size: 'h-11 w-11 sm:h-13 sm:w-13',
    iconSize: 'h-5 w-5 sm:h-6 sm:w-6',
    opacity: 'opacity-40 sm:opacity-50',
    tint: 'from-violet-500/20 to-indigo-500/10 text-violet-600 border-violet-200/80',
    variant: 'animate-float-a',
    duration: '17s',
    delay: '-3s',
    depth: 16,
  },
  {
    id: 'notebook',
    Icon: NotebookPen,
    top: '68%',
    left: '7%',
    size: 'h-12 w-12 sm:h-14 sm:w-14',
    iconSize: 'h-6 w-6',
    opacity: 'opacity-40 sm:opacity-50',
    tint: 'from-indigo-500/20 to-blue-500/10 text-indigo-600 border-indigo-200/80',
    variant: 'animate-float-b',
    duration: '21s',
    delay: '-7s',
    depth: 19,
    hideOnMobile: true,
  },
  {
    id: 'pencil',
    Icon: Pencil,
    top: '82%',
    left: '16%',
    size: 'h-10 w-10 sm:h-12 sm:w-12',
    iconSize: 'h-5 w-5',
    opacity: 'opacity-40 sm:opacity-50',
    tint: 'from-amber-500/20 to-orange-500/10 text-amber-600 border-amber-200/80',
    variant: 'animate-float-c',
    duration: '16s',
    delay: '-4s',
    depth: 12,
  },
  {
    id: 'document',
    Icon: FileText,
    top: '34%',
    left: '90%',
    size: 'h-12 w-12 sm:h-14 sm:w-14',
    iconSize: 'h-6 w-6',
    opacity: 'opacity-40 sm:opacity-55',
    tint: 'from-cyan-500/20 to-blue-500/10 text-blue-600 border-blue-200/80',
    variant: 'animate-float-a',
    duration: '19s',
    delay: '-6s',
    depth: 20,
  },
  {
    id: 'message',
    Icon: MessageSquare,
    top: '54%',
    left: '88%',
    size: 'h-11 w-11 sm:h-14 sm:w-14',
    iconSize: 'h-5 w-5 sm:h-6 sm:w-6',
    opacity: 'opacity-40 sm:opacity-55',
    tint: 'from-violet-500/20 to-purple-500/10 text-violet-600 border-violet-200/80',
    variant: 'animate-float-c',
    duration: '16s',
    delay: '-8s',
    depth: 17,
    hideOnMobile: true,
  },
  {
    id: 'bell',
    Icon: Bell,
    top: '72%',
    left: '84%',
    size: 'h-11 w-11 sm:h-13 sm:w-13',
    iconSize: 'h-5 w-5 sm:h-6 sm:w-6',
    opacity: 'opacity-45 sm:opacity-55',
    tint: 'from-amber-500/20 to-yellow-500/10 text-amber-600 border-amber-200/80',
    variant: 'animate-float-b',
    duration: '18s',
    delay: '-1s',
    depth: 15,
  },
  {
    id: 'mail',
    Icon: Mail,
    top: '85%',
    left: '74%',
    size: 'h-11 w-11 sm:h-13 sm:w-13',
    iconSize: 'h-5 w-5',
    opacity: 'opacity-40 sm:opacity-50',
    tint: 'from-blue-500/20 to-indigo-500/10 text-blue-600 border-blue-200/80',
    variant: 'animate-float-a',
    duration: '22s',
    delay: '-9s',
    depth: 13,
    hideOnMobile: true,
  },
  {
    id: 'laptop',
    Icon: Laptop,
    top: '6%',
    left: '48%',
    size: 'h-11 w-11 sm:h-13 sm:w-13',
    iconSize: 'h-5 w-5 sm:h-6 sm:w-6',
    opacity: 'opacity-35 sm:opacity-45',
    tint: 'from-slate-500/15 to-indigo-500/10 text-slate-700 border-slate-200/80',
    variant: 'animate-float-b',
    duration: '23s',
    delay: '-10s',
    depth: 11,
    hideOnMobile: true,
  },
  {
    id: 'approved-check',
    Icon: CheckCircle2,
    top: '86%',
    left: '46%',
    size: 'h-11 w-11 sm:h-13 sm:w-13',
    iconSize: 'h-5 w-5 sm:h-6 sm:w-6',
    opacity: 'opacity-40 sm:opacity-50',
    tint: 'from-emerald-500/20 to-green-500/10 text-emerald-600 border-emerald-200/80',
    variant: 'animate-float-c',
    duration: '19s',
    delay: '-4s',
    depth: 14,
  },
];

/**
 * Clean academic SaaS backdrop with floating 3D-styled academic & scheduling elements.
 * Supports desktop mouse parallax, lightweight mobile float, visibility pause, and reduced motion.
 */
export const AcademicBackdrop: React.FC = () => {
  const containerRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const handleVisibility = () => {
      if (document.hidden) {
        document.documentElement.classList.add('animations-paused');
      } else {
        document.documentElement.classList.remove('animations-paused');
      }
    };
    document.addEventListener('visibilitychange', handleVisibility);

    const isFinePointer = window.matchMedia('(pointer: fine)').matches;
    const prefersReduced = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    let rafId = 0;

    const handleMouseMove = (e: MouseEvent) => {
      if (rafId) return;
      rafId = requestAnimationFrame(() => {
        rafId = 0;
        const el = containerRef.current;
        if (!el) return;
        const nx = (e.clientX / window.innerWidth - 0.5) * 2;
        const ny = (e.clientY / window.innerHeight - 0.5) * 2;
        el.style.setProperty('--mx', nx.toFixed(3));
        el.style.setProperty('--my', ny.toFixed(3));
      });
    };

    if (isFinePointer && !prefersReduced) {
      window.addEventListener('mousemove', handleMouseMove, { passive: true });
    }

    return () => {
      document.removeEventListener('visibilitychange', handleVisibility);
      window.removeEventListener('mousemove', handleMouseMove);
      if (rafId) cancelAnimationFrame(rafId);
    };
  }, []);

  return (
    <div
      ref={containerRef}
      aria-hidden="true"
      className="pointer-events-none fixed inset-0 z-0 overflow-hidden select-none"
      style={{ '--mx': '0', '--my': '0' } as React.CSSProperties}
    >
      {/* Subtle architectural dot grid */}
      <div
        className="absolute inset-0 opacity-[0.3]"
        style={{
          backgroundImage:
            'radial-gradient(rgba(30, 58, 138, 0.14) 1px, transparent 1px)',
          backgroundSize: '28px 28px',
        }}
      />

      {/* Ambient royal blue & violet depth */}
      <div className="absolute -top-40 -left-32 h-[30rem] w-[30rem] rounded-full bg-blue-400/15 blur-3xl" />
      <div className="absolute top-12 -right-32 h-[28rem] w-[28rem] rounded-full bg-violet-400/15 blur-3xl" />

      {/* Floating 3D-styled Academic & Scheduling Elements */}
      {FLOATING_ACADEMIC_ELEMENTS.map((item) => {
        const { Icon } = item;
        return (
          <div
            key={item.id}
            style={{
              top: item.top,
              left: item.left,
              transform: `translate3d(calc(var(--mx) * ${item.depth}px), calc(var(--my) * ${item.depth}px), 0)`,
              transition: 'transform 220ms cubic-bezier(0.22, 1, 0.36, 1)',
            }}
            className={`absolute ${item.hideOnMobile ? 'hidden md:block' : ''}`}
          >
            <div
              style={
                {
                  '--float-duration': item.duration,
                  '--float-delay': item.delay,
                } as React.CSSProperties
              }
              className={`${item.variant} ${item.size} ${item.opacity} flex items-center justify-center rounded-2xl border bg-gradient-to-br ${item.tint} shadow-[0_12px_28px_-8px_rgba(30,41,59,0.2),inset_0_1px_1px_rgba(255,255,255,0.85)] backdrop-blur-xs`}
            >
              <Icon className={item.iconSize} />
            </div>
          </div>
        );
      })}
    </div>
  );
};
