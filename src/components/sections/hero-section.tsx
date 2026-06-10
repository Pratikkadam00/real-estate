"use client";

import Image from "next/image";
import Link from "next/link";
import { useEffect, useState } from "react";
import {
  AnimatePresence,
  motion,
  useMotionValue,
  useReducedMotion,
  useScroll,
  useSpring,
  useTransform
} from "framer-motion";
import {
  ArrowRight,
  CalendarCheck,
  Gauge,
  MessageSquareText,
  ShieldCheck,
  TrendingUp,
  Zap
} from "lucide-react";

import { TextReveal } from "@/components/motion/text-reveal";
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";

const particleIndexes = Array.from({ length: 24 }, (_, index) => index);

const conciergeThreads = [
  [
    {
      sender: "client",
      label: "Buyer",
      text: "Relocating to Dubai. Waterfront options under $2.8M?"
    },
    {
      sender: "ai",
      label: "Veloriq Desk",
      text: "Matched 4 marina residences, filtered for yield and viewing readiness."
    },
    {
      sender: "ai",
      label: "Veloriq Desk",
      text: "Private viewing available tomorrow at 12:30 or Thursday at 16:00."
    }
  ],
  [
    {
      sender: "client",
      label: "Investor",
      text: "Still interested if there is private inventory with stronger rental upside."
    },
    {
      sender: "ai",
      label: "Veloriq Desk",
      text: "Found 2 private opportunities matching your yield threshold."
    },
    {
      sender: "ai",
      label: "Veloriq Desk",
      text: "Holding a 10-minute briefing slot and preparing the comparison."
    }
  ],
  [
    {
      sender: "client",
      label: "Vendor",
      text: "Can you update me on buyer sentiment after this week's viewings?"
    },
    {
      sender: "ai",
      label: "Veloriq Desk",
      text: "Recorded 11 qualified inquiries, 5 viewings, and 3 second-access requests."
    },
    {
      sender: "ai",
      label: "Veloriq Desk",
      text: "Your vendor report is being prepared with next pricing action."
    }
  ]
];

