import { useEffect } from "react";
import { Link, Navigate, useParams } from "react-router-dom";
import {
  CAPTURE_A_VENIR,
  getProject,
  todosParProjet,
} from "../data/projects";
import ProjectLinks, { ProjectStatus } from "../components/ProjectLinks";
import { isGoogleLink, toGooglePreview } from "../utils/reportLinks";
import "./Projects.css";

/** Etude de cas d'un projet : /projets/:slug */
const ProjectPage = () => {
  const { slug } = useParams();
  const project = getProject(slug);

  useEffect(() => {
    if (project) document.title = `${project.titre} — Projets — Tidiane SY`;
    window.scrollTo(0, 0);
  }, [project]);

  if (!project) return <Navigate to="/projets" replace />;

  const rapport = project.liens.rapport?.trim();
  const preview = rapport && isGoogleLink(rapport) ? toGooglePreview(rapport) : null;
  const todos = import.meta.env.DEV ? todosParProjet[project.slug] : undefined;

  return (
    <main className="projects-page project-page">
      <nav className="projects-nav" aria-label="Fil d'Ariane">
        <Link to="/" className="back-button" data-cursor="disable">
          ← Accueil
        </Link>
        <Link to="/projets" className="back-button" data-cursor="disable">
          ← Tous les projets
        </Link>
      </nav>

      <article className="project-article">
        <header className="project-hero">
          <p className="project-card-category">{project.categorie}</p>
          <h1>{project.titre}</h1>
          <ProjectStatus statut={project.statut} />
          <p className="project-lead">{project.resume}</p>
          <ProjectLinks project={project} />
        </header>

        {todos && Object.keys(todos).length > 0 && (
          <aside className="project-todo" aria-label="À compléter">
            <strong>À compléter (visible en développement uniquement)</strong>
            <ul>
              {Object.entries(todos).map(([champ, texte]) => (
                <li key={champ}>
                  <code>{champ}</code> : {texte}
                </li>
              ))}
            </ul>
          </aside>
        )}

        {project.probleme && (
          <section className="project-block">
            <h2>Le besoin</h2>
            <p>{project.probleme}</p>
          </section>
        )}

        {project.role && (
          <section className="project-block">
            <h2>Ce que j'ai fait</h2>
            <p>{project.role}</p>
          </section>
        )}

        <section className="project-block">
          <h2>Outils</h2>
          <ul className="project-stack">
            {project.stack.map((tool) => (
              <li key={tool}>{tool}</li>
            ))}
          </ul>
        </section>

        {project.resultats.length > 0 && (
          <section className="project-block">
            <h2>Résultats</h2>
            <ul className="project-results">
              {project.resultats.map((resultat) => (
                <li key={resultat}>{resultat}</li>
              ))}
            </ul>
          </section>
        )}

        {project.captures.length > 0 && (
          <section className="project-block">
            <h2>Captures</h2>
            <div className="project-captures">
              {project.captures.map((capture, index) => {
                const enAttente = capture.src === CAPTURE_A_VENIR;
                return (
                  <figure key={`${capture.src}-${index}`}>
                    <img
                      src={capture.src}
                      alt={
                        enAttente
                          ? "Capture à venir"
                          : capture.legende || `Capture ${index + 1} du projet ${project.titre}`
                      }
                      loading="lazy"
                      decoding="async"
                    />
                    {capture.legende && <figcaption>{capture.legende}</figcaption>}
                  </figure>
                );
              })}
            </div>
          </section>
        )}

        {rapport && (
          <section className="project-block">
            <h2>Rapport</h2>
            {preview && (
              <div className="project-report-frame">
                <iframe
                  src={preview}
                  title={`Rapport du projet ${project.titre}`}
                  loading="lazy"
                  allow="autoplay"
                ></iframe>
              </div>
            )}
            <a
              href={rapport}
              target="_blank"
              rel="noopener noreferrer"
              className="project-link project-link-primary"
              data-cursor="disable"
            >
              Ouvrir le rapport
            </a>
          </section>
        )}
      </article>
    </main>
  );
};

export default ProjectPage;
