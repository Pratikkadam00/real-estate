"use client";

import { Toaster as Sonner, type ToasterProps } from "sonner";

export function Toaster(props: ToasterProps) {
  return (
    <Sonner
      theme="dark"
      position="top-right"
      offset={{ top: 88, right: 20 }}
      mobileOffset={{ top: 80, right: 16, left: 16 }}
      duration={4200}
      toastOptions={{
        classNames: {
          toast:
            "!rounded-sm !border !border-white/10 !bg-[#0A0A0A]/95 !text-foreground !shadow-[0_0_44px_rgba(0,87,255,0.14)] !backdrop-blur-xl",
          title: "!text-sm !font-semibold !text-white",
          description: "!text-sm !leading-6 !text-zinc-400",
          icon: "!text-[#E5E5E5]",
          success: "!border-[#0057FF]/35",
          error: "!border-red-400/35"
        }
      }}
      {...props}
    />
  );
}
