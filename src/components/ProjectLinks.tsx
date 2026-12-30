import { FaGithub } from "react-icons/fa6";
import { MdOpenInNew, MdPlayCircleOutline, MdDescription, MdArticle } from "react-icons/md";
import { Project, projectLinks } from "../data/projects";
import "./styles/ProjectLinks.css";

const ICONS: Record<string, JSX.Element> = {
  github: <FaGithub aria-hidden="true" />,
  demo: <MdOpenInNew aria-hidden="true" />,
  video: <MdPlayCircleOutline aria-hidden="true" />,
  rapport: <MdDescription aria-hidden="true" />,
  article: <MdArticle aria-hidden="true" />,
};

/**
 * Boutons GitHub / Demo / Video / Rapport / Article : seuls ceux dont le lien existe
 * sont affiches. Jamais de lien mort.
 */
const ProjectLinks = ({ project, compact = false }: { project: Project; compact?: boolean }) => {
  const links = projectLinks(project);
  if (!links.length) return null;
  return (
    <div className={`project-links ${compact ? "is-compact" : ""}`}>
      {links.map((link) => (
        <a
          key={link.key}
          className={`project-link project-link-${link.key}`}
          href={link.href}
          target="_blank"
          rel="noopener noreferrer"
          aria-label={`${link.label} du projet ${project.titre} (nouvel onglet)`}
          data-cursor="disable"
        >
          {ICONS[link.key]}
          <span>{link.label}</span>
        </a>
      ))}
    </div>
  );
};

export const ProjectStatus = ({ statut }: { statut?: Project["statut"] }) =>
  statut ? (
    <span className={`project-status project-status-${statut.replace(/\s+/g, "-").normalize("NFD").replace(/[̀-ͯ]/g, "")}`}>
      {statut}
    </span>
  ) : null;

export default ProjectLinks;
