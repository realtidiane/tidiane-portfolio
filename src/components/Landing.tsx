import { PropsWithChildren } from "react";
import "./styles/Landing.css";
import { config } from "../config";
import { lenis } from "./Navbar";

const Landing = ({ children }: PropsWithChildren) => {
  const nameParts = config.developer.fullName.split(" ");
  const firstName = nameParts[0] || config.developer.name;
  const lastName = nameParts.slice(1).join(" ") || "";

  return (
    <>
      <div className="landing-section" id="landingDiv">
        <div className="landing-container">
          <div className="landing-intro">
            <h2>Hello! Je suis</h2>
            <h1>
              {firstName.toUpperCase()}
              {' '}
              <br />
              {lastName && <span>{lastName.toUpperCase()}</span>}
            </h1>
            <div className="landing-actions">
              <a
                href="#work"
                className="landing-btn landing-btn-primary"
                data-cursor="disable"
                onClick={(event) => {
                  // Sur ordinateur, le defilement est gere par Lenis.
                  const target = document.querySelector("#work") as HTMLElement | null;
                  if (lenis && target && window.innerWidth > 1024) {
                    event.preventDefault();
                    lenis.scrollTo(target, { duration: 1.5 });
                  }
                }}
              >
                Voir mes projets
              </a>
              <a
                href={config.cv}
                className="landing-btn landing-btn-secondary"
                download
                data-cursor="disable"
              >
                Télécharger le CV
              </a>
            </div>
          </div>
          <div className="landing-info">
            <h3></h3>
            <h2 className="landing-info-h2">
              <div className="landing-h2-1">Cybersécurité</div>
            </h2>
            <h2>
              <div className="landing-h2-info">Développeur Fullstack</div>
            </h2>
          </div>
        </div>
        {children}
      </div>
    </>
  );
};

export default Landing;