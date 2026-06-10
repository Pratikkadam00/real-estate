"use client";

import * as React from "react";
import { Slot } from "@radix-ui/react-slot";
import { cva, type VariantProps } from "class-variance-authority";

import { cn } from "@/lib/utils";

const buttonVariants = cva(
  "inline-flex min-h-11 shrink-0 items-center justify-center gap-2 whitespace-nowrap rounded-sm px-5 py-2.5 text-sm font-semibold outline-none transition duration-300 focus-visible:ring-2 focus-visible:ring-ring focus-visible:ring-offset-2 focus-visible:ring-offset-background aria-invalid:border-destructive aria-invalid:ring-destructive/30 disabled:pointer-events-none disabled:opacity-50 [&_svg]:pointer-events-none [&_svg]:size-4 [&_svg]:shrink-0",
  {
    variants: {
      variant: {
        default:
          "btn-shine bg-white text-black shadow-[0_0_40px_rgba(0,87,255,0.18)] hover:bg-[#E5E5E5]",
        destructive:
          "bg-destructive text-destructive-foreground shadow-[0_0_32px_rgba(220,38,38,0.18)] hover:bg-destructive/90 focus-visible:ring-destructive/40",
        outline:
          "border border-white/15 bg-transparent text-foreground hover:border-white/30 hover:bg-white/[0.05] hover:text-white",
        secondary:
          "btn-shine btn-shine-light border border-white/10 bg-white/[0.035] text-[#E5E5E5] backdrop-blur-xl hover:border-white/20 hover:bg-white/[0.07]",
        ghost: "text-foreground hover:bg-secondary/70",
        link: "text-[#E5E5E5] underline-offset-4 hover:underline",
        premium:
          "btn-shine border border-white bg-white text-black shadow-[0_0_54px_rgba(0,87,255,0.22)] hover:bg-[#E5E5E5]"
      },
      size: {
        default: "h-11",
        sm: "h-9 px-3",
        lg: "h-12 px-6 text-base",
        icon: "h-11 w-11 px-0"
      }
    },
    defaultVariants: {
      variant: "default",
      size: "default"
    }
  }
);

export interface ButtonProps
  extends React.ButtonHTMLAttributes<HTMLButtonElement>,
    VariantProps<typeof buttonVariants> {
  asChild?: boolean;
}

const Button = React.forwardRef<HTMLButtonElement, ButtonProps>(
  ({ className, variant, size, asChild = false, onMouseLeave, ...props }, ref) => {
    const Comp = asChild ? Slot : "button";
    const localRef = React.useRef<HTMLElement | null>(null);
    const isMagnetic = variant === "premium" || variant === "default";

    React.useEffect(() => {
      if (!isMagnetic) return;

      const element = localRef.current;
      if (!element) return;

      const onPointerMove = (event: PointerEvent) => {
        const rect = element.getBoundingClientRect();
        const range = 30;
        const insideRange =
          event.clientX >= rect.left - range &&
          event.clientX <= rect.right + range &&
          event.clientY >= rect.top - range &&
          event.clientY <= rect.bottom + range;

        if (!insideRange) {
          element.style.transform = "translate3d(0, 0, 0)";
          return;
        }

        const x = event.clientX - (rect.left + rect.width / 2);
        const y = event.clientY - (rect.top + rect.height / 2);
        element.style.transform = `translate3d(${x * 0.08}px, ${y * 0.12}px, 0)`;
      };

      window.addEventListener("pointermove", onPointerMove, { passive: true });
      return () => window.removeEventListener("pointermove", onPointerMove);
    }, [isMagnetic]);

    return (
      <Comp
        className={cn(buttonVariants({ variant, size, className }))}
        ref={(node) => {
          localRef.current = node as HTMLElement | null;
          if (typeof ref === "function") ref(node);
          else if (ref) ref.current = node;
        }}
        onMouseLeave={(event) => {
          if (isMagnetic) event.currentTarget.style.transform = "translate3d(0, 0, 0)";
          onMouseLeave?.(event);
        }}
        {...props}
      />
    );
  }
);
Button.displayName = "Button";

export { Button, buttonVariants };
