import { useEffect, useRef } from "react";
import { createPortal } from "react-dom";
import { AnimatePresence, motion } from "motion/react";
import { X } from "lucide-react";

import { cn } from "@/lib/utils";

/**
 * Animated dialog: blurred backdrop fade + spring panel.
 * Closes on Escape, backdrop click and the ✕ button; locks body scroll while open.
 */
export function Modal({ open, onClose, children, className, labelledBy }) {
  const panelRef = useRef(null);

  useEffect(() => {
    if (!open) return;
    const onKey = (e) => e.key === "Escape" && onClose();
    const previous = document.activeElement;
    document.addEventListener("keydown", onKey);
    document.body.style.overflow = "hidden";
    const t = setTimeout(() => panelRef.current?.focus(), 50);
    return () => {
      clearTimeout(t);
      document.removeEventListener("keydown", onKey);
      document.body.style.overflow = "";
      previous?.focus?.();
    };
  }, [open, onClose]);

  return createPortal(
    <AnimatePresence>
      {open && (
        <motion.div
          className="fixed inset-0 z-[60] flex items-center justify-center p-4"
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          exit={{ opacity: 0 }}
        >
          <motion.div
            aria-hidden
            className="absolute inset-0 bg-black/75 backdrop-blur-md"
            onClick={onClose}
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            transition={{ duration: 0.25 }}
          />
          <motion.div
            ref={panelRef}
            role="dialog"
            aria-modal="true"
            aria-labelledby={labelledBy}
            tabIndex={-1}
            className={cn(
              "relative w-full max-h-[90vh] overflow-y-auto rounded-3xl border border-brand-border bg-brand-surface p-6 shadow-2xl outline-none sm:p-8",
              className,
            )}
            initial={{ opacity: 0, y: 40, scale: 0.95 }}
            animate={{ opacity: 1, y: 0, scale: 1 }}
            exit={{ opacity: 0, y: 24, scale: 0.97 }}
            transition={{ type: "spring", stiffness: 260, damping: 26 }}
          >
            <motion.button
              type="button"
              onClick={onClose}
              aria-label="Close dialog"
              whileHover={{ rotate: 90, scale: 1.05 }}
              whileTap={{ scale: 0.9 }}
              className="absolute top-5 right-5 z-10 flex h-10 w-10 items-center justify-center rounded-full border border-brand-border bg-brand-black text-neutral-400 transition-colors hover:border-brand-orange hover:text-white"
            >
              <X className="h-4 w-4" />
            </motion.button>
            {children}
          </motion.div>
        </motion.div>
      )}
    </AnimatePresence>,
    document.body,
  );
}