function LiveConciergeThread() {
  const [threadIndex, setThreadIndex] = useState(0);
  const [visibleMessages, setVisibleMessages] = useState(1);
  const thread = conciergeThreads[threadIndex];
  const clientMessage = thread[0]!;
  const currentAiMessage = visibleMessages > 1 ? thread[Math.min(visibleMessages - 1, thread.length - 1)]! : null;
  const renderedMessages = currentAiMessage ? [clientMessage, currentAiMessage] : [clientMessage];
  const showTyping = currentAiMessage === null;

  useEffect(() => {
    const nextDelay = visibleMessages < thread.length ? 1250 : 4200;
    const timeout = window.setTimeout(() => {
      if (visibleMessages < thread.length) {
        setVisibleMessages((value) => value + 1);
        return;
      }

      setThreadIndex((value) => (value + 1) % conciergeThreads.length);
      setVisibleMessages(1);
    }, nextDelay);

    return () => window.clearTimeout(timeout);
  }, [thread.length, visibleMessages]);

  return (
    <div className="flex h-[360px] flex-col rounded-sm border border-white/10 bg-white/[0.035] p-4 sm:h-[340px] xl:h-[360px]">
      <div className="mb-4 flex shrink-0 items-center justify-between gap-3">
        <div className="flex items-center gap-3">
          <MessageSquareText className="size-5 text-[#E5E5E5]" />
          <div>
            <p className="text-sm font-semibold text-white">Live concierge conversation</p>
            <p className="technical text-[10px] uppercase text-zinc-500">Reply prepared in 0.4s</p>
          </div>
        </div>
        <span className="technical rounded-sm border border-[#0057FF]/25 bg-[#0057FF]/10 px-2 py-1 text-[10px] uppercase text-[#E5E5E5]">
          Active
        </span>
      </div>

      <div className="relative flex-1 overflow-hidden rounded-sm border border-white/[0.06] bg-black/[0.16]">
        <div className="absolute inset-0 flex min-h-0 flex-col justify-end gap-3 overflow-hidden p-3 pb-4 sm:p-4">
          <AnimatePresence initial={false} mode="popLayout">
            {renderedMessages.map((message) => {
              const isAi = message.sender === "ai";

              return (
                <motion.div
                  key={`${threadIndex}-${message.sender}-${message.text}`}
                  layout
                  className={`flex shrink-0 ${isAi ? "justify-start" : "justify-end"}`}
                  initial={{ opacity: 0, y: 10, scale: 0.98 }}
                  animate={{ opacity: 1, y: 0, scale: 1 }}
                  exit={{ opacity: 0, y: -8 }}
                  transition={{ duration: 0.35, ease: [0.22, 1, 0.36, 1] }}
                >
                  <div
                    className={`max-w-[94%] rounded-sm border px-3 py-2 shadow-[0_18px_45px_rgba(0,0,0,0.22)] sm:max-w-[92%] ${
                      isAi
                        ? "border-white/10 bg-[#0A0A0A]/80 text-zinc-300"
                        : "border-[#0057FF]/25 bg-[#0057FF]/10 text-[#E5E5E5]"
                    }`}
                  >
                    <p className="technical mb-1 text-[10px] uppercase text-zinc-500">{message.label}</p>
                    <p className="text-[13px] leading-5 sm:text-sm sm:leading-6">{message.text}</p>
                  </div>
                </motion.div>
              );
            })}
          </AnimatePresence>

          {showTyping ? (
            <motion.div
              layout
              className="flex shrink-0 justify-start"
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
            >
              <div className="rounded-sm border border-white/10 bg-[#0A0A0A]/80 px-3 py-2">
                <p className="technical mb-1 text-[10px] uppercase text-zinc-500">Veloriq Desk typing</p>
                <div className="flex gap-1">
                  {[0, 1, 2].map((dot) => (
                    <motion.span
                      key={dot}
                      className="size-1.5 rounded-sm bg-[#E5E5E5]"
                      animate={{ opacity: [0.25, 1, 0.25] }}
                      transition={{ duration: 0.9, repeat: Infinity, delay: dot * 0.14 }}
                    />
                  ))}
                </div>
              </div>
            </motion.div>
          ) : null}
        </div>
      </div>
    </div>
  );
}

