import { useEffect } from "react";
import { Link } from "react-router-dom";
import { projects, projectCover } from "../data/projects";
import { reports } from "../data/reports";
import ProjectLinks, { ProjectStatus } from "../components/ProjectLinks";
import "./Projects.css";

const TYPE_LABEL: Record<string, string> = {
  pentest: "Test d'intrusion",
  audit: "Audit",
  infrastructure: "Infrastructure",
  autre: "Rapport",
};

/** Page "Projets" : tous les projets en grille, puis les rapports publies. */
const Projects = () => {
  useEffect(() => {
    document.title = "Projets — Tidiane SY";
    window.scrollTo(0, 0);
  }, []);

  return (
    <main className="projects-page">
      <nav className="projects-nav" aria-label="Fil d'Ariane">
        <Link to="/" className="back-button" data-cursor="disable">
          ← Accueil
        </Link>
      </nav>
      <header className="projects-header">
        <h1>Projets</h1>
        <p>Tous mes projets</p>
      </header>

      <ul className="projects-grid">
        {projects.map((project, index) => (
          <li className="project-card" key={project.slug}>
            <div className="project-card-image">
              <img
                src={projectCover(project)}
                alt=""
                loading="lazy"
                decoding="async"
                width={1200}
                height={630}
              />
              <span className="project-card-number" aria-hidden="true">
                {String(index + 1).padStart(2, "0")}
              </span>
            </div>
            <div className="project-card-info">
              <p className="project-card-category">{project.categorie}</p>
              <h2>
                <Link
                  to={`/projets/${project.slug}`}
                  className="project-card-link"
                  data-cursor="disable"
                >
                  {project.titre}
                </Link>
              </h2>
              <ProjectStatus statut={project.statut} />
              <p className="project-card-summary">{project.resume}</p>
              <p className="project-card-stack">{project.stack.join(" · ")}</p>
              <ProjectLinks project={project} compact />
            </div>
          </li>
        ))}
      </ul>

      {reports.length > 0 && (
        <section className="reports" aria-labelledby="reports-title">
          <h2 id="reports-title">Rapports</h2>
          <ul className="reports-list">
            {reports.map((report) => (
              <li key={report.lien} className="report-item">
                <div>
                  <h3>{report.titre}</h3>
                  <p>
                    {TYPE_LABEL[report.type] ?? report.type} · {report.date}
                  </p>
                </div>
                <a
                  href={report.lien}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="project-link"
                  data-cursor="disable"
                >
                  Ouvrir le rapport
                </a>
              </li>
            ))}
          </ul>
        </section>
      )}
    </main>
  );
};

export default Projects;
