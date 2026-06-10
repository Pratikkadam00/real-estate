"use client";

import { MessageCircle } from "lucide-react";
import { motion } from "framer-motion";
import { useEffect, useState } from "react";

import { site } from "@/lib/data";
import { cn } from "@/lib/utils";

export function FloatingContactButton() {
  const [visible, setVisible] = useState(false);

  useEffect(() => {
    const onScroll = () => setVisible(window.scrollY > 420);
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  return (
    <motion.div
      className={cn("fixed right-3 top-[52%] z-40", !visible && "pointer-events-none")}
      initial={{ opacity: 0, x: 16 }}
      animate={visible ? { opacity: 1, x: 0 } : { opacity: 0, x: 16 }}
      transition={{ duration: 0.35 }}
      aria-hidden={!visible}
    >
      <a
        href={site.whatsapp}
        target="_blank"
        rel="noreferrer"
        aria-label="Contact Veloriq on WhatsApp"
        className="flex size-12 items-center justify-center rounded-sm border border-white/10 bg-[#0A0A0A]/85 text-[#E5E5E5] shadow-[0_0_36px_rgba(0,87,255,0.16)] backdrop-blur-xl transition hover:-translate-y-1 hover:border-[#0057FF]/40"
      >
        <MessageCircle className="size-5" />
      </a>
    </motion.div>
  );
}
