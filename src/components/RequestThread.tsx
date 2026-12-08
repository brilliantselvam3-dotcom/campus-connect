import React, { useState } from 'react';
import { AnimatePresence, motion } from 'framer-motion';
import { Send } from 'lucide-react';
import type { ThreadMessage, UserRole } from '../types';

interface RequestThreadProps {
  messages: ThreadMessage[];
  currentRole: UserRole;
  onSendReply: (body: string) => Promise<void>;
  placeholder?: string;
}

function formatTime(iso: string): string {
  try {
    return new Date(iso).toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' });
  } catch {
    return '';
  }
}

export const RequestThread: React.FC<RequestThreadProps> = ({
  messages,
  currentRole,
  onSendReply,
  placeholder = 'Write a reply...',
}) => {
  const [draft, setDraft] = useState('');
  const [sending, setSending] = useState(false);

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!draft.trim() || sending) return;
    setSending(true);
    try {
      await onSendReply(draft.trim());
      setDraft('');
    } finally {
      setSending(false);
    }
  };

  return (
    <div className="mt-4 rounded-xl border border-slate-200/70 bg-slate-50/75 p-3.5 backdrop-blur-xs sm:p-4">
      <div className="mb-2.5 flex items-center justify-between">
        <span className="text-xs font-semibold uppercase tracking-wider text-slate-500">
          Conversation Thread ({messages.length})
        </span>
      </div>

      {messages.length === 0 ? (
        <p className="py-2 text-xs text-slate-500">
          No replies yet. Start a conversation below.
        </p>
      ) : (
        <div className="mb-3 max-h-60 space-y-2.5 overflow-y-auto pr-1">
          <AnimatePresence initial={false}>
            {messages.map((msg) => {
              const isSelf = msg.senderRole === currentRole;
              const isStaff = msg.senderRole === 'staff';
              return (
                <motion.div
                  key={msg.id}
                  initial={{ opacity: 0, y: 8, scale: 0.98 }}
                  animate={{ opacity: 1, y: 0, scale: 1 }}
                  transition={{ duration: 0.2, ease: [0.22, 1, 0.36, 1] }}
                  className={`flex flex-col ${isSelf ? 'items-end' : 'items-start'}`}
                >
                  <div
                    className={`max-w-[88%] rounded-2xl px-3.5 py-2 text-sm shadow-xs sm:max-w-[78%] ${
                      isStaff
                        ? 'border border-indigo-100 bg-indigo-50/90 text-slate-900'
                        : 'border border-slate-200 bg-white/95 text-slate-900'
                    }`}
                  >
                    <div className="mb-0.5 flex items-center gap-2 text-[11px]">
                      <span className="font-semibold text-slate-800">{msg.senderName}</span>
                      <span
                        className={`rounded px-1.5 py-0.5 text-[10px] font-medium uppercase ${
                          isStaff
                            ? 'bg-indigo-100 text-indigo-700'
                            : 'bg-slate-100 text-slate-600'
                        }`}
                      >
                        {msg.senderRole}
                      </span>
                      <span className="text-slate-400">{formatTime(msg.createdAt)}</span>
                    </div>
                    <p className="whitespace-pre-wrap text-xs leading-relaxed text-slate-700 sm:text-sm">
                      {msg.body}
                    </p>
                  </div>
                </motion.div>
              );
            })}
          </AnimatePresence>
        </div>
      )}

      <form onSubmit={handleSubmit} className="flex items-center gap-2">
        <input
          type="text"
          value={draft}
          onChange={(e) => setDraft(e.target.value)}
          placeholder={placeholder}
          className="input-glow min-w-0 flex-1 rounded-xl border border-slate-200 bg-white px-3 py-2 text-xs text-slate-900 outline-none sm:text-sm"
        />
        <motion.button
          type="submit"
          whileTap={{ scale: 0.96 }}
          disabled={!draft.trim() || sending}
          className="btn-gradient-primary inline-flex shrink-0 items-center gap-1.5 rounded-xl px-3.5 py-2 text-xs font-semibold text-white disabled:cursor-not-allowed disabled:opacity-50 sm:text-sm"
        >
          <Send className="h-3.5 w-3.5" />
          <span>Send</span>
        </motion.button>
      </form>
    </div>
  );
};
