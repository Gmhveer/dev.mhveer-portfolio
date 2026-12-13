import { useMemo, useState } from "react";
import { AnimatePresence, motion } from "motion/react";
import { ChevronLeft, ChevronRight } from "lucide-react";

import { cn } from "@/lib/utils";
import { timeSlots } from "@/data/portfolio";
import { AnimateCount } from "@/components/unlumen-ui/animate-count";

const MONTHS = [
  "January", "February", "March", "April", "May", "June",
  "July", "August", "September", "October", "November", "December",
];
const WEEKDAYS = ["Su", "Mo", "Tu", "We", "Th", "Fr", "Sa"];

const startOfDay = (d) => new Date(d.getFullYear(), d.getMonth(), d.getDate());

/** Bookable = from tomorrow onwards, weekdays only. */
const isBookable = (date, today) => {
  const day = date.getDay();
  return date > today && day !== 0 && day !== 6;
};

export function firstBookableDate(from = new Date()) {
  const today = startOfDay(from);
  const d = new Date(today);
  do d.setDate(d.getDate() + 1);
  while (!isBookable(d, today));
  return d;
}

export const formatBooking = (date, time) =>
  `${MONTHS[date.getMonth()].slice(0, 3)} ${date.getDate()}, ${date.getFullYear()} • ${time}`;

const slide = {
  enter: (dir) => ({ x: dir * 40, opacity: 0, filter: "blur(4px)" }),
  center: { x: 0, opacity: 1, filter: "blur(0px)" },
  exit: (dir) => ({ x: dir * -40, opacity: 0, filter: "blur(4px)" }),
};

