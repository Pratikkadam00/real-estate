"use client";

import { useEffect, useState } from "react";
import { MessageSquareText, Send, X } from "lucide-react";
import { motion } from "framer-motion";

import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { cn } from "@/lib/utils";

const suggestions = ["Qualify a Dubai buyer", "Recover portal leads", "Prepare vendor updates"];
const replies = [
  "Veloriq would start by mapping inquiry source, budget, geography, urgency, and agent routing rules. That gives your team qualified context before the first human touch.",
  "For cold-lead recovery, we usually install a WhatsApp follow-up rhythm with timing logic, buyer intent checks, and escalation triggers when a prospect shows renewed urgency.",
  "Vendor reporting can be prepared from CRM events, viewing notes, inquiry volume, and buyer objections, then packaged into a polished weekly principal-ready update."
];

type Message = {
  role: "assistant" | "user";
  text: string;
};

export function ChatbotWidget() {
  const [open, setOpen] = useState(false);
  const [visible, setVisible] = useState(false);
  const [input, setInput] = useState("");
  const [messages, setMessages] = useState<Message[]>([
    {
      role: "assistant",
      text: "Ask about lead qualification, WhatsApp recovery, CRM routing, or multilingual client response."
    }
  ]);

  useEffect(() => {
    const onScroll = () => setVisible(window.scrollY > 420);
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  return (
    <motion.div
      className={cn("fixed right-3 top-[44%] z-40", !visible && "pointer-events-none")}
      initial={{ opacity: 0, x: 16 }}
      animate={visible ? { opacity: 1, x: 0 } : { opacity: 0, x: 16 }}
      transition={{ duration: 0.35 }}
      aria-hidden={!visible}
    >
      <Button
        className="shadow-[0_0_36px_rgba(0,87,255,0.18)]"
        aria-label="Open concierge preview"
        size="icon"
        variant="secondary"
        onClick={() => setOpen((value) => !value)}
      >
        {open ? <X /> : <MessageSquareText />}
      </Button>

      <motion.div
        className={cn(
          "absolute right-14 top-0 w-[min(340px,calc(100vw-5rem))] overflow-hidden rounded-sm border border-white/10 bg-background/95 shadow-2xl backdrop-blur-xl",
          !open && "pointer-events-none"
        )}
        initial={false}
        animate={open ? { opacity: 1, y: 0, scale: 1 } : { opacity: 0, y: 12, scale: 0.98 }}
        transition={{ duration: 0.25 }}
        aria-hidden={!open}
      >
        <div className="border-b border-white/10 p-4">
          <p className="text-sm font-semibold">Veloriq concierge preview</p>
          <p className="mt-1 text-xs text-muted-foreground">
            Local demo flow. No data leaves this browser.
          </p>
        </div>
        <div className="space-y-3 p-4">
          <div className="max-h-64 space-y-2 overflow-y-auto pr-1">
            {messages.map((message, index) => (
              <div
                key={`${message.role}-${index}`}
                className={cn(
                  "rounded-sm border px-3 py-2 text-sm leading-6",
                  message.role === "user"
                    ? "ml-8 border-[#0057FF]/25 bg-[#0057FF]/10 text-[#E5E5E5]"
                    : "mr-8 border-white/10 bg-white/[0.035] text-muted-foreground"
                )}
              >
                {message.text}
              </div>
            ))}
          </div>
          <div className="flex flex-wrap gap-2">
            {suggestions.map((item) => (
              <button
                type="button"
                key={item}
                className="rounded-sm border border-white/10 px-2.5 py-1 text-xs text-muted-foreground transition hover:border-white/20 hover:text-[#E5E5E5]"
                onClick={() => setInput(item)}
              >
                {item}
              </button>
            ))}
          </div>
          <form
            className="flex gap-2"
            onSubmit={(event) => {
              event.preventDefault();
              const text = input.trim();
              if (!text) return;
              const answer = replies[messages.length % replies.length];
              setMessages((current) => [
                ...current,
                { role: "user", text },
                { role: "assistant", text: answer }
              ]);
              setInput("");
            }}
          >
            <Input
              aria-label="Concierge message"
              placeholder="Ask Veloriq..."
              value={input}
              onChange={(event) => setInput(event.target.value)}
            />
            <Button size="icon" aria-label="Send concierge message">
              <Send />
            </Button>
          </form>
        </div>
      </motion.div>
    </motion.div>
  );
}
