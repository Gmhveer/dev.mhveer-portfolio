import { motion } from "motion/react";

import { brand } from "@/data/portfolio";
import { Modal } from "@/components/ui/modal";
import { useToast } from "@/components/ui/toast";
import { fadeUp, stagger } from "@/components/ui/motion-presets";

const inputClass =
  "w-full rounded-xl border border-brand-border bg-brand-black px-4 py-3 text-white placeholder-neutral-500 outline-none transition-[border-color,box-shadow] focus:border-brand-orange focus:shadow-[0_0_0_4px_rgba(255,90,0,0.12)]";

export function LoginModal({ open, onClose }) {
  const toast = useToast();

  const handleSubmit = (e) => {
    e.preventDefault();
    onClose();
    toast("Demo Mode", "Client portal access is enabled for active project partners.");
  };

  return (
    <Modal open={open} onClose={onClose} className="max-w-md" labelledBy="login-title">
      <motion.div initial="hidden" animate="show" variants={stagger(0.07, 0.1)}>
        <motion.div variants={fadeUp} className="mb-1 font-display text-lg font-bold text-brand-orange">
          {brand.mark} Client Portal
        </motion.div>
        <motion.h3 variants={fadeUp} id="login-title" className="font-display text-2xl font-bold text-white">
          Sign in to your workspace
        </motion.h3>
        <motion.p variants={fadeUp} className="mt-1 mb-6 text-sm text-neutral-400">
          Track milestones, staging links, and invoices.
        </motion.p>
        <form onSubmit={handleSubmit} className="space-y-4">
          <motion.input
            variants={fadeUp}
            type="email"
            required
            autoComplete="email"
            aria-label="Email"
            placeholder="client@company.com"
            className={inputClass}
          />
          <motion.input
            variants={fadeUp}
            type="password"
            required
            autoComplete="current-password"
            aria-label="Password"
            placeholder="••••••••"
            className={inputClass}
          />
          <motion.button
            variants={fadeUp}
            whileHover={{ y: -2 }}
            whileTap={{ scale: 0.98 }}
            type="submit"
            className="w-full rounded-xl bg-brand-orange py-3.5 text-sm font-semibold text-white shadow-orange-sm transition-colors hover:bg-brand-orange-hover"
          >
            Sign In
          </motion.button>
        </form>
      </motion.div>
    </Modal>
  );
}
