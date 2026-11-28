"use client";

import { useState } from "react";
import {
  Check,
  Copy,
  Loader2,
  Mail,
  MapPin,
  Phone,
  Send,
} from "lucide-react";
import { EXPERIENCE, PROFILE } from "@/data/portfolio";

export function ExperienceAndContact() {
  const [copied, setCopied] = useState(false);
  const [name, setName] = useState("");
  const [email, setEmail] = useState("");
  const [subject, setSubject] = useState("");
  const [message, setMessage] = useState("");
  const [status, setStatus] = useState<
    "idle" | "sending" | "sent" | "error"
  >("idle");
  const [feedback, setFeedback] = useState("");

  const handleCopy = async () => {
    try {
      await navigator.clipboard.writeText(PROFILE.email);
      setCopied(true);
      setTimeout(() => setCopied(false), 2000);
    } catch {
      setCopied(false);
    }
  };

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setStatus("sending");
    setFeedback("");

    try {
      const res = await fetch("/api/contact", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ name, email, subject, message }),
      });

      const data = await res.json();
      if (!res.ok) {
        setStatus("error");
        setFeedback(data?.error || "Something went wrong. Please try again.");
        return;
      }

      setStatus("sent");
      setFeedback(
        "Message sent! Yahya will receive it directly at yahyaennayri370@gmail.com."
      );
      setName("");
      setEmail("");
      setSubject("");
      setMessage("");
    } catch {
      setStatus("error");
      setFeedback("Network error. Please try again or email directly.");
    }
  };

  return (
    <>
      {/* Experience & Education Timeline */}
      <section
        id="experience"
        className="py-20 sm:py-28 border-t border-black/[0.06]"
      >
        <div className="mx-auto max-w-6xl px-5 sm:px-8 grid grid-cols-1 lg:grid-cols-12 gap-10">
          <div className="lg:col-span-4">
            <span className="text-[11px] uppercase tracking-[0.2em] text-[#666663] font-semibold">
              Experience &amp; Education
            </span>
            <h2 className="mt-2 font-serif text-4xl tracking-[-0.02em] text-[#111111]">
              A focused <span className="italic">journey.</span>
            </h2>
          </div>

          <div className="lg:col-span-8 divide-y divide-black/[0.08]">
            {EXPERIENCE.map((item) => (
              <div
                key={`${item.period}-${item.role}`}
                className="py-6 first:pt-0 last:pb-0 flex flex-col sm:flex-row sm:items-start justify-between gap-4"
              >
                <div className="sm:w-44 shrink-0 text-[12.5px] font-medium text-[#999994]">
                  {item.period}
                </div>
                <div className="flex-1">
                  <h3 className="text-base font-semibold text-[#111111]">
                    {item.role}
                  </h3>
                  <p className="text-[13px] font-medium text-[#666663] mt-0.5">
                    {item.company}
                  </p>
                  <p className="mt-2 text-[13.5px] leading-relaxed text-[#666663]">
                    {item.detail}
                  </p>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Contact Form & Editorial Footer */}
      <footer
        id="contact"
        className="py-20 sm:py-28 border-t border-black/[0.06]"
      >
        <div className="mx-auto max-w-6xl px-5 sm:px-8">
          <div className="rounded-[32px] glass-card p-6 sm:p-12 grid grid-cols-1 lg:grid-cols-12 gap-10 items-start">
            {/* Left Info Column */}
            <div className="lg:col-span-5 flex flex-col justify-between h-full">
              <div>
                <span className="inline-flex items-center gap-2 rounded-full bg-white border border-black/[0.06] px-3.5 py-1 text-[11.5px] font-medium text-[#111111]">
                  <span className="w-2 h-2 rounded-full bg-[#22c55e]" />
                  Open to Data &amp; Full-Stack roles
                </span>

                <h2 className="mt-5 font-serif text-4xl sm:text-5xl leading-[0.98] tracking-[-0.02em] text-[#111111]">
                  Let&apos;s build something
                  <br />
                  <span className="italic">data-driven.</span>
                </h2>

                <p className="mt-4 text-[14px] leading-relaxed text-[#666663]">
                  Send a message using the form and it will land directly in my
                  inbox. Available for full-time opportunities, internships, and
                  freelance projects.
                </p>
              </div>

              <div className="mt-8 space-y-3 text-[13.5px] text-[#111111]">
                <div className="flex items-center gap-3">
                  <span className="w-8 h-8 rounded-full bg-black/[0.05] flex items-center justify-center shrink-0">
                    <Mail className="w-3.5 h-3.5" />
                  </span>
                  <button
                    type="button"
                    onClick={handleCopy}
                    className="inline-flex items-center gap-2 hover:underline cursor-pointer text-left"
                  >
                    <span>{PROFILE.email}</span>
                    {copied ? (
                      <Check className="w-3.5 h-3.5 text-emerald-600" />
                    ) : (
                      <Copy className="w-3.5 h-3.5 text-[#666663]" />
                    )}
                  </button>
                </div>

                <div className="flex items-center gap-3">
                  <span className="w-8 h-8 rounded-full bg-black/[0.05] flex items-center justify-center shrink-0">
                    <Phone className="w-3.5 h-3.5" />
                  </span>
                  <a href={`tel:${PROFILE.phone}`} className="hover:underline">
                    {PROFILE.phone}
                  </a>
                </div>

                <div className="flex items-center gap-3">
                  <span className="w-8 h-8 rounded-full bg-black/[0.05] flex items-center justify-center shrink-0">
                    <MapPin className="w-3.5 h-3.5" />
                  </span>
                  <span className="text-[#666663]">{PROFILE.location}</span>
                </div>
              </div>
            </div>

            {/* Right Contact Form */}
            <form
              onSubmit={handleSubmit}
              className="lg:col-span-7 rounded-3xl bg-white/80 border border-black/[0.06] p-5 sm:p-7 space-y-4"
            >
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                <div>
                  <label
                    htmlFor="contact-name"
                    className="block text-[12px] font-medium text-[#111111] mb-1.5"
                  >
                    Full Name
                  </label>
                  <input
                    id="contact-name"
                    type="text"
                    required
                    value={name}
                    onChange={(e) => setName(e.target.value)}
                    placeholder="Your name"
                    className="w-full rounded-xl bg-[#f7f7f5] border border-black/[0.08] px-3.5 py-2.5 text-[13.5px] text-[#111111] placeholder:text-[#999994] focus:outline-none focus:border-[#111111] transition-colors"
                  />
                </div>

                <div>
                  <label
                    htmlFor="contact-email"
                    className="block text-[12px] font-medium text-[#111111] mb-1.5"
                  >
                    Email Address
                  </label>
                  <input
                    id="contact-email"
                    type="email"
                    required
                    value={email}
                    onChange={(e) => setEmail(e.target.value)}
                    placeholder="you@example.com"
                    className="w-full rounded-xl bg-[#f7f7f5] border border-black/[0.08] px-3.5 py-2.5 text-[13.5px] text-[#111111] placeholder:text-[#999994] focus:outline-none focus:border-[#111111] transition-colors"
                  />
                </div>
              </div>

              <div>
                <label
                  htmlFor="contact-subject"
                  className="block text-[12px] font-medium text-[#111111] mb-1.5"
                >
                  Subject
                </label>
                <input
                  id="contact-subject"
                  type="text"
                  value={subject}
                  onChange={(e) => setSubject(e.target.value)}
                  placeholder="Project inquiry, internship, or role"
                  className="w-full rounded-xl bg-[#f7f7f5] border border-black/[0.08] px-3.5 py-2.5 text-[13.5px] text-[#111111] placeholder:text-[#999994] focus:outline-none focus:border-[#111111] transition-colors"
                />
              </div>

              <div>
                <label
                  htmlFor="contact-message"
                  className="block text-[12px] font-medium text-[#111111] mb-1.5"
                >
                  Message
                </label>
                <textarea
                  id="contact-message"
                  rows={4}
                  required
                  value={message}
                  onChange={(e) => setMessage(e.target.value)}
                  placeholder="Tell me about your project or opportunity..."
                  className="w-full rounded-xl bg-[#f7f7f5] border border-black/[0.08] px-3.5 py-2.5 text-[13.5px] text-[#111111] placeholder:text-[#999994] focus:outline-none focus:border-[#111111] transition-colors resize-none"
                />
              </div>

              {feedback && (
                <p
                  className={`text-[12.5px] font-medium rounded-xl px-3.5 py-2.5 ${
                    status === "sent"
                      ? "bg-emerald-50 text-emerald-800 border border-emerald-200"
                      : "bg-red-50 text-red-700 border border-red-200"
                  }`}
                >
                  {feedback}
                </p>
              )}

              <button
                type="submit"
                disabled={status === "sending"}
                className="w-full sm:w-auto inline-flex items-center justify-center gap-2 rounded-full bg-[#111111] text-white px-6 py-3 text-[13.5px] font-medium hover:bg-[#262626] disabled:opacity-60 transition-all shadow-[0_10px_24px_-8px_rgba(0,0,0,0.4)] cursor-pointer"
              >
                {status === "sending" ? (
                  <>
                    <Loader2 className="w-4 h-4 animate-spin" />
                    <span>Sending...</span>
                  </>
                ) : (
                  <>
                    <span>Send message</span>
                    <Send className="w-3.5 h-3.5" />
                  </>
                )}
              </button>
            </form>
          </div>

          <div className="mt-14 flex flex-col sm:flex-row items-center justify-between gap-4 text-[12.5px] text-[#666663]">
            <p>© {new Date().getFullYear()} Yahya Ennayri°. Errachidia, Maroc.</p>
            <div className="flex items-center gap-6">
              <a
                href={PROFILE.github}
                target="_blank"
                rel="noreferrer"
                className="hover:text-[#111111] transition-colors"
              >
                GitHub
              </a>
              <a
                href={PROFILE.linkedin}
                target="_blank"
                rel="noreferrer"
                className="hover:text-[#111111] transition-colors"
              >
                LinkedIn
              </a>
              <a
                href={`mailto:${PROFILE.email}`}
                className="hover:text-[#111111] transition-colors"
              >
                Email
              </a>
            </div>
          </div>
        </div>
      </footer>
    </>
  );
}
