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

const MARQUEE_ITEMS = [
  "Python",
  "Pandas",
  "NumPy",
  "Matplotlib",
  "Seaborn",
  "SQL",
  "MySQL",
  "MongoDB",
  "Node.js",
  "Django",
  "PHP",
  "REST API",
  "Firebase",
  "React.js",
  "Flutter",
  "JavaScript",
  "Power BI",
  "Tableau",
  "Excel",
  "Docker",
  "GitHub Actions",
  "Prompt Engineering",
];

export function PortfolioHero() {
  const [profileOpen, setProfileOpen] = useState(false);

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
    mouseX.set(((e.clientX - rect.left) / rect.width) * 2 - 1);
    mouseY.set(((e.clientY - rect.top) / rect.height) * 2 - 1);
  };

  return (
    <>
      <section
        onMouseMove={handleMouseMove}
        className="relative pt-10 pb-12 sm:pt-14 sm:pb-16 overflow-hidden"
      >
        <div className="mx-auto max-w-6xl px-5 sm:px-8 relative">
          {/* Rotating Circular Stamp (Top Right) */}
          <div
            aria-hidden="true"
            className="hidden md:flex items-center justify-center absolute right-8 top-4 w-24 h-24 select-none pointer-events-none"
          >
            <svg
              viewBox="0 0 100 100"
              className="w-full h-full animate-[spin_22s_linear_infinite] text-[#0B0B0D]/70"
            >
              <defs>
                <path
                  id="heroStampCircle"
                  d="M 50, 50 m -36, 0 a 36,36 0 1,1 72,0 a 36,36 0 1,1 -72,0"
                />
              </defs>
              <text className="text-[7px] uppercase tracking-[0.22em] fill-current font-semibold">
                <textPath href="#heroStampCircle" startOffset="0%">
                  • DATA ANALYST • FULL-STACK •
                </textPath>
              </text>
            </svg>
            <span className="absolute text-[#0B0B0D] text-base leading-none">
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
            <h1 className="font-[family-name:var(--serif)] text-[48px] sm:text-[68px] md:text-[78px] leading-[0.95] tracking-[-0.025em] text-[#0B0B0D]">
              Je lis vos données.
              <br />
              <span className="italic font-normal">
                Je construis vos outils.
              </span>
            </h1>

            <p className="mt-5 text-[15px] sm:text-[16px] leading-[1.6] text-[#5C5C66] max-w-md mx-auto">
              Yahya Ennayri — Analyste de Données &amp; Développeur Full-Stack.
              Python, SQL, React, Django, Power BI et IA générative.
            </p>

            {/* Primary & Secondary Pill CTAs */}
            <div className="mt-7 flex flex-wrap items-center justify-center gap-3">
              <a
                href="#projets"
                className="inline-flex items-center gap-2 rounded-full bg-[#0B0B0D] text-white px-5 py-2.5 text-[13.5px] font-medium hover:bg-[#2C44E0] transition-all shadow-[0_10px_24px_-8px_rgba(0,0,0,0.45)] hover:-translate-y-0.5"
              >
                <span>Voir mes projets</span>
                <ArrowRight className="w-3.5 h-3.5" />
              </a>

              <button
                type="button"
                onClick={() => setProfileOpen(true)}
                className="inline-flex items-center gap-2 rounded-full bg-white text-[#0B0B0D] border border-black/[0.08] px-5 py-2.5 text-[13.5px] font-medium hover:bg-black/[0.02] transition-all shadow-[0_4px_14px_-4px_rgba(0,0,0,0.06)] hover:-translate-y-0.5 cursor-pointer"
              >
                <span className="inline-flex items-center justify-center w-4 h-4 rounded-full bg-[#0B0B0D] text-white">
                  <Play className="w-2 h-2 fill-current ml-0.5" />
                </span>
                <span>Profil express</span>
              </button>
            </div>
          </motion.div>

          {/* Delicate Curved SVG Connecting Arcs */}
          <svg
            aria-hidden="true"
            viewBox="0 0 1100 460"
            fill="none"
            className="hidden lg:block absolute inset-x-0 top-24 w-full h-[460px] pointer-events-none z-0"
          >
            <path
              d="M 110 85 C 120 265, 290 320, 420 285"
              stroke="rgba(11,11,13,0.10)"
              strokeWidth="1"
            />
            <path
              d="M 980 155 C 960 315, 790 345, 675 290"
              stroke="rgba(11,11,13,0.10)"
              strokeWidth="1"
            />
          </svg>

          {/* Left Satellite Card */}
          <motion.div
            initial={{ opacity: 0, x: -24, rotate: -7 }}
            animate={{ opacity: 1, x: 0, rotate: -6 }}
            transition={{ duration: 0.8, delay: 0.15 }}
            style={{ x: layerBackX, y: layerBackY }}
            className="hidden lg:block absolute left-4 xl:left-10 top-36 z-10 w-44 rounded-[22px] bg-white/75 backdrop-blur-md border border-white/80 shadow-[0_18px_40px_-16px_rgba(11,11,13,0.12)] p-4"
          >
            <div className="w-8 h-8 rounded-full bg-black/[0.05] flex items-center justify-center mb-3">
              <AudioLines className="w-4 h-4 text-[#0B0B0D]" />
            </div>
            <p className="text-[13px] font-semibold leading-snug text-[#0B0B0D]">
              Des données brutes
              <br />
              aux décisions.
            </p>
            <p className="mt-1.5 text-[11px] leading-relaxed text-[#5C5C66]">
              Collecte, ETL &amp; pilotage BI.
            </p>
          </motion.div>

          {/* Right Satellite Card */}
          <motion.div
            initial={{ opacity: 0, x: 24, rotate: 7 }}
            animate={{ opacity: 1, x: 0, rotate: 6 }}
            transition={{ duration: 0.8, delay: 0.2 }}
            style={{ x: layerBackX, y: layerBackY }}
            className="hidden lg:block absolute right-4 xl:right-10 top-48 z-10 w-44 rounded-[22px] bg-white/75 backdrop-blur-md border border-white/80 shadow-[0_18px_40px_-16px_rgba(11,11,13,0.12)] p-4"
          >
            <div className="flex items-center -space-x-2 mb-3">
              <span className="w-6 h-6 rounded-full bg-[#0B0B0D] text-white text-[9px] font-semibold flex items-center justify-center ring-2 ring-white">
                PY
              </span>
              <span className="w-6 h-6 rounded-full bg-[#2C44E0] text-white text-[9px] font-semibold flex items-center justify-center ring-2 ring-white">
                SQL
              </span>
              <span className="w-6 h-6 rounded-full bg-[#5C5C66] text-white text-[9px] font-semibold flex items-center justify-center ring-2 ring-white">
                JS
              </span>
              <span className="w-6 h-6 rounded-full bg-black/[0.06] text-[#0B0B0D] text-[11px] font-semibold flex items-center justify-center ring-2 ring-white">
                <Plus className="w-3 h-3" />
              </span>
            </div>
            <p className="text-[13px] font-semibold leading-snug text-[#0B0B0D]">
              Full-stack &amp; IA,
              <br />
              de bout en bout.
            </p>
            <p className="mt-1.5 text-[11px] leading-relaxed text-[#5C5C66]">
              React, Node.js, Django &amp; API.
            </p>
          </motion.div>

          {/* Centerpiece: Monochrome Portrait + Orbiting Glass Cards */}
          <div className="relative mt-8 sm:mt-10 mx-auto max-w-3xl h-[370px] sm:h-[430px] flex items-end justify-center">
            {/* Central Monochrome Portrait */}
            <motion.div
              initial={{ opacity: 0, scale: 0.96 }}
              animate={{ opacity: 1, scale: 1 }}
              transition={{ duration: 0.9, ease: [0.22, 1, 0.36, 1] }}
              className="relative z-10 w-[260px] sm:w-[330px] h-[340px] sm:h-[420px] flex items-end justify-center pointer-events-none select-none"
            >
              <img
                src="/images/hero-portrait.jpg"
                alt="Portrait en noir et blanc de Yahya Ennayri"
                className="w-full h-full object-cover object-top mix-blend-multiply grayscale contrast-110"
                style={{
                  maskImage:
                    "linear-gradient(to bottom, rgba(0,0,0,1) 72%, rgba(0,0,0,0) 100%)",
                  WebkitMaskImage:
                    "linear-gradient(to bottom, rgba(0,0,0,1) 72%, rgba(0,0,0,0) 100%)",
                }}
              />
            </motion.div>

            {/* Orbit Photo 1: Far-left Sahara Dunes */}
            <motion.div
              initial={{ opacity: 0, scale: 0.92 }}
              animate={{
                opacity: 1,
                scale: 1,
                y: [0, -10, 0],
                rotate: [-7, -4, -7],
              }}
              transition={{
                opacity: { duration: 0.6, delay: 0.15 },
                scale: { duration: 0.6, delay: 0.15 },
                y: { duration: 5.5, repeat: Infinity, ease: "easeInOut" },
                rotate: { duration: 7, repeat: Infinity, ease: "easeInOut" },
              }}
              style={{ x: layerBackX }}
              className="hidden sm:block absolute left-2 md:left-6 bottom-24 z-10 w-36 h-24 rounded-2xl overflow-hidden bg-white/85 backdrop-blur-md border border-white/90 p-1 shadow-lg"
            >
              <img
                src="/images/gallery-1.jpg"
                alt="Dunes du Sahara — photographie par Yahya Ennayri"
                className="w-full h-full object-cover rounded-xl"
              />
            </motion.div>

            {/* Orbit Photo 2: Upper-left Camel Caravan */}
            <motion.div
              initial={{ opacity: 0, scale: 0.92 }}
              animate={{
                opacity: 1,
                scale: 1,
                y: [0, 10, 0],
                rotate: [4, 7, 4],
              }}
              transition={{
                opacity: { duration: 0.6, delay: 0.25 },
                scale: { duration: 0.6, delay: 0.25 },
                y: { duration: 6.2, repeat: Infinity, ease: "easeInOut", delay: 0.6 },
                rotate: { duration: 8, repeat: Infinity, ease: "easeInOut" },
              }}
              style={{ x: layerFrontX }}
              className="hidden md:block absolute left-6 top-2 z-10 w-32 h-22 rounded-2xl overflow-hidden bg-white/85 backdrop-blur-md border border-white/90 p-1 shadow-lg"
            >
              <img
                src="/images/gallery-2.jpg"
                alt="Caravane dans le désert — photographie par Yahya Ennayri"
                className="w-full h-full object-cover rounded-xl"
              />
            </motion.div>

            {/* Orbit Photo 3: Upper-right White Camel Portrait */}
            <motion.div
              initial={{ opacity: 0, scale: 0.92 }}
              animate={{
                opacity: 1,
                scale: 1,
                y: [0, -12, 0],
                rotate: [5, 2, 5],
              }}
              transition={{
                opacity: { duration: 0.6, delay: 0.3 },
                scale: { duration: 0.6, delay: 0.3 },
                y: { duration: 5.8, repeat: Infinity, ease: "easeInOut", delay: 1.1 },
                rotate: { duration: 7.5, repeat: Infinity, ease: "easeInOut" },
              }}
              style={{ x: layerBackX }}
              className="hidden md:block absolute right-6 top-4 z-10 w-28 h-32 rounded-2xl overflow-hidden bg-white/85 backdrop-blur-md border border-white/90 p-1 shadow-lg"
            >
              <img
                src="/images/gallery-3.jpg"
                alt="Dromadaire blanc — photographie par Yahya Ennayri"
                className="w-full h-full object-cover rounded-xl"
              />
            </motion.div>

            {/* Orbit Photo 4: Lower-right Editorial Monochrome Couple */}
            <motion.div
              initial={{ opacity: 0, scale: 0.92 }}
              animate={{
                opacity: 1,
                scale: 1,
                y: [0, 9, 0],
                rotate: [-5, -2, -5],
              }}
              transition={{
                opacity: { duration: 0.6, delay: 0.35 },
                scale: { duration: 0.6, delay: 0.35 },
                y: { duration: 6.6, repeat: Infinity, ease: "easeInOut", delay: 0.4 },
                rotate: { duration: 8.5, repeat: Infinity, ease: "easeInOut" },
              }}
              style={{ x: layerFrontX }}
              className="hidden sm:block absolute right-2 md:right-4 bottom-32 z-10 w-28 h-36 rounded-2xl overflow-hidden bg-white/85 backdrop-blur-md border border-white/90 p-1 shadow-lg"
            >
              <img
                src="/images/gallery-4.jpg"
                alt="Shooting éditorial dans les dunes — photographie par Yahya Ennayri"
                className="w-full h-full object-cover rounded-xl"
              />
            </motion.div>

            {/* Orbit Card 2: Upper-Left "Data & BI" Card */}
            <motion.div
              initial={{ opacity: 0, y: 24 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.7, delay: 0.25 }}
              style={{ x: layerFrontX, y: layerFrontY }}
              whileHover={{ scale: 1.04, y: -4 }}
              className="absolute left-2 sm:left-24 md:left-32 top-16 sm:top-20 z-20 w-40 sm:w-44 rounded-2xl bg-white/80 backdrop-blur-xl border border-white/90 shadow-[0_18px_40px_-16px_rgba(11,11,13,0.14)] p-3.5 -rotate-3 cursor-default"
            >
              <div className="flex items-center gap-2.5">
                <span className="w-7 h-7 rounded-xl bg-[#C9F24C] text-[#0B0B0D] flex items-center justify-center shadow-sm">
                  <Sparkles className="w-3.5 h-3.5" />
                </span>
                <span className="text-[13px] font-semibold text-[#0B0B0D]">
                  Data &amp; BI
                </span>
              </div>
              <p className="mt-2 text-[11px] text-[#5C5C66]">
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
              className="absolute left-4 sm:left-32 md:left-40 bottom-8 sm:bottom-12 z-30 w-40 sm:w-44 rounded-2xl bg-white/80 backdrop-blur-xl border border-white/90 shadow-[0_18px_40px_-16px_rgba(11,11,13,0.14)] p-3.5 -rotate-2 cursor-default"
            >
              <div className="flex items-center gap-2.5">
                <span className="w-7 h-7 rounded-xl bg-[#B79BFF] text-[#0B0B0D] flex items-center justify-center shadow-sm">
                  <Lightbulb className="w-3.5 h-3.5" />
                </span>
                <span className="text-[13px] font-semibold text-[#0B0B0D]">
                  Full-Stack
                </span>
              </div>
              <p className="mt-2 text-[11px] text-[#5C5C66]">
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
              className="absolute right-2 sm:right-24 md:right-32 top-24 sm:top-28 z-20 w-40 sm:w-44 rounded-2xl bg-white/80 backdrop-blur-xl border border-white/90 shadow-[0_18px_40px_-16px_rgba(11,11,13,0.14)] p-3.5 rotate-3 cursor-default"
            >
              <div className="flex items-center gap-2.5">
                <span className="w-7 h-7 rounded-xl bg-[#FF9A45] text-white flex items-center justify-center shadow-sm">
                  <CalendarCheck2 className="w-3.5 h-3.5" />
                </span>
                <span className="text-[13px] font-semibold text-[#0B0B0D]">
                  IA Générative
                </span>
              </div>
              <p className="mt-2 text-[11px] text-[#5C5C66]">
                Prompts &amp; automatisation.
              </p>
            </motion.div>

            {/* Orbit Card 5: Lower-Right Dark Glass Card */}
            <motion.div
              initial={{ opacity: 0, y: 24 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.7, delay: 0.36 }}
              style={{ x: layerBackX, y: layerBackY }}
              whileHover={{ scale: 1.04, y: -4 }}
              className="hidden sm:flex flex-col justify-between absolute right-10 md:right-24 bottom-8 z-30 w-36 h-24 rounded-2xl bg-[#15151A]/90 backdrop-blur-xl border border-white/15 shadow-2xl p-3.5 rotate-6 cursor-default"
            >
              <div className="flex items-center justify-between">
                <span className="w-2 h-2 rounded-full bg-[#C9F24C]" />
                <span className="text-[10px] uppercase tracking-wider text-white/50 font-medium">
                  LST · 2026
                </span>
              </div>
              <div>
                <p className="text-[12px] font-medium text-white">
                  Génie Logiciel
                </p>
                <p className="text-[10px] text-white/55">FST Errachidia</p>
              </div>
            </motion.div>
          </div>

          {/* Bottom Corner Metadata Row */}
          <div className="mt-6 sm:mt-4 flex flex-col sm:flex-row items-start sm:items-end justify-between gap-6">
            <div className="flex flex-col gap-2">
              <p className="text-[12px] leading-snug text-[#5C5C66] max-w-[200px]">
                Basé à Errachidia · Stack réellement utilisée en projet.
              </p>
              <div className="flex items-center -space-x-2">
                {["PY", "SQL", "RE", "BI"].map((label, i) => (
                  <span
                    key={label}
                    className="w-7 h-7 rounded-full border-2 border-[#F4F2ED] text-[10px] font-semibold flex items-center justify-center text-white"
                    style={{
                      backgroundColor: [
                        "#0B0B0D",
                        "#2C44E0",
                        "#3A3A45",
                        "#6F4BD8",
                      ][i],
                    }}
                  >
                    {label}
                  </span>
                ))}
                <a
                  href="#competences"
                  aria-label="Voir toutes les compétences"
                  className="w-7 h-7 rounded-full border-2 border-[#F4F2ED] bg-white text-[#0B0B0D] flex items-center justify-center shadow-sm hover:scale-105 transition-transform"
                >
                  <Plus className="w-3.5 h-3.5" />
                </a>
              </div>
            </div>

            <div className="flex flex-col items-start sm:items-end gap-2">
              <span className="text-sm text-[#0B0B0D]">✦</span>
              <div className="w-16 h-px bg-black/[0.12]" />
              <p className="text-[12px] leading-snug text-[#5C5C66] sm:text-right">
                Une pensée claire.
                <br />
                Un code propre.
              </p>
            </div>
          </div>
        </div>

        {/* Profil Express Modal */}
        {profileOpen && (
          <div
            role="dialog"
            aria-modal="true"
            className="fixed inset-0 z-50 flex items-center justify-center bg-black/50 backdrop-blur-sm p-4"
            onClick={() => setProfileOpen(false)}
          >
            <div
              onClick={(e) => e.stopPropagation()}
              className="w-full max-w-lg rounded-3xl bg-[#F4F2ED] border border-black/10 p-6 sm:p-8 shadow-2xl relative"
            >
              <button
                type="button"
                onClick={() => setProfileOpen(false)}
                aria-label="Fermer"
                className="absolute right-5 top-5 w-8 h-8 rounded-full bg-black/[0.06] flex items-center justify-center hover:bg-black/10 cursor-pointer"
              >
                <X className="w-4 h-4" />
              </button>
              <span className="text-[11px] uppercase tracking-[0.2em] text-[#5C5C66] font-semibold">
                Profil • Errachidia, Maroc
              </span>
              <h2 className="mt-2 font-[family-name:var(--serif)] text-3xl sm:text-4xl text-[#0B0B0D]">
                Yahya Ennayri.
              </h2>
              <p className="mt-3 text-sm leading-relaxed text-[#5C5C66]">
                Diplômé en Génie Logiciel (LST, FST Errachidia), spécialisé en
                analyse de données (Python, SQL, Power BI) et développement
                full-stack (React.js, Node.js, Django) avec une forte maîtrise
                de l&apos;IA générative.
              </p>
              <div className="mt-6 grid grid-cols-3 gap-3 text-center">
                <div className="rounded-2xl bg-white p-3.5 border border-black/[0.06]">
                  <p className="font-[family-name:var(--serif)] text-2xl text-[#0B0B0D]">
                    LST
                  </p>
                  <p className="text-[11px] text-[#5C5C66] mt-0.5">
                    Génie Logiciel
                  </p>
                </div>
                <div className="rounded-2xl bg-white p-3.5 border border-black/[0.06]">
                  <p className="font-[family-name:var(--serif)] text-2xl text-[#0B0B0D]">
                    20+
                  </p>
                  <p className="text-[11px] text-[#5C5C66] mt-0.5">
                    Technologies
                  </p>
                </div>
                <div className="rounded-2xl bg-white p-3.5 border border-black/[0.06]">
                  <p className="font-[family-name:var(--serif)] text-2xl text-[#0B0B0D]">
                    03
                  </p>
                  <p className="text-[11px] text-[#5C5C66] mt-0.5">Langues</p>
                </div>
              </div>
              <div className="mt-6 flex justify-end">
                <a
                  href="#contact"
                  onClick={() => setProfileOpen(false)}
                  className="inline-flex items-center gap-2 rounded-full bg-[#0B0B0D] text-white px-5 py-2.5 text-xs font-medium"
                >
                  Me contacter
                  <ArrowRight className="w-3.5 h-3.5" />
                </a>
              </div>
            </div>
          </div>
        )}
      </section>

      {/* Marquee */}
      <div className="marquee" aria-label="Technologies utilisées">
        <div className="marquee__track">
          <ul className="marquee__row">
            {MARQUEE_ITEMS.map((item) => (
              <li key={`a-${item}`}>{item}</li>
            ))}
          </ul>
          <ul className="marquee__row" aria-hidden="true">
            {MARQUEE_ITEMS.map((item) => (
              <li key={`b-${item}`}>{item}</li>
            ))}
          </ul>
        </div>
      </div>
    </>
  );
}
