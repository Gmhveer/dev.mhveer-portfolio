import { useId, useState } from "react";
import { AnimatePresence, motion, useAnimate } from "motion/react";

import { cn } from "@/lib/utils";
import { sendContactEmail } from "@/lib/send-email";
import { brand, timeSlots } from "@/data/portfolio";
import { MagneticButton } from "@/components/unlumen-ui/magnetic-button";
import { SectionHeading } from "@/components/ui/section-heading";
import { Parallax } from "@/components/ui/parallax";
import { useToast } from "@/components/ui/toast";
import { fadeUp, inView, stagger } from "@/components/ui/motion-presets";
import { BookingCalendar, firstBookableDate, formatBooking } from "./booking-calendar";
import { SendLabel, SentPanel } from "./message-sent";

const MAX_MESSAGE = 600;

const fieldClass =
  "w-full rounded-xl border border-brand-border bg-brand-black px-4 py-3.5 text-white placeholder-neutral-500 transition-[border-color,box-shadow] duration-200 outline-none focus:border-brand-orange focus:shadow-[0_0_0_4px_rgba(255,90,0,0.12)]";

function Field({ label, children, hint }) {
  const id = useId();
  return (
    <motion.div variants={fadeUp}>
      <div className="mb-2 flex items-baseline justify-between">
        <label htmlFor={id} className="block text-sm font-medium text-neutral-300">
          {label}
        </label>
        {hint}
      </div>
      {children(id)}
    </motion.div>
  );
}

const emptyForm = {
  name: "",
  email: "",
  subject: "",
  message: "",
  botcheck: "", // honeypot: real visitors never see or fill it
};

