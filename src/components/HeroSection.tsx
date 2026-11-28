"use client";

import { useState } from "react";
import { motion, useMotionValue, useSpring, useTransform } from "framer-motion";
import {
  ArrowRight,
  Play,
  Sparkles,
  Lightbulb,
  CalendarCheck2,
  AudioLines,
  Plus,
  X,
} from "lucide-react";

export function HeroSection() {
  const [showreelOpen, setShowreelOpen] = useState(false);

  // Subtle pointer parallax for the orbiting glass cards
  const mouseX = useMotionValue(0);
  const mouseY = useMotionValue(0);
  const smoothX = useSpring(mouseX, { stiffness: 90, damping: 20 });
  const smoothY = useSpring(mouseY, { stiffness: 90, damping: 20 });

  const layerFrontX = useTransform(smoothX, [-1, 1], [-14, 14]);
  const layerFrontY = useTransform(smoothY, [-1, 1], [-10, 10]);
  const layerBackX = useTransform(smoothX, [-1, 1], [10, -10]);
  const layerBackY = useTransform(smoothY, [-1, 1], [8, -8]);

  const handleMouseMove = (e: React.MouseEvent<HTMLElement>) => {
    const rect = e.currentTarget.getBoundingClientRect();
    const nx = ((e.clientX - rect.left) / rect.width) * 2 - 1;
    const ny = ((e.clientY - rect.top) / rect.height) * 2 - 1;
    mouseX.set(nx);
    mouseY.set(ny);
  };

  return (
    <section
      onMouseMove={handleMouseMove}
      className="relative pt-28 pb-16 sm:pt-36 sm:pb-24 overflow-hidden hero-aura"
    >
      <div className="mx-auto max-w-6xl px-5 sm:px-8 relative">
        {/* Rotating Circular Stamp (Top Right) */}
        <div
          aria-hidden="true"
          className="hidden md:flex items-center justify-center absolute right-8 top-10 w-24 h-24 select-none pointer-events-none"
        >
          <svg
            viewBox="0 0 100 100"
            className="w-full h-full animate-slow-spin text-[#111111]/70"
          >
            <defs>
              <path
                id="heroStampCircle"
                d="M 50, 50 m -36, 0 a 36,36 0 1,1 72,0 a 36,36 0 1,1 -72,0"
              />
            </defs>
            <text className="text-[7.4px] uppercase tracking-[0.23em] fill-current font-semibold">
              <textPath href="#heroStampCircle" startOffset="0%">
                • MORE FOCUSED CRAFT • EVERYDAY
              </textPath>
            </text>
          </svg>
          <span className="absolute text-[#111111] text-base leading-none">
            ✦
          </span>
        </div>

        {/* Centered Editorial Headline */}
        <motion.div
          initial={{ opacity: 0, y: 18 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.7, ease: [0.22, 1, 0.36, 1] }}
          className="text-center max-w-2xl mx-auto relative z-20"
        >
          <h1 className="font-serif text-[52px] sm:text-[72px] md:text-[82px] leading-[0.95] tracking-[-0.025em] text-[#111111]">
            A clearer craft
            <br />
            <span className="italic font-normal">for a brighter web.</span>
          </h1>

          <p className="mt-5 text-[15px] sm:text-[16px] leading-[1.6] text-[#666663] max-w-md mx-auto">
            Yahya Ennayri — Data Analyst &amp; Full-Stack Developer crafting
            data-driven web apps, BI dashboards, and AI pipelines.
          </p>

          {/* Primary & Secondary Pill CTAs */}
          <div className="mt-7 flex flex-wrap items-center justify-center gap-3">
            <a
              href="#projects"
              className="inline-flex items-center gap-2 rounded-full bg-[#111111] text-white px-5 py-2.5 text-[13.5px] font-medium hover:bg-[#262626] transition-all shadow-[0_10px_24px_-8px_rgba(0,0,0,0.45)] hover:-translate-y-0.5"
            >
              <span>Explore my work</span>
              <ArrowRight className="w-3.5 h-3.5" />
            </a>

            <button
              type="button"
              onClick={() => setShowreelOpen(true)}
              className="inline-flex items-center gap-2 rounded-full bg-white text-[#111111] border border-black/[0.08] px-5 py-2.5 text-[13.5px] font-medium hover:bg-black/[0.02] transition-all shadow-[0_4px_14px_-4px_rgba(0,0,0,0.06)] hover:-translate-y-0.5 cursor-pointer"
            >
              <span className="inline-flex items-center justify-center w-4 h-4 rounded-full bg-[#111111] text-white">
                <Play className="w-2 h-2 fill-current ml-0.5" />
              </span>
              <span>Watch showreel</span>
            </button>
          </div>
        </motion.div>

        {/* Delicate Curved SVG Connecting Arcs */}
        <svg
          aria-hidden="true"
          viewBox="0 0 1100 460"
          fill="none"
          className="hidden lg:block absolute inset-x-0 top-40 w-full h-[460px] pointer-events-none z-0"
        >
          <path
            d="M 110 85 C 120 265, 290 320, 420 285"
            stroke="rgba(17,17,17,0.10)"
            strokeWidth="1"
          />
          <path
            d="M 980 155 C 960 315, 790 345, 675 290"
            stroke="rgba(17,17,17,0.10)"
            strokeWidth="1"
          />
        </svg>

        {/* Left Satellite Card */}
        <motion.div
          initial={{ opacity: 0, x: -24, rotate: -7 }}
          animate={{ opacity: 1, x: 0, rotate: -6 }}
          transition={{ duration: 0.8, delay: 0.15 }}
          style={{ x: layerBackX, y: layerBackY }}
          className="hidden lg:block absolute left-4 xl:left-10 top-52 z-10 w-44 rounded-[22px] glass-card p-4"
        >
          <div className="w-8 h-8 rounded-full bg-black/[0.05] flex items-center justify-center mb-3">
            <AudioLines className="w-4 h-4 text-[#111111]" />
          </div>
          <p className="text-[13px] font-semibold leading-snug text-[#111111]">
            Turn thoughts
            <br />
            into products.
          </p>
          <p className="mt-1.5 text-[11px] leading-relaxed text-[#666663]">
            Design, engineer and ship more.
          </p>
        </motion.div>

        {/* Right Satellite Card */}
        <motion.div
          initial={{ opacity: 0, x: 24, rotate: 7 }}
          animate={{ opacity: 1, x: 0, rotate: 6 }}
          transition={{ duration: 0.8, delay: 0.2 }}
          style={{ x: layerBackX, y: layerBackY }}
          className="hidden lg:block absolute right-4 xl:right-10 top-64 z-10 w-44 rounded-[22px] glass-card p-4"
        >
          <div className="flex items-center -space-x-2 mb-3">
            <span className="w-6 h-6 rounded-full bg-[#111111] text-white text-[9px] font-semibold flex items-center justify-center ring-2 ring-white">
              TS
            </span>
            <span className="w-6 h-6 rounded-full bg-[#3f3f46] text-white text-[9px] font-semibold flex items-center justify-center ring-2 ring-white">
              3D
            </span>
            <span className="w-6 h-6 rounded-full bg-[#71717a] text-white text-[9px] font-semibold flex items-center justify-center ring-2 ring-white">
              UI
            </span>
            <span className="w-6 h-6 rounded-full bg-black/[0.06] text-[#111111] text-[11px] font-semibold flex items-center justify-center ring-2 ring-white">
              <Plus className="w-3 h-3" />
            </span>
          </div>
          <p className="text-[13px] font-semibold leading-snug text-[#111111]">
            Ideas, anytime,
            <br />
            anywhere.
          </p>
          <p className="mt-1.5 text-[11px] leading-relaxed text-[#666663]">
            Fluid across all your devices.
          </p>
        </motion.div>

        {/* Centerpiece: Monochrome Portrait + Orbiting 3D-Arc Glass Cards */}
        <div className="relative mt-10 sm:mt-12 mx-auto max-w-3xl h-[370px] sm:h-[430px] flex items-end justify-center perspective-stage">
          {/* Central Monochrome Portrait */}
          <motion.div
            initial={{ opacity: 0, scale: 0.96 }}
            animate={{ opacity: 1, scale: 1 }}
            transition={{ duration: 0.9, ease: [0.22, 1, 0.36, 1] }}
            className="relative z-10 w-[260px] sm:w-[330px] h-[340px] sm:h-[420px] flex items-end justify-center pointer-events-none select-none"
          >
            <img
              src="/images/hero-portrait.jpg"
              alt="Ennayri Yahya monochrome editorial portrait"
              className="w-full h-full object-cover object-top mix-blend-multiply grayscale contrast-110"
              style={{
                maskImage:
                  "linear-gradient(to bottom, rgba(0,0,0,1) 72%, rgba(0,0,0,0) 100%)",
                WebkitMaskImage:
                  "linear-gradient(to bottom, rgba(0,0,0,1) 72%, rgba(0,0,0,0) 100%)",
              }}
            />
          </motion.div>

          {/* Orbit Card 1: Far-left Mountain Visual Card */}
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.7, delay: 0.2 }}
            style={{ x: layerBackX, y: layerBackY }}
            className="hidden sm:block absolute left-8 md:left-16 bottom-20 z-10 w-32 h-24 rounded-2xl overflow-hidden glass-card p-1 -rotate-6 shadow-lg"
          >
            <img
              src="/images/card-mountain.jpg"
              alt="Minimalist monochrome landscape"
              className="w-full h-full object-cover rounded-xl grayscale contrast-125"
            />
          </motion.div>

          {/* Orbit Card 2: Upper-Left "Data & BI" Card */}
          <motion.div
            initial={{ opacity: 0, y: 24 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.7, delay: 0.25 }}
            style={{ x: layerFrontX, y: layerFrontY }}
            whileHover={{ scale: 1.04, y: -4 }}
            className="absolute left-2 sm:left-24 md:left-32 top-16 sm:top-20 z-20 w-40 sm:w-44 rounded-2xl glass-card p-3.5 -rotate-3 cursor-default"
          >
            <div className="flex items-center gap-2.5">
              <span className="w-7 h-7 rounded-xl bg-[#DDFB52] text-[#111111] flex items-center justify-center shadow-sm">
                <Sparkles className="w-3.5 h-3.5" />
              </span>
              <span className="text-[13px] font-semibold text-[#111111]">
                Data &amp; BI
              </span>
            </div>
            <p className="mt-2 text-[11px] text-[#666663]">
              Python, Power BI &amp; SQL.
            </p>
          </motion.div>

          {/* Orbit Card 3: Lower-Left "Full-Stack" Card */}
          <motion.div
            initial={{ opacity: 0, y: 24 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.7, delay: 0.32 }}
            style={{ x: layerFrontX, y: layerFrontY }}
            whileHover={{ scale: 1.04, y: -4 }}
            className="absolute left-4 sm:left-32 md:left-40 bottom-8 sm:bottom-12 z-30 w-40 sm:w-44 rounded-2xl glass-card p-3.5 -rotate-2 cursor-default"
          >
            <div className="flex items-center gap-2.5">
              <span className="w-7 h-7 rounded-xl bg-[#C5B4FF] text-[#111111] flex items-center justify-center shadow-sm">
                <Lightbulb className="w-3.5 h-3.5" />
              </span>
              <span className="text-[13px] font-semibold text-[#111111]">
                Full-Stack
              </span>
            </div>
            <p className="mt-2 text-[11px] text-[#666663]">
              React, Node.js &amp; Django.
            </p>
          </motion.div>

          {/* Orbit Card 4: Upper-Right "GenAI" Card */}
          <motion.div
            initial={{ opacity: 0, y: 24 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.7, delay: 0.28 }}
            style={{ x: layerFrontX, y: layerFrontY }}
            whileHover={{ scale: 1.04, y: -4 }}
            className="absolute right-2 sm:right-24 md:right-32 top-24 sm:top-28 z-20 w-40 sm:w-44 rounded-2xl glass-card p-3.5 rotate-3 cursor-default"
          >
            <div className="flex items-center gap-2.5">
              <span className="w-7 h-7 rounded-xl bg-[#FF9B54] text-white flex items-center justify-center shadow-sm">
                <CalendarCheck2 className="w-3.5 h-3.5" />
              </span>
              <span className="text-[13px] font-semibold text-[#111111]">
                GenAI
              </span>
            </div>
            <p className="mt-2 text-[11px] text-[#666663]">
              Prompting &amp; automation.
            </p>
          </motion.div>

          {/* Orbit Card 5: Lower-Right Dark Glass Card */}
          <motion.div
            initial={{ opacity: 0, y: 24 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.7, delay: 0.36 }}
            style={{ x: layerBackX, y: layerBackY }}
            whileHover={{ scale: 1.04, y: -4 }}
            className="hidden sm:flex flex-col justify-between absolute right-10 md:right-24 bottom-8 z-30 w-36 h-24 rounded-2xl glass-card-dark p-3.5 rotate-6 cursor-default"
          >
            <div className="flex items-center justify-between">
              <span className="w-2 h-2 rounded-full bg-[#DDFB52]" />
              <span className="text-[10px] uppercase tracking-wider text-white/50 font-medium">
                LST • 2026
              </span>
            </div>
            <div>
              <p className="text-[12px] font-medium text-white">Génie Logiciel</p>
              <p className="text-[10px] text-white/55">FST Errachidia</p>
            </div>
          </motion.div>
        </div>

        {/* Bottom Corner Metadata Row (Matches Reference Image) */}
        <div className="mt-6 sm:mt-4 flex flex-col sm:flex-row items-start sm:items-end justify-between gap-6">
          {/* Bottom Left: Trusted By */}
          <div className="flex flex-col gap-2.5">
            <p className="text-[12px] leading-snug text-[#666663] max-w-[190px]">
              Trusted by founders &amp; creative teams worldwide.
            </p>
            <div className="flex items-center -space-x-2">
              {["EY", "AK", "SL", "MR"].map((initials, i) => (
                <span
                  key={initials}
                  className="w-7 h-7 rounded-full border-2 border-[#f7f7f5] text-[10px] font-semibold flex items-center justify-center text-white"
                  style={{
                    backgroundColor: ["#18181b", "#3f3f46", "#52525b", "#71717a"][i],
                  }}
                >
                  {initials}
                </span>
              ))}
              <a
                href="#contact"
                aria-label="Work with me"
                className="w-7 h-7 rounded-full border-2 border-[#f7f7f5] bg-white text-[#111111] flex items-center justify-center shadow-sm hover:scale-105 transition-transform"
              >
                <Plus className="w-3.5 h-3.5" />
              </a>
            </div>
          </div>

          {/* Bottom Right: Editorial Tagline */}
          <div className="flex flex-col items-start sm:items-end gap-2">
            <span className="text-sm text-[#111111]">✦</span>
            <div className="w-16 h-px bg-black/[0.12]" />
            <p className="text-[12px] leading-snug text-[#666663] sm:text-right">
              Less chaos.
              <br />
              More clarity.
            </p>
          </div>
        </div>
      </div>

      {/* Showreel / Quick Intro Modal */}
      {showreelOpen && (
        <div
          role="dialog"
          aria-modal="true"
          className="fixed inset-0 z-50 flex items-center justify-center bg-black/50 backdrop-blur-sm p-4"
          onClick={() => setShowreelOpen(false)}
        >
          <div
            onClick={(e) => e.stopPropagation()}
            className="w-full max-w-lg rounded-3xl bg-[#f7f7f5] border border-black/10 p-6 sm:p-8 shadow-2xl relative"
          >
            <button
              type="button"
              onClick={() => setShowreelOpen(false)}
              aria-label="Close modal"
              className="absolute right-5 top-5 w-8 h-8 rounded-full bg-black/[0.06] flex items-center justify-center hover:bg-black/10 cursor-pointer"
            >
              <X className="w-4 h-4" />
            </button>
            <span className="text-[11px] uppercase tracking-[0.2em] text-[#666663] font-semibold">
              Profile • Errachidia, Maroc
            </span>
            <h2 className="mt-2 font-serif text-3xl sm:text-4xl text-[#111111]">
              Data &amp; Full-Stack Engineer.
            </h2>
            <p className="mt-3 text-sm leading-relaxed text-[#666663]">
              I&apos;m <strong className="text-[#111111]">Yahya Ennayri</strong>, a
              Software Engineering graduate (LST, FST Errachidia) specializing
              in Python data analysis, BI dashboards, React/Node.js/Django web
              apps, and Generative AI automation.
            </p>
            <div className="mt-6 grid grid-cols-3 gap-3 text-center">
              <div className="rounded-2xl bg-white p-3.5 border border-black/[0.06]">
                <p className="font-serif text-2xl text-[#111111]">LST</p>
                <p className="text-[11px] text-[#666663] mt-0.5">Génie Logiciel</p>
              </div>
              <div className="rounded-2xl bg-white p-3.5 border border-black/[0.06]">
                <p className="font-serif text-2xl text-[#111111]">BI + AI</p>
                <p className="text-[11px] text-[#666663] mt-0.5">Python &amp; SQL</p>
              </div>
              <div className="rounded-2xl bg-white p-3.5 border border-black/[0.06]">
                <p className="font-serif text-2xl text-[#111111]">3</p>
                <p className="text-[11px] text-[#666663] mt-0.5">Languages</p>
              </div>
            </div>
            <div className="mt-6 flex justify-end">
              <a
                href="#projects"
                onClick={() => setShowreelOpen(false)}
                className="inline-flex items-center gap-2 rounded-full bg-[#111111] text-white px-5 py-2.5 text-xs font-medium"
              >
                Browse selected work
                <ArrowRight className="w-3.5 h-3.5" />
              </a>
            </div>
          </div>
        </div>
      )}
    </section>
  );
}
