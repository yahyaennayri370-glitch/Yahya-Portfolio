"use client";

import { useState, useEffect } from "react";
import { ArrowUpRight, Menu, X } from "lucide-react";
import { motion, AnimatePresence } from "framer-motion";
import { NAV_LINKS } from "@/data/portfolio";

export function Navbar() {
  const [activeId, setActiveId] = useState<string>("projects");
  const [scrolled, setScrolled] = useState(false);
  const [mobileOpen, setMobileOpen] = useState(false);

  useEffect(() => {
    const onScroll = () => {
      setScrolled(window.scrollY > 24);
    };
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  return (
    <header
      className={`fixed top-0 inset-x-0 z-50 transition-all duration-300 ${
        scrolled
          ? "bg-[#f7f7f5]/80 backdrop-blur-xl border-b border-black/[0.05] py-3"
          : "bg-transparent py-5"
      }`}
    >
      <div className="mx-auto max-w-6xl px-5 sm:px-8 flex items-center justify-between">
        {/* Brand Wordmark */}
        <a
          href="#"
          className="text-[17px] font-semibold tracking-[-0.03em] text-[#111111] flex items-start gap-0.5"
        >
          <span>Yahya</span>
          <span className="text-[11px] leading-none mt-0.5 font-medium">°</span>
        </a>

        {/* Center Segmented Nav */}
        <nav
          aria-label="Primary"
          className="hidden md:flex items-center gap-1 rounded-full bg-black/[0.035] p-1 border border-black/[0.04]"
        >
          {NAV_LINKS.map((item) => {
            const isActive = activeId === item.id;
            return (
              <a
                key={item.id}
                href={item.href}
                onClick={() => setActiveId(item.id)}
                className={`relative px-4 py-1.5 text-[13px] font-medium rounded-full transition-colors duration-200 ${
                  isActive
                    ? "text-[#111111]"
                    : "text-[#666663] hover:text-[#111111]"
                }`}
              >
                {isActive && (
                  <motion.span
                    layoutId="nav-pill"
                    transition={{ type: "spring", stiffness: 380, damping: 32 }}
                    className="absolute inset-0 rounded-full bg-white shadow-[0_1px_4px_rgba(0,0,0,0.06)] -z-10"
                  />
                )}
                {item.label}
              </a>
            );
          })}
        </nav>

        {/* Right CTA + Mobile Toggle */}
        <div className="flex items-center gap-2.5">
          <a
            href="#contact"
            className="inline-flex items-center gap-2 rounded-full bg-[#111111] text-white px-4 py-2 text-[13px] font-medium tracking-[-0.01em] hover:bg-[#262626] transition-all shadow-[0_6px_18px_-6px_rgba(0,0,0,0.4)] hover:-translate-y-0.5"
          >
            <span>Let&apos;s talk</span>
            <ArrowUpRight className="w-3.5 h-3.5" />
          </a>

          <button
            type="button"
            onClick={() => setMobileOpen((prev) => !prev)}
            aria-label="Toggle navigation menu"
            className="md:hidden inline-flex items-center justify-center w-9 h-9 rounded-full bg-white border border-black/[0.08] text-[#111111]"
          >
            {mobileOpen ? <X className="w-4 h-4" /> : <Menu className="w-4 h-4" />}
          </button>
        </div>
      </div>

      {/* Mobile Dropdown */}
      <AnimatePresence>
        {mobileOpen && (
          <motion.div
            initial={{ opacity: 0, y: -8 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -8 }}
            className="md:hidden mx-5 mt-3 rounded-2xl glass-card p-3 flex flex-col gap-1"
          >
            {NAV_LINKS.map((item) => (
              <a
                key={item.id}
                href={item.href}
                onClick={() => {
                  setActiveId(item.id);
                  setMobileOpen(false);
                }}
                className="px-3.5 py-2.5 rounded-xl text-sm font-medium text-[#111111] hover:bg-black/[0.04]"
              >
                {item.label}
              </a>
            ))}
          </motion.div>
        )}
      </AnimatePresence>
    </header>
  );
}