export function BookingCalendar({ date, time, onDateChange, onTimeChange }) {
  const today = useMemo(() => startOfDay(new Date()), []);
  const [view, setView] = useState({ year: date.getFullYear(), month: date.getMonth() });
  const [dir, setDir] = useState(1);

  const cells = useMemo(() => {
    const first = new Date(view.year, view.month, 1).getDay();
    const total = new Date(view.year, view.month + 1, 0).getDate();
    return [
      ...Array.from({ length: first }, () => null),
      ...Array.from({ length: total }, (_, i) => new Date(view.year, view.month, i + 1)),
    ];
  }, [view]);

  const atCurrentMonth = view.year === today.getFullYear() && view.month === today.getMonth();

  const shift = (delta) => {
    setDir(delta);
    setView(({ year, month }) => {
      const d = new Date(year, month + delta, 1);
      return { year: d.getFullYear(), month: d.getMonth() };
    });
  };

  const monthKey = `${view.year}-${view.month}`;

  return (
    <div className="relative flex h-full flex-col justify-between overflow-hidden rounded-3xl bg-brand-orange p-6 text-white shadow-orange-glow sm:p-8">
      {/* soft decorative light */}
      <motion.div
        aria-hidden
        className="pointer-events-none absolute -top-20 -right-20 h-64 w-64 rounded-full bg-white/20 blur-3xl"
        animate={{ scale: [1, 1.15, 1], opacity: [0.6, 0.9, 0.6] }}
        transition={{ duration: 7, repeat: Infinity, ease: "easeInOut" }}
      />
      <div className="pointer-events-none absolute inset-0 noise opacity-[0.06]" />

      <div className="relative">
        <div className="mb-6 flex items-center justify-between">
          <div>
            <p className="text-xs font-semibold tracking-wider text-white/80 uppercase">Book a Discovery Call</p>
            <div className="relative h-8 overflow-hidden">
              <AnimatePresence mode="popLayout" custom={dir} initial={false}>
                <motion.h3
                  key={monthKey}
                  custom={dir}
                  variants={{
                    enter: (d) => ({ y: d * 24, opacity: 0 }),
                    center: { y: 0, opacity: 1 },
                    exit: (d) => ({ y: d * -24, opacity: 0 }),
                  }}
                  initial="enter"
                  animate="center"
                  exit="exit"
                  transition={{ type: "spring", stiffness: 300, damping: 30 }}
                  className="font-display text-2xl font-bold"
                  aria-live="polite"
                >
                  {MONTHS[view.month]} {view.year}
                </motion.h3>
              </AnimatePresence>
            </div>
          </div>
          <div className="flex items-center gap-2">
            {[
              { delta: -1, label: "Previous month", Icon: ChevronLeft, disabled: atCurrentMonth },
              { delta: 1, label: "Next month", Icon: ChevronRight, disabled: false },
            ].map(({ delta, label, Icon, disabled }) => (
              <motion.button
                key={label}
                type="button"
                aria-label={label}
                disabled={disabled}
                onClick={() => shift(delta)}
                whileHover={{ scale: 1.08 }}
                whileTap={{ scale: 0.9 }}
                className="flex h-9 w-9 items-center justify-center rounded-full bg-black/20 transition-colors hover:bg-black/35 disabled:cursor-not-allowed disabled:opacity-40"
              >
                <Icon className="h-4 w-4" strokeWidth={2.5} />
              </motion.button>
            ))}
          </div>
        </div>

        <div className="mb-3 grid grid-cols-7 gap-1 text-center text-xs font-semibold text-white/75">
          {WEEKDAYS.map((d) => (
            <span key={d}>{d}</span>
          ))}
        </div>

        <div className="relative min-h-[16.5rem]">
          <AnimatePresence mode="popLayout" custom={dir} initial={false}>
            <motion.div
              key={monthKey}
              custom={dir}
              variants={slide}
              initial="enter"
              animate="center"
              exit="exit"
              transition={{ type: "spring", stiffness: 260, damping: 30 }}
              className="grid grid-cols-7 gap-1.5 text-center text-sm font-medium"
              role="grid"
              aria-label={`${MONTHS[view.month]} ${view.year}`}
            >
              {cells.map((cell, i) => {
                if (!cell) return <span key={`blank-${i}`} />;
                const bookable = isBookable(cell, today);
                const selected = cell.getTime() === date.getTime();
                const isToday = cell.getTime() === today.getTime();
                return (
                  <motion.button
                    key={cell.toISOString()}
                    type="button"
                    disabled={!bookable}
                    onClick={() => onDateChange(cell)}
                    whileHover={bookable ? { scale: 1.12 } : undefined}
                    whileTap={bookable ? { scale: 0.92 } : undefined}
                    aria-pressed={selected}
                    aria-label={cell.toDateString()}
                    className={cn(
                      "relative mx-auto flex h-10 w-10 items-center justify-center rounded-full transition-colors",
                      bookable ? "hover:bg-black/20" : "cursor-not-allowed text-white/35",
                      selected && "text-brand-orange",
                      isToday && !selected && "ring-1 ring-white/50",
                    )}
                  >
                    {selected && (
                      <motion.span
                        layoutId="calendar-selected"
                        className="absolute inset-0 rounded-full bg-white shadow-lg"
                        transition={{ type: "spring", stiffness: 380, damping: 30 }}
                      />
                    )}
                    <span className={cn("relative z-10", selected && "font-bold")}>{cell.getDate()}</span>
                  </motion.button>
                );
              })}
            </motion.div>
          </AnimatePresence>
        </div>

        {/* time slots */}
        <div className="mt-4">
          <p className="mb-2 text-xs font-semibold tracking-wider text-white/80 uppercase">Time (your local)</p>
          <div className="flex flex-wrap gap-2">
            {timeSlots.map((slot) => (
              <motion.button
                key={slot}
                type="button"
                onClick={() => onTimeChange(slot)}
                whileTap={{ scale: 0.94 }}
                aria-pressed={time === slot}
                className={cn(
                  "relative rounded-full border px-3 py-1.5 text-xs font-semibold transition-colors",
                  time === slot ? "border-transparent text-white" : "border-white/30 text-white/85 hover:border-white/70",
                )}
              >
                {time === slot && (
                  <motion.span
                    layoutId="slot-selected"
                    className="absolute inset-0 rounded-full bg-brand-black"
                    transition={{ type: "spring", stiffness: 380, damping: 30 }}
                  />
                )}
                <span className="relative z-10">{slot}</span>
              </motion.button>
            ))}
          </div>
        </div>
      </div>

      {/* selection summary */}
      <div className="relative mt-8 flex items-center justify-between border-t border-white/20 pt-5">
        <div className="flex items-center gap-4">
          <div className="flex h-14 w-14 flex-col items-center justify-center rounded-2xl bg-white text-brand-orange shadow-lg">
            <span className="text-[9px] font-bold tracking-wider uppercase">{MONTHS[date.getMonth()].slice(0, 3)}</span>
            <AnimateCount className="font-display text-xl leading-none font-bold">{date.getDate()}</AnimateCount>
          </div>
          <div>
            <p className="text-xs text-white/80">Selected Date</p>
            <AnimatePresence mode="wait" initial={false}>
              <motion.p
                key={formatBooking(date, time)}
                initial={{ opacity: 0, y: 6 }}
                animate={{ opacity: 1, y: 0 }}
                exit={{ opacity: 0, y: -6 }}
                transition={{ duration: 0.18 }}
                className="font-display text-base font-bold"
              >
                {formatBooking(date, time)}
              </motion.p>
            </AnimatePresence>
          </div>
        </div>
        <span className="rounded-full bg-brand-black px-3 py-1 text-xs font-semibold text-white">30 Min</span>
      </div>
    </div>
  );
}
