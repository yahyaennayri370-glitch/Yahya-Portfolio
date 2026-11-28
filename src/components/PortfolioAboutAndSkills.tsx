export function PortfolioAboutAndSkills() {
  return (
    <>
      {/* 01 À PROPOS */}
      <section className="section" id="apropos">
        <div className="wrap">
          <p className="eyebrow">
            <span className="eyebrow__num">01</span> À propos
          </p>

          <div className="about">
            <div className="about__left">
              <h2 className="h2">
                Je passe des données brutes à des <em>décisions lisibles.</em>
              </h2>
              <div className="prose" style={{ marginTop: "24px" }}>
                <p>
                  Diplômé en Génie Logiciel (Licence Sciences et Techniques, FST
                  Errachidia), je me spécialise dans l&apos;analyse de données
                  avec de solides bases en développement front-end (React.js) et
                  back-end (SQL, MySQL, MongoDB, Node.js, REST API).
                </p>
                <p>
                  J&apos;exploite aussi l&apos;IA générative au quotidien :
                  prompt engineering avec ChatGPT et Claude, rédactions de
                  prompts structurés pour l&apos;analyse, le code et la
                  production de contenu.
                </p>
                <p>
                  Rigoureux, autonome et adaptable, je recherche un poste pour
                  mettre mes compétences au service de projets{" "}
                  <strong>data-driven</strong> — de la collecte automatisée des
                  données jusqu&apos;au tableau de bord de pilotage.
                </p>
              </div>

              <dl className="stats">
                <div className="stats__item">
                  <dt>Projets techniques</dt>
                  <dd>03</dd>
                </div>
                <div className="stats__item">
                  <dt>Stages pro</dt>
                  <dd>02</dd>
                </div>
                <div className="stats__item">
                  <dt>Technologies</dt>
                  <dd>20+</dd>
                </div>
                <div className="stats__item">
                  <dt>Langues</dt>
                  <dd>03</dd>
                </div>
              </dl>
            </div>

            <aside className="about__right">
              <div className="card-fiche">
                <h3 className="card-fiche__title">Fiche express</h3>
                <ul className="fiche">
                  <li>
                    <span className="label">Diplôme</span>
                    <strong>
                      Licence Sciences et Techniques — Génie Logiciel
                    </strong>
                    <span className="fiche__meta">
                      2023 – 2026 · FST Errachidia, Maroc
                    </span>
                  </li>
                  <li>
                    <span className="label">Baccalauréat</span>
                    <strong>Sciences Physiques</strong>
                    <span className="fiche__meta">
                      2023 · Lycée Bouzroual, Zagora
                    </span>
                  </li>
                  <li>
                    <span className="label">Cours clés</span>
                    <strong>
                      Structures de données · Algorithmique · Bases de données
                      avancées · Statistiques
                    </strong>
                  </li>
                  <li>
                    <span className="label">Langues</span>
                    <strong>Arabe (maternel) · Français (C1) · Anglais (B2)</strong>
                  </li>
                </ul>
              </div>

              <div className="card-courses">
                <span className="label">Formations en cours</span>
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
            </aside>
          </div>
        </div>
      </section>

      {/* 02 COMPÉTENCES */}
      <section className="section section--ink" id="competences">
        <div className="wrap">
          <p className="eyebrow eyebrow--light">
            <span className="eyebrow__num">02</span> Compétences
          </p>
          <h2 className="h2 h2--light">
            Une boîte à outils <em>bâtie sur des projets réels.</em>
          </h2>

          <div className="bento">
            <article className="bento__card bento__card--wide">
              <header className="bento__head">
                <span className="bento__icon" aria-hidden="true">
                  <svg viewBox="0 0 24 24">
                    <path
                      d="M4 20V10M10 20V4M16 20v-7M22 20H2"
                      fill="none"
                      stroke="currentColor"
                      strokeWidth="1.8"
                      strokeLinecap="round"
                    />
                  </svg>
                </span>
                <span className="bento__num">01</span>
              </header>
              <h3>Analyse de données &amp; BI</h3>
              <p>Nettoyer, croiser et raconter — puis mesurer.</p>
              <ul className="tags">
                <li>Python</li>
                <li>Pandas</li>
                <li>NumPy</li>
                <li>ETL</li>
                <li>Data Cleaning</li>
                <li>Matplotlib</li>
                <li>Seaborn</li>
                <li>Statistiques</li>
                <li>Power BI</li>
                <li>Tableau</li>
                <li>Excel avancé</li>
              </ul>
              <div className="sparkline" aria-hidden="true">
                {["34%", "58%", "44%", "76%", "52%", "88%", "64%", "96%"].map(
                  (h, i) => (
                    <span key={i} style={{ height: h }} />
                  )
                )}
              </div>
            </article>

            <article className="bento__card">
              <header className="bento__head">
                <span className="bento__icon" aria-hidden="true">
                  <svg viewBox="0 0 24 24">
                    <ellipse
                      cx="12"
                      cy="6"
                      rx="7"
                      ry="3"
                      fill="none"
                      stroke="currentColor"
                      strokeWidth="1.8"
                    />
                    <path
                      d="M5 6v12c0 1.7 3.1 3 7 3s7-1.3 7-3V6M5 12c0 1.7 3.1 3 7 3s7-1.3 7-3"
                      fill="none"
                      stroke="currentColor"
                      strokeWidth="1.8"
                    />
                  </svg>
                </span>
                <span className="bento__num">02</span>
              </header>
              <h3>Back-end &amp; bases de données</h3>
              <p>Modéliser, servir, exposer.</p>
              <ul className="tags">
                <li>SQL</li>
                <li>MySQL</li>
                <li>MongoDB</li>
                <li>Node.js</li>
                <li>Django</li>
                <li>PHP</li>
                <li>REST API</li>
                <li>Firebase</li>
              </ul>
            </article>

            <article className="bento__card">
              <header className="bento__head">
                <span className="bento__icon" aria-hidden="true">
                  <svg viewBox="0 0 24 24">
                    <path
                      d="M9 18 3 12l6-6M15 6l6 6-6 6"
                      fill="none"
                      stroke="currentColor"
                      strokeWidth="1.8"
                      strokeLinecap="round"
                      strokeLinejoin="round"
                    />
                  </svg>
                </span>
                <span className="bento__num">03</span>
              </header>
              <h3>Front-end &amp; mobile</h3>
              <p>Des interfaces rapides, lisibles, responsive.</p>
              <ul className="tags">
                <li>React.js</li>
                <li>JavaScript</li>
                <li>HTML5</li>
                <li>CSS3</li>
                <li>Flutter</li>
              </ul>
            </article>

            <article className="bento__card bento__card--accent">
              <header className="bento__head">
                <span className="bento__icon" aria-hidden="true">
                  <svg viewBox="0 0 24 24">
                    <path
                      d="M12 3l1.8 5.2L19 10l-5.2 1.8L12 17l-1.8-5.2L5 10l5.2-1.8L12 3zM18 15l.9 2.1L21 18l-2.1.9L18 21l-.9-2.1L15 18l2.1-.9L18 15z"
                      fill="currentColor"
                    />
                  </svg>
                </span>
                <span className="bento__num">04</span>
              </header>
              <h3>IA générative</h3>
              <p>Prompt engineering appliqué à l&apos;analyse, au code et au contenu.</p>
              <ul className="tags">
                <li>ChatGPT</li>
                <li>Claude</li>
                <li>Prompts structurés</li>
                <li>Ollama</li>
                <li>OpenAI</li>
              </ul>
            </article>

            <article className="bento__card">
              <header className="bento__head">
                <span className="bento__icon" aria-hidden="true">
                  <svg viewBox="0 0 24 24">
                    <path
                      d="M9 3v4M15 3v4M4 9h16M5 5h14a1 1 0 0 1 1 1v13a1 1 0 0 1-1 1H5a1 1 0 0 1-1-1V6a1 1 0 0 1 1-1z"
                      fill="none"
                      stroke="currentColor"
                      strokeWidth="1.8"
                      strokeLinecap="round"
                    />
                  </svg>
                </span>
                <span className="bento__num">05</span>
              </header>
              <h3>Outils &amp; automatisation</h3>
              <p>Des pipelines qui tournent sans surveillance.</p>
              <ul className="tags">
                <li>Git</li>
                <li>GitHub Actions</li>
                <li>Docker</li>
                <li>Jupyter</li>
                <li>VS Code</li>
                <li>PyCharm</li>
              </ul>
            </article>

            <article className="bento__card bento__card--lang">
              <header className="bento__head">
                <span className="bento__icon" aria-hidden="true">
                  <svg viewBox="0 0 24 24">
                    <circle
                      cx="12"
                      cy="12"
                      r="9"
                      fill="none"
                      stroke="currentColor"
                      strokeWidth="1.8"
                    />
                    <path
                      d="M3 12h18M12 3c2.5 3 2.5 15 0 18M12 3c-2.5 3-2.5 15 0 18"
                      fill="none"
                      stroke="currentColor"
                      strokeWidth="1.8"
                    />
                  </svg>
                </span>
                <span className="bento__num">06</span>
              </header>
              <h3>Langues</h3>
              <ul className="langs">
                <li>
                  <span>Arabe</span>
                  <span className="langs__dots">
                    <i className="on" />
                    <i className="on" />
                    <i className="on" />
                    <i className="on" />
                    <i className="on" />
                  </span>
                  <em>Maternel</em>
                </li>
                <li>
                  <span>Français</span>
                  <span className="langs__dots">
                    <i className="on" />
                    <i className="on" />
                    <i className="on" />
                    <i className="on" />
                    <i className="on" />
                  </span>
                  <em>C1</em>
                </li>
                <li>
                  <span>Anglais</span>
                  <span className="langs__dots">
                    <i className="on" />
                    <i className="on" />
                    <i className="on" />
                    <i className="on" />
                    <i className="off" />
                  </span>
                  <em>B2</em>
                </li>
              </ul>
            </article>

            <article className="bento__card">
              <header className="bento__head">
                <span className="bento__icon" aria-hidden="true">
                  <svg viewBox="0 0 24 24">
                    <circle
                      cx="12"
                      cy="12"
                      r="9"
                      fill="none"
                      stroke="currentColor"
                      strokeWidth="1.8"
                    />
                    <path
                      d="m15.5 8.5-2 5.5-5.5 2 2-5.5 5.5-2z"
                      fill="currentColor"
                    />
                  </svg>
                </span>
                <span className="bento__num">07</span>
              </header>
              <h3>Méthode de travail</h3>
              <p>
                Rigoureux, autonome et adaptable — du nettoyage à la mise en
                production.
              </p>
              <ul className="tags">
                <li>Rigueur</li>
                <li>Autonomie</li>
                <li>Adaptabilité</li>
                <li>Git &amp; CI</li>
                <li>Documentation</li>
              </ul>
            </article>
          </div>
        </div>
      </section>
    </>
  );
}
