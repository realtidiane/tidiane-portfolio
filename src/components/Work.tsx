import "./styles/Work.css";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import { useEffect } from "react";
import { Link } from "react-router-dom";
import { projects, projectCover } from "../data/projects";
import ProjectLinks, { ProjectStatus } from "./ProjectLinks";

gsap.registerPlugin(ScrollTrigger);

const Work = () => {
  useEffect(() => {
    // Disable pinning on mobile to allow scrolling
    if (window.innerWidth <= 768) return;

    let translateX: number = 0;

    function setTranslateX() {
      const box = document.getElementsByClassName("work-box");
      if (box.length === 0) return;
      const rectLeft = document
        .querySelector(".work-container")!
        .getBoundingClientRect().left;
      const rect = box[0].getBoundingClientRect();
      const parentWidth = box[0].parentElement!.getBoundingClientRect().width;
      let padding: number =
        parseInt(window.getComputedStyle(box[0]).padding) / 2;
      translateX = rect.width * box.length - (rectLeft + parentWidth) + padding;
    }

    setTranslateX();

    let timeline = gsap.timeline({
      scrollTrigger: {
        trigger: ".work-section",
        start: "top top",
        end: `+=${translateX}`,
        scrub: 1,
        pin: true,
        pinSpacing: true,
        anticipatePin: 1,
        id: "work",
        invalidateOnRefresh: true,
      },
    });

    timeline.to(".work-flex", {
      x: -translateX,
      ease: "none",
    });

    // Refresh ScrollTrigger after layout settles
    ScrollTrigger.refresh();

    // Clean up
    return () => {
      timeline.kill();
      ScrollTrigger.getById("work")?.kill();
    };
  }, []);
  return (
    <section className="work-section" id="work" aria-labelledby="work-title">
      <div className="work-container section-container">
        <h2 id="work-title">Projets</h2>
        <ul className="work-flex">
          {projects.slice(0, 5).map((project, index) => (
            <li className="work-box" key={project.slug}>
              <div className="work-info">
                <div className="work-title">
                  <p className="work-number" aria-hidden="true">
                    {String(index + 1).padStart(2, "0")}
                  </p>
                  <div>
                    <h3>
                      <Link to={`/projets/${project.slug}`} data-cursor="disable">
                        {project.titre}
                      </Link>
                    </h3>
                    <p>{project.categorie}</p>
                  </div>
                </div>
                <ProjectStatus statut={project.statut} />
                <p className="work-summary">{project.resume}</p>
                <h4>Outils</h4>
                <p>{project.stack.join(", ")}</p>
                <div className="work-actions">
                  <Link
                    to={`/projets/${project.slug}`}
                    className="project-link project-link-primary"
                    data-cursor="disable"
                  >
                    Voir le projet
                  </Link>
                  <ProjectLinks project={project} compact />
                </div>
              </div>
              <div className="work-image">
                <Link
                  className="work-image-in"
                  to={`/projets/${project.slug}`}
                  tabIndex={-1}
                  aria-hidden="true"
                  data-cursor="disable"
                >
                  <img
                    src={projectCover(project)}
                    alt=""
                    loading="lazy"
                    decoding="async"
                    width={1200}
                    height={630}
                  />
                </Link>
              </div>
            </li>
          ))}
          <li className="work-box work-box-cta">
            <div className="see-all-works">
              <h3>Tous les projets</h3>
              <p>Études de cas, captures et rapports.</p>
              <Link to="/projets" className="see-all-btn" data-cursor="disable">
                Voir tous les projets →
              </Link>
            </div>
          </li>
        </ul>
      </div>
    </section>
  );
};

export default Work;
