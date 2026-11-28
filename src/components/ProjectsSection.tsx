"use client";

import { useState } from "react";
import { motion } from "framer-motion";
import { ArrowUpRight, Github } from "lucide-react";
import { PROJECTS, type ProjectItem } from "@/data/portfolio";

const CATEGORIES = ["All", "Data & AI", "Full-Stack", "Data & BI"] as const;

export function ProjectsSection() {
  const [selectedCategory, setSelectedCategory] = useState<string>("All");
  const [activeProject, setActiveProject] = useState<ProjectItem | null>(null);

  const filtered =
    selectedCategory === "All"
      ? PROJECTS
      : PROJECTS.filter((p) => p.category === selectedCategory);

  return (
    <section
      id="projects"
      className="py-20 sm:py-28 border-t border-black/[0.06]"
    >
      <div className="mx-auto max-w-6xl px-5 sm:px-8">
        {/* Header + Filter Pills */}
        <div className="flex flex-col md:flex-row md:items-end justify-between gap-6 mb-12">
          <div>
            <span className="text-[11px] uppercase tracking-[0.2em] text-[#666663] font-semibold">
              Technical Projects
            </span>
            <h2 className="mt-2 font-serif text-4xl sm:text-5xl tracking-[-0.02em] text-[#111111]">
              Built for <span className="italic">real-world impact</span>
            </h2>
          </div>

          <div className="flex flex-wrap items-center gap-1 rounded-full bg-black/[0.04] p-1 border border-black/[0.04] self-start md:self-auto">
            {CATEGORIES.map((category) => {
              const active = selectedCategory === category;
              return (
                <button
                  key={category}
                  type="button"
                  onClick={() => setSelectedCategory(category)}
                  className={`relative px-3.5 py-1.5 text-[12.5px] font-medium rounded-full transition-colors cursor-pointer ${
                    active
                      ? "bg-white text-[#111111] shadow-[0_1px_4px_rgba(0,0,0,0.06)]"
                      : "text-[#666663] hover:text-[#111111]"
                  }`}
                >
                  {category}
                </button>
              );
            })}
          </div>
        </div>

        {/* Project Cards Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
          {filtered.map((project, index) => (
            <motion.article
              key={project.id}
              layout
              initial={{ opacity: 0, y: 18 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, margin: "-50px" }}
              transition={{ duration: 0.45, delay: index * 0.06 }}
              onClick={() => setActiveProject(project)}
              className="group rounded-[28px] glass-card p-6 sm:p-8 flex flex-col justify-between cursor-pointer hover:-translate-y-1 transition-all duration-300"
            >
              <div>
                <div className="flex items-center justify-between gap-4">
                  <div className="flex items-center gap-2.5">
                    <span
                      className="w-2.5 h-2.5 rounded-full"
                      style={{ backgroundColor: project.accentColor }}
                    />
                    <span className="text-[12px] font-medium text-[#666663]">
                      {project.category}
                    </span>
                  </div>
                  <span className="text-[12px] text-[#999994] font-medium">
                    {project.year}
                  </span>
                </div>

                <h3 className="mt-5 font-serif text-3xl text-[#111111] group-hover:italic transition-all">
                  {project.title}
                </h3>
                <p className="mt-2.5 text-[14px] leading-relaxed text-[#666663]">
                  {project.summary}
                </p>
              </div>

              <div className="mt-8 pt-5 border-t border-black/[0.06] flex flex-wrap items-center justify-between gap-4">
                <div className="flex flex-wrap gap-1.5">
                  {project.stack.map((tech) => (
                    <span
                      key={tech}
                      className="text-[11px] font-medium px-2.5 py-1 rounded-full bg-black/[0.04] text-[#111111]"
                    >
                      {tech}
                    </span>
                  ))}
                </div>

                <span className="inline-flex items-center gap-1 text-[12.5px] font-semibold text-[#111111] group-hover:translate-x-0.5 transition-transform">
                  Details
                  <ArrowUpRight className="w-3.5 h-3.5" />
                </span>
              </div>
            </motion.article>
          ))}
        </div>
      </div>

      {/* Project Detail Modal */}
      {activeProject && (
        <div
          role="dialog"
          aria-modal="true"
          onClick={() => setActiveProject(null)}
          className="fixed inset-0 z-50 flex items-center justify-center bg-black/45 backdrop-blur-sm p-4"
        >
          <div
            onClick={(e) => e.stopPropagation()}
            className="w-full max-w-lg rounded-3xl bg-[#f7f7f5] border border-black/10 p-6 sm:p-8 shadow-2xl"
          >
            <div className="flex items-center justify-between">
              <span className="inline-flex items-center gap-2 text-xs font-medium text-[#666663]">
                <span
                  className="w-2.5 h-2.5 rounded-full"
                  style={{ backgroundColor: activeProject.accentColor }}
                />
                {activeProject.category} • {activeProject.year}
              </span>
              <button
                type="button"
                onClick={() => setActiveProject(null)}
                className="text-xs font-medium px-3 py-1 rounded-full bg-black/[0.06] hover:bg-black/10 cursor-pointer"
              >
                Close
              </button>
            </div>

            <h3 className="mt-4 font-serif text-4xl text-[#111111]">
              {activeProject.title}
            </h3>
            <p className="mt-3 text-[14.5px] leading-relaxed text-[#666663]">
              {activeProject.summary}
            </p>

            <div className="mt-5 rounded-2xl bg-white border border-black/[0.06] p-4">
              <span className="text-[11px] uppercase tracking-[0.16em] text-[#999994] font-semibold">
                Key Highlight
              </span>
              <p className="mt-1 text-sm font-semibold text-[#111111]">
                {activeProject.impact}
              </p>
            </div>

            <div className="mt-6 flex flex-wrap items-center gap-3">
              <a
                href={activeProject.repoUrl}
                target="_blank"
                rel="noreferrer"
                className="inline-flex items-center gap-2 rounded-full bg-[#111111] text-white px-5 py-2.5 text-xs font-medium hover:bg-[#262626]"
              >
                <Github className="w-3.5 h-3.5" />
                <span>View on GitHub</span>
              </a>
            </div>
          </div>
        </div>
      )}
    </section>
  );
}
