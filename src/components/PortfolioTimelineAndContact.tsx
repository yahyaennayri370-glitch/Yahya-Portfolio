"use client";

import { useState } from "react";
import { Loader2, Send } from "lucide-react";

export function PortfolioTimelineAndContact() {
  const [copied, setCopied] = useState(false);
  const [name, setName] = useState("");
  const [email, setEmail] = useState("");
  const [subject, setSubject] = useState("");
  const [message, setMessage] = useState("");
  const [status, setStatus] = useState<"idle" | "sending" | "sent" | "error">(
    "idle"
  );
  const [feedback, setFeedback] = useState("");

  const handleCopyMail = async () => {
    try {
      await navigator.clipboard.writeText("yahyaennayri370@gmail.com");
      setCopied(true);
      setTimeout(() => setCopied(false), 2200);
    } catch {
      setCopied(false);
    }
  };

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setStatus("sending");
    setFeedback("");

    try {
      const res = await fetch(
        "https://formsubmit.co/ajax/yahyaennayri370@gmail.com",
        {
          method: "POST",
          headers: {
            "Content-Type": "application/json",
            Accept: "application/json",
          },
          body: JSON.stringify({
            name,
            email,
            _replyto: email,
            _subject: subject
              ? `[Portfolio] ${subject}`
              : `[Portfolio] Nouveau message de ${name}`,
            message,
            _template: "table",
          }),
        }
      );

      const data = (await res.json().catch(() => null)) as {
        success?: boolean | string;
        message?: string;
      } | null;

      const isSuccess =
        res.ok && (data?.success === true || data?.success === "true");

      if (!isSuccess) {
        const needsActivation = data?.message
          ?.toLowerCase()
          .includes("activation");
        setStatus("error");
        setFeedback(
          needsActivation
            ? "Activation requise : ouvrez yahyaennayri370@gmail.com (vérifiez aussi les Spams) et cliquez sur « Activate Form » dans l'e-mail de FormSubmit, puis réessayez."
            : data?.message ||
                "Une erreur est survenue lors de l'envoi. Veuillez réessayer."
        );
        return;
      }

      setStatus("sent");
      setFeedback(
        "Message envoyé avec succès ! Je le reçois directement sur yahyaennayri370@gmail.com."
      );
      setName("");
      setEmail("");
      setSubject("");
      setMessage("");
    } catch {
      setStatus("error");
      setFeedback("Erreur réseau. Réessayez ou écrivez-moi par e-mail.");
    }
  };

  return (
    <>
      {/* 04 PARCOURS */}
      <section className="section section--ink" id="parcours">
        <div className="wrap">
          <p className="eyebrow eyebrow--light">
            <span className="eyebrow__num">04</span> Parcours
          </p>
          <h2 className="h2 h2--light">
            Expérience <em>&amp; formation.</em>
          </h2>

          <div className="path">
            <div className="path__col">
              <h3 className="path__title">Expérience professionnelle</h3>
              <ol className="timeline">
                <li className="timeline__item">
                  <span className="timeline__date">Jan. 2026 – 2026</span>
                  <h4>Stage en Développement Web &amp; Data</h4>
                  <span className="timeline__org">Agence Signée Maroc</span>
                  <ul>
                    <li>
                      Développement d&apos;applications web avec extraction et
                      traitement de données
                    </li>
                    <li>
                      Création de tableaux de bord interactifs pour le suivi des
                      performances clients
                    </li>
                    <li>
                      Intégration d&apos;APIs REST pour la collecte automatique
                      de données
                    </li>
                  </ul>
                </li>
                <li className="timeline__item">
                  <span className="timeline__date">2026</span>
                  <h4>Stage en Photographie &amp; Production Digitale</h4>
                  <span className="timeline__org">Agence Signée Maroc</span>
                  <ul>
                    <li>
                      Analyse des métriques d&apos;engagement sur les contenus
                      digitaux produits
                    </li>
                    <li>
                      Optimisation des stratégies de contenu à partir des
                      données d&apos;audience
                    </li>
                  </ul>
                </li>
              </ol>
            </div>

            <div className="path__col">
              <h3 className="path__title">Formation</h3>
              <ol className="timeline">
                <li className="timeline__item">
                  <span className="timeline__date">2023 – 2026</span>
                  <h4>Licence Sciences et Techniques — Génie Logiciel</h4>
                  <span className="timeline__org">
                    FST Errachidia, Maroc <em>(diplômé)</em>
                  </span>
                  <ul>
                    <li>
                      Structures de données · Algorithmique · Bases de données
                      avancées · Statistiques
                    </li>
                  </ul>
                </li>
                <li className="timeline__item">
                  <span className="timeline__date">2023</span>
                  <h4>Baccalauréat — Sciences Physiques</h4>
                  <span className="timeline__org">Lycée Bouzroual, Zagora</span>
                </li>
              </ol>

              <div className="card-courses card-courses--dark">
                <span className="label">En formation continue</span>
                <ul>
                  <li>
                    Python for Data Science — <em>Coursera</em>
                  </li>
                  <li>
                    SQL avancé &amp; bases de données —{" "}
                    <em>formation en ligne</em>
                  </li>
                  <li>
                    Power BI Fundamentals — <em>Microsoft Learn</em>
                  </li>
                </ul>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* 05 CONTACT */}
      <section className="section section--contact" id="contact">
        <div className="wrap">
          <p className="eyebrow">
            <span className="eyebrow__num">05</span> Contact
          </p>
          <h2 className="h2 contact__title">
            Parlons de <em>vos données.</em>
          </h2>
          <p className="contact__lede">
            Un projet data-driven, un tableau de bord à construire ou une
            application full-stack à prototyper ? Écrivez-moi via le formulaire
            ci-dessous : votre message arrive directement dans ma boîte e-mail.
          </p>

          {/* Formulaire de contact direct vers Gmail */}
          <form
            onSubmit={handleSubmit}
            className="mt-8 rounded-[28px] bg-white border border-black/[0.08] p-6 sm:p-8 shadow-[0_30px_60px_-44px_rgba(11,11,13,0.45)] space-y-4"
          >
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
              <div>
                <label htmlFor="c-name" className="label mb-2">
                  Nom complet
                </label>
                <input
                  id="c-name"
                  type="text"
                  required
                  value={name}
                  onChange={(e) => setName(e.target.value)}
                  placeholder="Votre nom"
                  className="w-full rounded-xl bg-[#F4F2ED] border border-black/[0.1] px-4 py-3 text-[15px] text-[#0B0B0D] placeholder:text-[#5C5C66]/70 focus:outline-none focus:border-[#2C44E0] transition-colors"
                />
              </div>

              <div>
                <label htmlFor="c-email" className="label mb-2">
                  Adresse e-mail
                </label>
                <input
                  id="c-email"
                  type="email"
                  required
                  value={email}
                  onChange={(e) => setEmail(e.target.value)}
                  placeholder="vous@exemple.com"
                  className="w-full rounded-xl bg-[#F4F2ED] border border-black/[0.1] px-4 py-3 text-[15px] text-[#0B0B0D] placeholder:text-[#5C5C66]/70 focus:outline-none focus:border-[#2C44E0] transition-colors"
                />
              </div>
            </div>

            <div>
              <label htmlFor="c-subject" className="label mb-2">
                Sujet
              </label>
              <input
                id="c-subject"
                type="text"
                value={subject}
                onChange={(e) => setSubject(e.target.value)}
                placeholder="Opportunité, stage, mission data ou full-stack..."
                className="w-full rounded-xl bg-[#F4F2ED] border border-black/[0.1] px-4 py-3 text-[15px] text-[#0B0B0D] placeholder:text-[#5C5C66]/70 focus:outline-none focus:border-[#2C44E0] transition-colors"
              />
            </div>

            <div>
              <label htmlFor="c-message" className="label mb-2">
                Message
              </label>
              <textarea
                id="c-message"
                rows={4}
                required
                value={message}
                onChange={(e) => setMessage(e.target.value)}
                placeholder="Décrivez votre besoin ou votre projet..."
                className="w-full rounded-xl bg-[#F4F2ED] border border-black/[0.1] px-4 py-3 text-[15px] text-[#0B0B0D] placeholder:text-[#5C5C66]/70 focus:outline-none focus:border-[#2C44E0] transition-colors resize-none"
              />
            </div>

            {feedback && (
              <p
                className={`text-sm font-medium rounded-xl px-4 py-3 ${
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
              className="btn btn--dark btn--lg"
            >
              {status === "sending" ? (
                <>
                  <Loader2 className="w-4 h-4 animate-spin" />
                  <span>Envoi en cours...</span>
                </>
              ) : (
                <>
                  <span>Envoyer le message</span>
                  <Send className="w-4 h-4" />
                </>
              )}
            </button>
          </form>

          {/* Cartes de contact rapide */}
          <div className="contact__grid">
            <button
              className="contact__mail"
              type="button"
              onClick={handleCopyMail}
            >
              <span className="label">Email</span>
              <strong>yahyaennayri370@gmail.com</strong>
              <span className="contact__copy">
                {copied ? "Adresse copiée !" : "Copier l'adresse"}
              </span>
            </button>

            <a className="contact__item" href="tel:+212776506702">
              <span className="label">Téléphone</span>
              <strong>+212 776 506 702</strong>
            </a>

            <a
              className="contact__item"
              href="https://www.linkedin.com/in/yahya-ennayri-7a3a6b2a7/"
              target="_blank"
              rel="noopener noreferrer"
            >
              <span className="label">LinkedIn</span>
              <strong>linkedin.com/in/yahya-ennayri-7a3a6b2a7</strong>
              <svg className="contact__arrow" viewBox="0 0 16 16" aria-hidden="true">
                <path
                  d="M3 13 13 3M5 3h8v8"
                  fill="none"
                  stroke="currentColor"
                  strokeWidth="1.6"
                  strokeLinecap="round"
                  strokeLinejoin="round"
                />
              </svg>
            </a>

            <a
              className="contact__item"
              href="https://github.com/yahyaennayri370-glitch"
              target="_blank"
              rel="noopener noreferrer"
            >
              <span className="label">GitHub</span>
              <strong>github.com/yahyaennayri370-glitch</strong>
              <svg className="contact__arrow" viewBox="0 0 16 16" aria-hidden="true">
                <path
                  d="M3 13 13 3M5 3h8v8"
                  fill="none"
                  stroke="currentColor"
                  strokeWidth="1.6"
                  strokeLinecap="round"
                  strokeLinejoin="round"
                />
              </svg>
            </a>

            <div className="contact__item contact__item--static">
              <span className="label">Localisation</span>
              <strong>Errachidia, Maroc</strong>
            </div>
          </div>
        </div>
      </section>

      {/* FOOTER */}
      <footer className="foot">
        <div className="wrap foot__inner">
          <p className="foot__brand">
            Ennayri<sup>®</sup>
          </p>
          <p className="foot__note">
            Analyste de Données &amp; Développeur Full-Stack — Errachidia, Maroc
          </p>
          <p className="foot__copy">
            © 2026 Yahya Ennayri — Conçu et développé en propre.
          </p>
        </div>
      </footer>
    </>
  );
}
