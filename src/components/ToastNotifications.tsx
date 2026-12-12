import React from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { Sparkles } from 'lucide-react';
import { useStore } from '../context/StoreContext';

export const ToastNotifications: React.FC = () => {
  const { toasts } = useStore();

  return (
    <div
      aria-live="polite"
      className="pointer-events-none fixed bottom-5 right-5 z-[60] flex max-w-sm flex-col gap-2"
    >
      <AnimatePresence>
        {toasts.map((toast) => (
          <motion.div
            key={toast.id}
            initial={{ opacity: 0, y: 16, scale: 0.94 }}
            animate={{ opacity: 1, y: 0, scale: 1 }}
            exit={{ opacity: 0, y: 8, scale: 0.94 }}
            className="luxury-glass flex items-center gap-2.5 rounded-2xl px-4 py-3 text-xs font-medium text-[#F6E2A2] shadow-[0_14px_40px_rgba(0,0,0,0.8)]"
          >
            <Sparkles className="h-4 w-4 shrink-0 text-[#D4AF37]" />
            <span>{toast.text}</span>
          </motion.div>
        ))}
      </AnimatePresence>
    </div>
  );
};
