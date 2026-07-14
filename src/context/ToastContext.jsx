import { AnimatePresence, motion } from 'framer-motion';
import { createContext, useCallback, useContext, useMemo, useState } from 'react';
import { FiCheckCircle, FiInfo, FiX } from 'react-icons/fi';

const ToastContext = createContext(null);

export function ToastProvider({ children }) {
  const [toasts, setToasts] = useState([]);

  const removeToast = useCallback((id) => {
    setToasts((items) => items.filter((toast) => toast.id !== id));
  }, []);

  const addToast = useCallback(
    ({ title, message, type = 'success' }) => {
      const id = crypto.randomUUID();
      setToasts((items) => [...items, { id, title, message, type }]);
      window.setTimeout(() => removeToast(id), 3200);
    },
    [removeToast],
  );

  const value = useMemo(() => ({ addToast, removeToast }), [addToast, removeToast]);

  return (
    <ToastContext.Provider value={value}>
      {children}
      <div className="fixed right-4 top-24 z-[90] flex w-[calc(100vw-2rem)] max-w-sm flex-col gap-3" aria-live="polite">
        <AnimatePresence initial={false}>
          {toasts.map((toast) => (
            <motion.div
              key={toast.id}
              initial={{ opacity: 0, x: 24, scale: 0.98 }}
              animate={{ opacity: 1, x: 0, scale: 1 }}
              exit={{ opacity: 0, x: 24, scale: 0.98 }}
              className="flex items-start gap-3 rounded-md border border-ink/10 bg-white/95 p-4 shadow-aurelia backdrop-blur-xl dark:border-white/10 dark:bg-ink/95"
              role="status"
            >
              <span className="mt-0.5 text-gold">{toast.type === 'info' ? <FiInfo /> : <FiCheckCircle />}</span>
              <div className="min-w-0 flex-1">
                <p className="text-sm font-semibold text-ink dark:text-white">{toast.title}</p>
                {toast.message ? <p className="mt-1 text-sm text-ink/65 dark:text-white/68">{toast.message}</p> : null}
              </div>
              <button
                type="button"
                aria-label="Close notification"
                onClick={() => removeToast(toast.id)}
                className="rounded-full p-1 text-ink/50 transition hover:bg-ink/5 hover:text-ink dark:text-white/60 dark:hover:bg-white/10 dark:hover:text-white"
              >
                <FiX />
              </button>
            </motion.div>
          ))}
        </AnimatePresence>
      </div>
    </ToastContext.Provider>
  );
}

export function useToast() {
  const context = useContext(ToastContext);
  if (!context) {
    throw new Error('useToast must be used within ToastProvider');
  }
  return context;
}
