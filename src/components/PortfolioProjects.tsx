export function PortfolioProjects() {
  return (
    <section className="section" id="projets">
      <div className="wrap">
        <p className="eyebrow">
          <span className="eyebrow__num">03</span> Projets
        </p>
        <h2 className="h2">
          Trois projets, <em>trois problèmes différents.</em>
        </h2>

        <div className="projects">
          {/* Projet 1 : LeadGen Maroc */}
          <article className="project">
            <div className="project__mock" aria-hidden="true">
              <div className="mock__bar">
                <i />
                <i />
                <i />
                <span>leadgen-maroc</span>
              </div>
              <div className="flow">
                <div className="flow__node">
                  <b>Google Places</b>
                  <span>collecte</span>
                </div>
                <div className="flow__arrow" aria-hidden="true">
                  <svg viewBox="0 0 40 12">
                    <path
                      d="M0 6h30M25 1l6 5-6 5"
                      fill="none"
                      stroke="currentColor"
                      strokeWidth="1.4"
                      strokeLinecap="round"
                      strokeLinejoin="round"
                    />
                  </svg>
                </div>
                <div className="flow__node">
                  <b>Ollama / OpenAI</b>
                  <span>message IA</span>
                </div>
                <div className="flow__arrow" aria-hidden="true">
                  <svg viewBox="0 0 40 12">
                    <path
                      d="M0 6h30M25 1l6 5-6 5"
                      fill="none"
                      stroke="currentColor"
                      strokeWidth="1.4"
                      strokeLinecap="round"
                      strokeLinejoin="round"
                    />
                  </svg>
                </div>
                <div className="flow__node">
                  <b>WhatsApp / Mail</b>
                  <span>rapport</span>
                </div>
              </div>
              <div className="mock__foot">
                <span className="mock__tag">
                  GitHub Actions · cron quotidien
                </span>
                <span className="mock__dot" />
              </div>
            </div>

            <div className="project__body">
              <p className="project__meta">
                <span className="label">Projet · 2026</span>
                <span className="project__kind">Pipeline IA</span>
              </p>
              <h3>LeadGen Maroc</h3>
              <p className="project__desc">
                Génération de leads B2B (version démo) : un pipeline Python
                automatisé collecte les entreprises via Google Places API, puis
                envoie des messages de prospection personnalisés par IA selon la
                catégorie, le site web et la note Google. Rapport quotidien par
                WhatsApp ou e-mail, exécution planifiée avec GitHub Actions.
              </p>
              <ul className="tags tags--dark">
                <li>Python</li>
                <li>Google Places API</li>
                <li>Ollama</li>
                <li>OpenAI</li>
                <li>GitHub Actions</li>
              </ul>
            </div>
          </article>

          {/* Projet 2 : Stages FST */}
          <article className="project">
            <div className="project__mock" aria-hidden="true">
              <div className="mock__bar">
                <i />
                <i />
                <i />
                <span>stages-fst</span>
              </div>
              <div className="tbl">
                <div className="tbl__row tbl__row--head">
                  <span>Étudiant</span>
                  <span>Filière</span>
                  <span>Statut</span>
                </div>
                <div className="tbl__row">
                  <span>A. Bennani</span>
                  <span>SMP</span>
                  <span className="pill">Validé</span>
                </div>
                <div className="tbl__row">
                  <span>S. Tazi</span>
                  <span>SE</span>
                  <span className="pill pill--wait">En attente</span>
                </div>
                <div className="tbl__row">
                  <span>N. Idrissi</span>
                  <span>MI</span>
                  <span className="pill">Validé</span>
                </div>
              </div>
              <div className="mock__foot">
                <span className="mock__tag">
                  Rapports de participation générés
                </span>
                <span className="mock__dot" />
              </div>
            </div>

            <div className="project__body">
              <p className="project__meta">
                <span className="label">Projet · 2026</span>
                <span className="project__kind">Full-stack</span>
              </p>
              <h3>Plateforme de gestion des stages</h3>
              <p className="project__desc">
                Application full-stack développée pour la FST Errachidia, avec
                système d&apos;inscriptions et tableau de bord administratif,
                plus un module de génération de rapports d&apos;analyse de
                participation.
              </p>
              <ul className="tags tags--dark">
                <li>Django</li>
                <li>Python</li>
                <li>MySQL</li>
                <li>Auth</li>
              </ul>
            </div>
          </article>

          {/* Projet 3 : TaskFlow */}
          <article className="project">
            <div className="project__mock" aria-hidden="true">
              <div className="mock__bar">
                <i />
                <i />
                <i />
                <span>taskflow</span>
              </div>
              <div className="board">
                <div className="board__col">
                  <span className="board__label">À faire</span>
                  <div className="board__card" />
                  <div className="board__card" />
                </div>
                <div className="board__col">
                  <span className="board__label">En cours</span>
                  <div className="board__card board__card--accent" />
                </div>
                <div className="board__col">
                  <span className="board__label">Terminé</span>
                  <div className="board__card board__card--done" />
                  <div className="board__card board__card--done" />
                </div>
              </div>
              <div className="mock__foot">
                <span className="mock__tag">Productivité en temps réel</span>
                <span className="mock__dot" />
              </div>
            </div>

            <div className="project__body">
              <p className="project__meta">
                <span className="label">Projet personnel · 2026</span>
                <span className="project__kind">Produit</span>
              </p>
              <h3>Application de gestion de tâches</h3>
              <p className="project__desc">
                Solution complète avec analyse de productivité, rapports
                statistiques et visualisation en temps réel — de
                l&apos;interface jusqu&apos;à la base de données.
              </p>
              <ul className="tags tags--dark">
                <li>Python</li>
                <li>React</li>
                <li>Node.js</li>
                <li>MongoDB</li>
              </ul>
            </div>
          </article>
        </div>

        <p className="projects__foot">
          Les sources des projets sont sur GitHub —{" "}
          <a
            href="https://github.com/yahyaennayri370-glitch"
            target="_blank"
            rel="noopener noreferrer"
          >
            github.com/yahyaennayri370-glitch
          </a>
        </p>
      </div>
    </section>
  );
}