export function Contact() {
  const toast = useToast();
  const [date, setDate] = useState(() => firstBookableDate());
  const [time, setTime] = useState(timeSlots[1]);
  const [form, setForm] = useState(emptyForm);
  const [status, setStatus] = useState("idle"); // idle | sending | sent
  const [sent, setSent] = useState(null);
  const [shakeRef, animate] = useAnimate();
  const sending = status === "sending";

  const set = (key) => (value) => setForm((f) => ({ ...f, [key]: value }));

  const handleSubmit = async (e) => {
    e.preventDefault();
    if (status !== "idle") return;
    setStatus("sending");
    const booking = formatBooking(date, time);
    const done = () => {
      setSent({ name: form.name, email: form.email, booking });
      setForm(emptyForm);
      setStatus("sent");
    };

    // a bot filled the hidden field: act as if it worked, send nothing
    if (form.botcheck) return void setTimeout(done, 900);

    try {
      await sendContactEmail({
        name: form.name.trim(),
        email: form.email.trim(),
        subject: form.subject.trim(),
        message: form.message.trim(),
        extra: { "Requested discovery call": booking },
      });
      done();
    } catch (err) {
      setStatus("idle");
      animate(shakeRef.current, { x: [0, -12, 10, -7, 5, -2, 0] }, { duration: 0.5 });
      toast("Message not sent", `${err.message} You can also email ${brand.email}.`, {
        variant: "error",
        duration: 7000,
      });
    }
  };

  return (
    <section id="contact" className="relative overflow-hidden border-t border-brand-border bg-brand-black py-24 lg:py-32">
      {/* depth layers */}
      <Parallax distance={160} aria-hidden className="pointer-events-none absolute top-1/3 -left-40">
        <motion.div
          className="h-96 w-96 rounded-full bg-brand-orange/10 blur-3xl"
          animate={{ y: [0, 40, 0] }}
          transition={{ duration: 12, repeat: Infinity, ease: "easeInOut" }}
        />
      </Parallax>
      <Parallax distance={-120} aria-hidden className="pointer-events-none absolute top-10 -right-32">
        <div className="h-80 w-80 rounded-full bg-brand-orange/[0.07] blur-3xl" />
      </Parallax>

      <div className="relative mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <SectionHeading
          eyebrow="Start a Project"
          title="Let's Build Something"
          accent="Great"
          description="Pick a date for a free 30-minute discovery call or send over your project brief directly."
        />

        <div className="grid grid-cols-1 items-stretch gap-8 lg:grid-cols-12">
          {/* calendar and form drift at different depths (desktop only) */}
          <Parallax distance={20} desktopOnly className="lg:col-span-5">
          <motion.div
            initial={{ opacity: 0, x: -40, rotate: -1.5 }}
            whileInView={{ opacity: 1, x: 0, rotate: 0 }}
            viewport={{ once: true, amount: 0.25 }}
            transition={{ type: "spring", stiffness: 80, damping: 18 }}
            className="h-full"
          >
            <BookingCalendar date={date} time={time} onDateChange={setDate} onTimeChange={setTime} />
          </motion.div>
          </Parallax>

          <Parallax distance={60} desktopOnly className="lg:col-span-7">
          <motion.div
            initial={{ opacity: 0, x: 40 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true, amount: 0.25 }}
            transition={{ type: "spring", stiffness: 80, damping: 18, delay: 0.1 }}
            className="relative h-full overflow-hidden rounded-3xl border border-brand-border bg-brand-surface p-6 sm:p-8 lg:p-10"
          >
            <div className="pointer-events-none absolute -top-24 -right-24 h-56 w-56 rounded-full bg-brand-orange/10 blur-3xl" />

            <div ref={shakeRef} className="relative">
            {/* the form fades back while the success panel plays over it, so the card keeps its size */}
            <motion.div
              animate={
                status === "sent"
                  ? { opacity: 0, scale: 0.97, filter: "blur(6px)" }
                  : { opacity: 1, scale: 1, filter: "blur(0px)" }
              }
              transition={{ duration: 0.4, ease: "easeOut" }}
              inert={status === "sent" || undefined}
              aria-hidden={status === "sent" || undefined}
            >
            <motion.form
              {...inView(0.2)}
              variants={stagger(0.07, 0.15)}
              onSubmit={handleSubmit}
              aria-busy={sending}
              className="relative space-y-5"
            >
              <input
                type="text"
                name="botcheck"
                tabIndex={-1}
                autoComplete="off"
                aria-hidden="true"
                value={form.botcheck}
                onChange={(e) => set("botcheck")(e.target.value)}
                className="absolute -left-[9999px] h-px w-px opacity-0"
              />
              <div className="grid grid-cols-1 gap-5 sm:grid-cols-2">
                <Field label="Your Name">
                  {(id) => (
                    <input
                      id={id}
                      type="text"
                      required
                      autoComplete="name"
                      placeholder="Alex Morgan"
                      value={form.name}
                      onChange={(e) => set("name")(e.target.value)}
                      className={fieldClass}
                    />
                  )}
                </Field>
                <Field label="Email">
                  {(id) => (
                    <input
                      id={id}
                      type="email"
                      required
                      autoComplete="email"
                      placeholder="alex@company.com"
                      value={form.email}
                      onChange={(e) => set("email")(e.target.value)}
                      className={fieldClass}
                    />
                  )}
                </Field>
              </div>

              <Field label="Subject">
                {(id) => (
                  <input
                    id={id}
                    type="text"
                    required
                    maxLength={120}
                    placeholder="What would you like to talk about?"
                    value={form.subject}
                    onChange={(e) => set("subject")(e.target.value)}
                    className={fieldClass}
                  />
                )}
              </Field>

              <Field
                label="Message"
                hint={
                  <span
                    className={cn(
                      "text-xs tabular-nums transition-colors",
                      form.message.length > MAX_MESSAGE * 0.9 ? "text-brand-orange" : "text-neutral-500",
                    )}
                  >
                    {form.message.length}/{MAX_MESSAGE}
                  </span>
                }
              >
                {(id) => (
                  <textarea
                    id={id}
                    rows={5}
                    required
                    maxLength={MAX_MESSAGE}
                    placeholder="Hi Mahavir, I'd like to talk about..."
                    value={form.message}
                    onChange={(e) => set("message")(e.target.value)}
                    className={cn(fieldClass, "resize-none")}
                  />
                )}
              </Field>

              <motion.div variants={fadeUp} className="rounded-xl border border-dashed border-brand-border px-4 py-3 text-xs text-neutral-400">
                Discovery call:{" "}
                <span className="font-semibold text-white">{formatBooking(date, time)}</span>
                <span className="text-neutral-500"> — change it in the calendar.</span>
              </motion.div>

              <motion.div variants={fadeUp}>
                <MagneticButton
                  type="submit"
                  variant="brand"
                  strength={0.15}
                  disabled={sending}
                  className="h-14 w-full overflow-hidden rounded-xl text-base font-semibold disabled:opacity-100"
                >
                  {/* light sweep while the message is in flight */}
                  {sending && (
                    <motion.span
                      aria-hidden
                      className="pointer-events-none absolute inset-y-0 left-0 w-1/3 bg-gradient-to-r from-transparent via-white/35 to-transparent"
                      initial={{ x: "-120%" }}
                      animate={{ x: "320%" }}
                      transition={{ duration: 1.1, repeat: Infinity, ease: "easeInOut" }}
                    />
                  )}
                  <AnimatePresence mode="wait" initial={false}>
                    <SendLabel key={sending ? "sending" : "idle"} sending={sending} />
                  </AnimatePresence>
                </MagneticButton>
              </motion.div>
            </motion.form>
            </motion.div>

            <AnimatePresence>
              {status === "sent" && sent && (
                <SentPanel
                  name={sent.name}
                  email={sent.email}
                  booking={sent.booking}
                  onReset={() => setStatus("idle")}
                />
              )}
            </AnimatePresence>
            </div>
          </motion.div>
          </Parallax>
        </div>
      </div>
    </section>
  );
}