export function HeroSection() {
  const prefersReducedMotion = useReducedMotion();
  const { scrollY } = useScroll();
  const parallaxY = useTransform(scrollY, [0, 900], [0, prefersReducedMotion ? 0 : 110]);
  const watermarkY = useTransform(scrollY, [0, 900], [0, prefersReducedMotion ? 0 : 60]);

  const rawTiltX = useMotionValue(0);
  const rawTiltY = useMotionValue(0);
  const tiltX = useSpring(rawTiltX, { stiffness: 150, damping: 22 });
  const tiltY = useSpring(rawTiltY, { stiffness: 150, damping: 22 });

  const handleTilt = (event: React.PointerEvent<HTMLDivElement>) => {
    if (prefersReducedMotion || event.pointerType !== "mouse") return;
    const rect = event.currentTarget.getBoundingClientRect();
    const px = (event.clientX - rect.left) / rect.width - 0.5;
    const py = (event.clientY - rect.top) / rect.height - 0.5;
    rawTiltY.set(px * 3.5);
    rawTiltX.set(-py * 2.5);
  };

  const resetTilt = () => {
    rawTiltX.set(0);
    rawTiltY.set(0);
  };

  return (
    <section className="relative min-h-[88svh] overflow-hidden pt-16">
      <motion.div className="absolute inset-0 scale-[1.08]" style={{ y: parallaxY }}>
        <Image
          src="/images/hero-residence.jpg"
          alt="Luxury modern real estate residence at dusk"
          fill
          priority
          sizes="100vw"
          className="object-cover"
        />
      </motion.div>
      <div className="absolute inset-0 bg-[linear-gradient(90deg,rgba(5,5,5,0.96)_0%,rgba(5,5,5,0.86)_48%,rgba(5,5,5,0.64)_100%)]" />
      <div className="absolute inset-0 bg-[linear-gradient(180deg,rgba(5,5,5,0)_0%,rgba(5,5,5,0.78)_82%,#050505_100%)]" />
      <div className="aurora absolute left-[-12%] top-[-18%] h-[42%] w-[46%] bg-[#0057FF]/15 blur-[120px]" />
      <div className="aurora-reverse absolute bottom-[-18%] right-[-12%] h-[42%] w-[46%] bg-white/[0.06] blur-[120px]" />
      <div className="luxury-grid absolute inset-0 opacity-45" />
      <div className="noise" />

      <motion.div
        aria-hidden="true"
        className="pointer-events-none absolute inset-x-0 top-12 select-none overflow-hidden md:top-8"
        style={{ y: watermarkY }}
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        transition={{ duration: 1.6, ease: "easeOut", delay: 0.15 }}
      >
        <p className="luxury-heading w-full bg-[linear-gradient(180deg,rgba(255,255,255,0.075),rgba(255,255,255,0.015))] bg-clip-text text-center text-[clamp(5rem,16.5vw,16rem)] font-semibold leading-none tracking-[-0.02em] text-transparent">
          VELORIQ
        </p>
      </motion.div>

      {particleIndexes.map((index) => (
        <motion.span
          key={index}
          aria-hidden="true"
          className="absolute h-1 w-6 rounded-sm bg-white/20"
          style={{
            left: `${8 + ((index * 37) % 86)}%`,
            top: `${18 + ((index * 19) % 60)}%`
          }}
          animate={{
            opacity: [0.16, 0.58, 0.16],
            x: [0, index % 2 === 0 ? 18 : -18, 0]
          }}
          transition={{
            duration: 5 + (index % 4),
            repeat: Infinity,
            ease: "easeInOut",
            delay: index * 0.08
          }}
        />
      ))}

      <div className="relative mx-auto grid max-w-7xl gap-10 px-4 py-16 sm:px-6 md:py-24 lg:grid-cols-[1.05fr_0.95fr] lg:items-start lg:px-8">
        <div>
          <motion.div
            initial={{ opacity: 0, y: -10 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6, ease: [0.22, 1, 0.36, 1] }}
          >
            <Badge className="mb-6 border-white/10 bg-white/[0.04] text-[#E5E5E5] backdrop-blur-xl">
              <span className="mr-2 size-2 animate-pulse bg-[#0057FF] shadow-[0_0_18px_rgba(0,87,255,0.9)]" /> Now onboarding Q3 2026 partners
            </Badge>
          </motion.div>
          <h1 className="max-w-5xl text-5xl font-semibold leading-[0.95] text-white md:text-7xl lg:text-8xl">
            <TextReveal text="The Operating Layer" delay={0.05} /> <br />
            <TextReveal text="For Elite Real Estate." wordClassName="text-gradient" delay={0.28} />
          </h1>
          <motion.p
            className="mt-7 max-w-2xl text-lg leading-8 text-zinc-400 md:text-xl"
            initial={{ opacity: 0, y: 18 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.5, duration: 0.75 }}
          >
            Serious buyers decide in minutes. The average brokerage replies in hours.
            Veloriq answers in 0.4 seconds &mdash; qualifying intent, booking viewings, and
            protecting every deal your agents have not had time to touch.
          </motion.p>

          <motion.div
            className="mt-8 flex flex-col gap-3 sm:flex-row"
            initial={{ opacity: 0, y: 18 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.62, duration: 0.7 }}
          >
            <motion.div whileHover={{ y: -2 }} whileTap={{ scale: 0.98 }}>
              <Button asChild size="lg" variant="premium">
                <Link href="/demo-booking">
                  Inquire for Partnership <ArrowRight />
                </Link>
              </Button>
            </motion.div>
            <motion.div whileHover={{ y: -2 }} whileTap={{ scale: 0.98 }}>
              <Button asChild size="lg" variant="secondary" className="bg-black/[0.35] text-white hover:bg-white/10">
                <Link href="/case-studies">
                  <TrendingUp /> See Client Results
                </Link>
              </Button>
            </motion.div>
          </motion.div>

          <div className="mt-10 grid max-w-2xl gap-3 sm:grid-cols-3">
            {[
              ["Avg. Response Time", "0.4s"],
              ["Qualified Leads", "1,240"],
              ["ROI Tracking", "12.4x"]
            ].map(([label, value], index) => (
              <motion.div
                key={label}
                className="glass-panel rounded-sm p-4"
                initial={{ opacity: 0, y: 12 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ delay: 0.72 + index * 0.07, duration: 0.6 }}
              >
                <p className="technical text-[10px] uppercase text-zinc-500">Live Data</p>
                <p className="mt-1 text-xs text-zinc-400">{label}</p>
                <p className="metric-number mt-2 text-2xl font-semibold text-white">{value}</p>
              </motion.div>
            ))}
          </div>
        </div>

        <motion.div
          className="relative mx-auto w-full max-w-xl lg:mt-14 lg:max-w-none xl:mt-16"
          initial={{ opacity: 0, scale: 0.96, y: 24 }}
          animate={{ opacity: 1, scale: 1, y: 0 }}
          transition={{ delay: 0.28, duration: 0.8, ease: [0.22, 1, 0.36, 1] }}
          style={{ rotateX: tiltX, rotateY: tiltY, transformPerspective: 1400 }}
          onPointerMove={handleTilt}
          onPointerLeave={resetTilt}
        >
          <div className="glow-border rounded-lg">
            <div className="glass-panel flex flex-col overflow-hidden rounded-lg lg:min-h-[890px] xl:min-h-[930px]">
              <div className="flex items-center justify-between border-b border-white/10 px-5 py-4">
                <div>
                  <p className="text-sm font-semibold text-white">Deal-flow command center</p>
                  <p className="text-xs text-slate-300">Live lead recovery and client response orchestration</p>
                </div>
                <span className="rounded-sm border border-[#0057FF]/35 bg-[#0057FF]/10 px-2.5 py-1 text-xs text-[#E5E5E5]">
                  Online
                </span>
              </div>

              <div className="flex flex-1 flex-col gap-4 p-5">
                <div className="grid gap-3 sm:grid-cols-3">
                  {[
                    { icon: Zap, label: "Avg response", value: "42s" },
                    { icon: CalendarCheck, label: "Booked this week", value: "31" },
                    { icon: ShieldCheck, label: "GDPR checks", value: "100%" }
                  ].map((item) => (
                    <div key={item.label} className="rounded-sm border border-white/10 bg-white/[0.04] p-3">
                      <item.icon className="mb-3 size-4 text-[#E5E5E5]" />
                      <p className="technical text-xs text-zinc-500">{item.label}</p>
                      <p className="metric-number mt-1 text-xl font-semibold text-white">{item.value}</p>
                    </div>
                  ))}
                </div>

                <div className="grid gap-4 xl:grid-cols-[0.95fr_1.05fr]">
                  <div className="rounded-sm border border-white/10 bg-black/[0.24] p-4">
                    <div className="mb-4 flex items-center justify-between">
                      <p className="text-sm font-semibold text-white">Qualification stream</p>
                      <Gauge className="size-4 text-[#E5E5E5]" />
                    </div>
                    <div className="space-y-3">
                      {[
                        ["Dubai Marina buyer", "Budget verified", "91%"],
                        ["Mayfair relocation", "Viewing booked", "88%"]
                      ].map(([lead, status, score], index) => (
                        <div key={lead} className="grid grid-cols-[1fr_auto] items-center gap-3 rounded-sm border border-white/10 bg-white/[0.04] p-3">
                          <div>
                            <p className="text-sm font-medium text-white">{lead}</p>
                            <p className="text-xs text-slate-300">{status}</p>
                          </div>
                          <span className="technical text-sm font-semibold text-[#E5E5E5]">{score}</span>
                          <motion.div
                            className="col-span-2 h-1.5 overflow-hidden rounded-sm bg-white/10"
                            initial={{ opacity: 0 }}
                            animate={{ opacity: 1 }}
                            transition={{ delay: 0.35 + index * 0.1 }}
                          >
                            <motion.div
                              className="h-full rounded-sm bg-[#0057FF]"
                              initial={{ width: 0 }}
                              animate={{ width: score }}
                              transition={{ delay: 0.45 + index * 0.12, duration: 0.9 }}
                            />
                          </motion.div>
                        </div>
                      ))}
                    </div>
                    <div className="mt-3 rounded-sm border border-white/10 bg-white/[0.035] p-3">
                      <p className="technical text-[10px] uppercase text-zinc-500">Next action</p>
                      <p className="mt-1 text-sm text-[#E5E5E5]">Agent handoff prepared with budget, urgency, and viewing intent.</p>
                    </div>
                  </div>

                  <LiveConciergeThread />
                </div>

                <div className="mt-auto grid gap-4 xl:grid-cols-[1.05fr_0.95fr]">
                  <div className="rounded-sm border border-white/10 bg-black/[0.22] p-4">
                    <div className="mb-4 flex items-center justify-between gap-3">
                      <div>
                        <p className="text-sm font-semibold text-white">Recovery queue</p>
                        <p className="mt-1 text-xs text-slate-300">High-value opportunities requiring action</p>
                      </div>
                      <span className="technical rounded-sm border border-[#0057FF]/25 bg-[#0057FF]/10 px-2 py-1 text-[10px] uppercase text-[#E5E5E5]">
                        Live
                      </span>
                    </div>
                    <div className="grid gap-2">
                      {[
                        ["Palm Jumeirah investor", "Viewing slot offered", "$3.1M"],
                        ["Mayfair vendor lead", "Report ready", "$8.6M"],
                        ["Relocation buyer", "Agent handoff", "$2.4M"]
                      ].map(([lead, status, value]) => (
                        <div key={lead} className="grid grid-cols-[1fr_auto] gap-3 rounded-sm border border-white/10 bg-white/[0.035] px-3 py-2">
                          <div>
                            <p className="text-sm font-medium text-white">{lead}</p>
                            <p className="text-xs text-slate-300">{status}</p>
                          </div>
                          <p className="metric-number text-sm text-[#E5E5E5]">{value}</p>
                        </div>
                      ))}
                    </div>
                  </div>

                  <div className="rounded-sm border border-white/10 bg-white/[0.035] p-4">
                    <p className="text-sm font-semibold text-white">Operating health</p>
                    <div className="mt-4 grid gap-3">
                      {[
                        ["Late replies prevented", "97%"],
                        ["Clean CRM handoffs", "94%"],
                        ["Vendor update readiness", "9m"]
                      ].map(([label, value]) => (
                        <div key={label} className="flex items-center justify-between gap-3 border-b border-white/10 pb-3 last:border-b-0 last:pb-0">
                          <p className="text-xs text-slate-300">{label}</p>
                          <p className="metric-number text-sm text-white">{value}</p>
                        </div>
                      ))}
                    </div>
                    <p className="mt-4 rounded-sm border border-[#0057FF]/25 bg-[#0057FF]/10 px-3 py-2 text-xs leading-5 text-[#E5E5E5]">
                      Revenue leakage stays visible from first enquiry to booked viewing.
                    </p>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </motion.div>
      </div>
    </section>
  );
}
