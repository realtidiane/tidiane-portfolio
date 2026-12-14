import "./styles/TechStackNew.css";
import { toolCategories } from "../data/tools";

const FALLBACK_ICON =
  "https://api.iconify.design/mdi/shield-bug-outline.svg?color=%23c2a4ff";

/**
 * "Outils utilises" : les outils que j'ai deja utilises, groupes par
 * categorie. Pas de liens vers les sites officiels (ils faisaient quitter
 * le site). Sur telephone, chaque categorie defile horizontalement.
 */
const TechStackNew = () => {
  return (
    <section className="techstack-new" aria-labelledby="tools-title">
      <div className="techstack-content">
        <h2 id="tools-title">Outils utilisés</h2>
        <p className="techstack-intro">
          Les outils avec lesquels j'ai travaillé, en formation, en stage ou
          sur mes projets.
        </p>

        <div className="techstack-groups">
          {toolCategories.map((category) => (
            <div className="techstack-group" key={category.title}>
              <h3>{category.title}</h3>
              <ul
                className="techstack-row"
                aria-label={category.title}
                tabIndex={0}
                data-lenis-prevent-horizontal
              >
                {category.tools.map((tool) => (
                  <li key={tool.name} className="techstack-item">
                    <img
                      src={tool.icon}
                      alt=""
                      width={32}
                      height={32}
                      loading="lazy"
                      decoding="async"
                      onError={(e) => {
                        e.currentTarget.src = FALLBACK_ICON;
                      }}
                    />
                    <span>{tool.name}</span>
                  </li>
                ))}
              </ul>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default TechStackNew;
