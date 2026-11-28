"use client";

import { motion } from "framer-motion";
import { BarChart3, Code2, Sparkles } from "lucide-react";
import { CRAFT_PILLARS, PROFILE } from "@/data/portfolio";

const ICONS = {
  data: BarChart3,
  fullstack: Code2,
  ai: Sparkles,
} as const;

const PROCESS_STEPS = [
  {
    step: "01",
    title: "Extract & clean",
    body: "Collect raw data from SQL, MongoDB, or REST APIs and structure it with Python (Pandas, NumPy) for reliable analysis.",
  },
  {
    step: "02",
    title: "Analyze & visualize",
    body: "Uncover patterns with statistics, Power BI, Tableau, and interactive dashboards that turn metrics into clear decisions.",
  },
  {
    step: "03",
    title: "Build & automate",
    body: "Ship full-stack React, Node.js, and Django applications enhanced by Generative AI pipelines and GitHub Actions.",
  },
];

export function CraftSection() {
  return (
    <section id="craft" className="py-20 sm:py-28 border-t border-black/[0.06]">
      <div className="mx-auto max-w-6xl px-5 sm:px-8">
        {/* Section Header */}
        <div className="flex flex-col md:flex-row md:items-end justify-between gap-6 mb-12">
          <div>
            <span className="text-[11px] uppercase tracking-[0.2em] text-[#666663] font-semibold">
              Skills &amp; Stack
            </span>
            <h2 className="mt-2 font-serif text-4xl sm:text-5xl tracking-[-0.02em] text-[#111111]">
              Data-driven <span className="italic">precision</span>,
              <br />
              full-stack execution.
            </h2>
          </div>
          <div className="max-w-sm">
            <p className="text-[14.5px] leading-relaxed text-[#666663]">
              {PROFILE.bio}
            </p>
            <div className="mt-3 flex flex-wrap gap-2">
              {PROFILE.languages.map((lang) => (
                <span
                  key={lang.name}
                  className="text-[11px] font-medium px-2.5 py-1 rounded-full bg-white border border-black/[0.07] text-[#111111]"
                >
                  {lang.name} ({lang.level})
                </span>
              ))}
            </div>
          </div>
        </div>

        {/* 3 Glass Pillars */}
        <div className="grid grid-cols-1 md:grid-cols-3 gap-5">
          {CRAFT_PILLARS.map((pillar, idx) => {
            const Icon = ICONS[pillar.id as keyof typeof ICONS];
            return (
              <motion.div
                key={pillar.id}
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, margin: "-60px" }}
                transition={{ duration: 0.55, delay: idx * 0.08 }}
                className="rounded-[26px] glass-card p-6 sm:p-7 flex flex-col justify-between hover:-translate-y-1 transition-transform duration-300"
              >
                <div>
                  <div className="flex items-center justify-between">
                    <div className="inline-flex items-center gap-2.5">
                      <span
                        className="w-8 h-8 rounded-xl flex items-center justify-center shadow-sm"
                        style={{
                          backgroundColor: pillar.accent,
                          color: pillar.id === "ai" ? "#ffffff" : "#111111",
                        }}
                      >
                        <Icon className="w-4 h-4" />
                      </span>
                      <span className="text-sm font-semibold text-[#111111]">
                        {pillar.badge}
                      </span>
                    </div>
                    <span className="text-[11px] font-medium px-2.5 py-1 rounded-full bg-black/[0.04] text-[#666663]">
                      {pillar.metrics}
                    </span>
                  </div>

                  <h3 className="mt-6 text-lg font-semibold tracking-[-0.01em] text-[#111111]">
                    {pillar.title}
                  </h3>
                  <p className="mt-2 text-[13.5px] leading-relaxed text-[#666663]">
                    {pillar.description}
                  </p>
                </div>
              </motion.div>
            );
          })}
        </div>

        {/* How It Works */}
        <div
          id="process"
          className="mt-20 pt-14 border-t border-black/[0.06] grid grid-cols-1 md:grid-cols-3 gap-8"
        >
          {PROCESS_STEPS.map((item) => (
            <div key={item.step} className="flex flex-col gap-2">
              <span className="font-serif italic text-2xl text-[#999994]">
                {item.step}
              </span>
              <h3 className="text-base font-semibold text-[#111111]">
                {item.title}
              </h3>
              <p className="text-[13.5px] leading-relaxed text-[#666663]">
                {item.body}
              </p>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
