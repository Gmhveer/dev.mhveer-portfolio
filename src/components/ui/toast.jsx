import { createContext, useCallback, useContext, useRef, useState } from "react";
import { motion } from "motion/react";
import { AlertTriangle, Check, X } from "lucide-react";

import { cn } from "@/lib/utils";
import { AnimatedList } from "@/components/unlumen-ui/animated-list";

const ToastContext = createContext(() => {});

export const useToast = () => useContext(ToastContext);

/**
 * Toast stack built on Unlumen's AnimatedList; each toast auto-dismisses with a progress bar.
 * toast(title, description, { variant: "success" | "error", duration })
 */
export function ToastProvider({ children, duration = 4500 }) {
  const [toasts, setToasts] = useState([]);
  const idRef = useRef(0);

  const dismiss = useCallback((id) => setToasts((t) => t.filter((x) => x.id !== id)), []);

  const toast = useCallback(
    (title, description, { variant = "success", duration: ms = duration } = {}) => {
      const id = ++idRef.current;
      setToasts((t) => [{ id, title, description, variant, ms }, ...t]);
      setTimeout(() => dismiss(id), ms);
    },
    [dismiss, duration],
  );

  return (
    <ToastContext.Provider value={toast}>
      {children}
      <div
        className="pointer-events-none fixed right-4 bottom-4 z-[70] w-[min(22rem,calc(100vw-2rem))] sm:right-6 sm:bottom-6"
        aria-live="polite"
      >
        <AnimatedList
          items={toasts}
          maxVisible={3}
          gap={10}
          animation="bounce"
          renderItem={(t) => {
            const error = t.variant === "error";
            return (
              <div
                role={error ? "alert" : undefined}
                className={cn(
                  "pointer-events-auto relative flex items-start gap-3 overflow-hidden rounded-2xl border bg-brand-surface/95 px-4 py-4 text-white backdrop-blur",
                  error
                    ? "border-red-500/60 shadow-[0_10px_40px_-10px_rgba(239,68,68,0.45)]"
                    : "border-brand-orange/60 shadow-orange-glow",
                )}
              >
                <div
                  className={cn(
                    "flex h-8 w-8 shrink-0 items-center justify-center rounded-full",
                    error ? "bg-red-500/15 text-red-500" : "bg-brand-orange/20 text-brand-orange",
                  )}
                >
                  {error ? <AlertTriangle className="h-4 w-4" /> : <Check className="h-4 w-4" />}
                </div>
                <div className="min-w-0 flex-1">
                  <p className="font-display text-sm font-bold">{t.title}</p>
                  <p className="mt-0.5 text-xs text-neutral-300">{t.description}</p>
                </div>
                <button
                  type="button"
                  onClick={() => dismiss(t.id)}
                  aria-label="Dismiss notification"
                  className="text-neutral-500 transition-colors hover:text-white"
                >
                  <X className="h-4 w-4" />
                </button>
                <motion.span
                  aria-hidden
                  className={cn("absolute bottom-0 left-0 h-0.5", error ? "bg-red-500" : "bg-brand-orange")}
                  initial={{ width: "100%" }}
                  animate={{ width: "0%" }}
                  transition={{ duration: t.ms / 1000, ease: "linear" }}
                />
              </div>
            );
          }}
        />
      </div>
    </ToastContext.Provider>
  );
}
