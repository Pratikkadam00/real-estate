"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import { useEffect, useState } from "react";
import { motion } from "framer-motion";
import { ArrowRight, Menu, Sparkles, X } from "lucide-react";

import { Button } from "@/components/ui/button";
import { navItems, site } from "@/lib/data";
import { cn } from "@/lib/utils";

export function SiteNav() {
  const pathname = usePathname();
  const [menu, setMenu] = useState({ open: false, pathname });
  const [scrolled, setScrolled] = useState(false);
  const open = menu.pathname === pathname && menu.open;

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 12);
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  const toggleMenu = () => {
    setMenu((current) => ({
      pathname,
      open: current.pathname === pathname ? !current.open : true
    }));
  };

  const closeMenu = () => {
    setMenu({ pathname, open: false });
  };

  return (
    <header
      className={cn(
        "fixed inset-x-0 top-0 z-50 border-b transition-all duration-500",
        scrolled || open
          ? "border-white/10 bg-background/[0.78] shadow-[0_18px_50px_rgba(0,0,0,0.35)] backdrop-blur-xl"
          : "border-transparent bg-transparent"
      )}
    >
      <nav className="mx-auto flex h-16 max-w-7xl items-center justify-between px-4 sm:px-6 lg:px-8">
        <Link href="/" className="group flex items-center gap-3" aria-label={`${site.name} home`}>
          <span className="flex size-9 items-center justify-center rounded-md border border-white/10 bg-secondary shadow-[0_0_28px_rgba(0,87,255,0.18)]">
            <Sparkles className="size-4 text-[#E5E5E5]" />
          </span>
          <span className="flex flex-col leading-none">
            <span className="text-sm font-semibold text-foreground">{site.name}</span>
            <span className="mt-1 hidden text-[11px] text-muted-foreground sm:block">{site.tagline}</span>
          </span>
        </Link>

        <div className="hidden items-center gap-1 lg:flex">
          {navItems.map((item) => (
            <Link
              key={item.href}
              href={item.href}
              className={cn(
                "relative rounded-md px-3 py-2 text-sm text-muted-foreground transition hover:bg-secondary hover:text-foreground",
                pathname === item.href && "bg-secondary text-foreground"
              )}
            >
              {item.label}
              {pathname === item.href ? (
                <motion.span
                  layoutId="nav-active-underline"
                  className="absolute inset-x-3 -bottom-px h-px bg-[linear-gradient(90deg,transparent,#0057FF,transparent)]"
                  transition={{ type: "spring", stiffness: 380, damping: 32 }}
                />
              ) : null}
            </Link>
          ))}
        </div>

        <div className="hidden items-center gap-2 lg:flex">
          <Button asChild variant="premium">
            <Link href="/demo-booking">
              Inquire for Partnership <ArrowRight />
            </Link>
          </Button>
        </div>

        <div className="flex items-center gap-2 lg:hidden">
          <Button
            aria-label="Toggle navigation menu"
            size="icon"
            variant="secondary"
            onClick={toggleMenu}
          >
            {open ? <X /> : <Menu />}
          </Button>
        </div>
      </nav>

      <div
        className={cn(
          "grid border-t border-border bg-background/[0.96] transition-all duration-300 lg:hidden",
          open ? "grid-rows-[1fr]" : "grid-rows-[0fr]"
        )}
      >
        <div className="overflow-hidden">
          <div className="mx-auto flex max-w-7xl flex-col gap-1 px-4 py-4 sm:px-6">
            {navItems.map((item) => (
              <Link
                key={item.href}
                href={item.href}
                className={cn(
                  "rounded-md px-3 py-3 text-sm text-muted-foreground transition hover:bg-secondary hover:text-foreground",
                  pathname === item.href && "bg-secondary text-foreground"
                )}
                onClick={closeMenu}
              >
                {item.label}
              </Link>
            ))}
            <Button asChild className="mt-3" variant="premium">
              <Link href="/demo-booking" onClick={closeMenu}>
                Inquire for Partnership <ArrowRight />
              </Link>
            </Button>
          </div>
        </div>
      </div>
    </header>
  );
}
