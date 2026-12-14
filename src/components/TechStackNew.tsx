import { useEffect, useRef } from "react";
import "./styles/TechStackNew.css";
import { toolRows } from "../data/tools";
import { prefersReducedMotion } from "../utils/motion";

const FALLBACK_ICON =
  "https://api.iconify.design/mdi/shield-bug-outline.svg?color=%23c2a4ff";

/**
 * "Outils utilises" : pyramide inversee d'icones sur fond video.
 * Pas de liens vers les sites officiels (ils faisaient quitter le site).
 * La video ne se charge et ne joue que lorsque la section est a l'ecran.
 */
const TechStackNew = () => {
  const videoRef = useRef<HTMLVideoElement>(null);

  useEffect(() => {
    const video = videoRef.current;
    if (!video || prefersReducedMotion()) return;
    const observer = new IntersectionObserver(
      ([entry]) => {
        if (entry.isIntersecting) {
          video.play().catch(() => undefined);
        } else {
          video.pause();
        }
      },
      { rootMargin: "200px 0px" }
    );
    observer.observe(video);
    return () => observer.disconnect();
  }, []);

  return (
    <section className="techstack-new" aria-labelledby="tools-title">
      <div className="techstack-video-container" aria-hidden="true">
        <video
          ref={videoRef}
          loop
          muted
          playsInline
          preload="none"
          className="techstack-video"
          src="/video/video.webm"
        />
        <div className="techstack-overlay"></div>
      </div>

      <div className="techstack-content">
        <h2 id="tools-title">Outils utilisés</h2>
        <p className="techstack-intro">
          Les outils avec lesquels j'ai travaillé, en formation, en stage ou
          sur mes projets.
        </p>

        <ul className="techstack-pyramid">
          {toolRows.map((row, rowIndex) => (
            <li key={rowIndex} className="techstack-row-wrap">
              <ul className="techstack-row">
                {row.map((tool) => (
                  <li key={tool.name} className="techstack-item" title={tool.name}>
                    <img
                      src={tool.icon}
                      alt=""
                      width={30}
                      height={30}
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
            </li>
          ))}
        </ul>
      </div>
    </section>
  );
};

export default TechStackNew;
