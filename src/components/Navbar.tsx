import { useEffect, useState } from "react";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import HoverLinks from "./HoverLinks";
import { gsap } from "gsap";
import Lenis from "lenis";
import "./styles/Navbar.css";
import { prefersReducedMotion } from "../utils/motion";
import { config } from "../config";

gsap.registerPlugin(ScrollTrigger);
export let lenis: Lenis | null = null;

const NAV_LINKS = [
  { href: "#about", label: "À PROPOS" },
  { href: "#work", label: "PROJETS" },
  { href: "#contact", label: "CONTACT" },
];

const Navbar = () => {
  const [menuOpen, setMenuOpen] = useState(false);

  // Menu mobile : Echap le ferme.
  useEffect(() => {
    if (!menuOpen) return;
    const onKey = (event: KeyboardEvent) => {
      if (event.key === "Escape") setMenuOpen(false);
    };
    document.addEventListener("keydown", onKey);
    return () => document.removeEventListener("keydown", onKey);
  }, [menuOpen]);

  useEffect(() => {
    // Initialize Lenis smooth scroll
    lenis = new Lenis({
      duration: 1.7,
      easing: (t) => Math.min(1, 1.001 - Math.pow(2, -10 * t)),
      orientation: "vertical",
      gestureOrientation: "vertical",
      // Animations reduites : defilement natif, sans inertie.
      smoothWheel: !prefersReducedMotion(),
      wheelMultiplier: 1.7,
      touchMultiplier: 2,
      infinite: false,
    });

    // Start paused
    lenis.stop();

    // Handle smooth scroll animation frame
    function raf(time: number) {
      lenis?.raf(time);
      requestAnimationFrame(raf);
    }
    requestAnimationFrame(raf);

    // Handle navigation links
    let links = document.querySelectorAll(
      // Seulement les sections de la page : le CV et le blog sont de vrais liens.
      ".header .nav-links a[data-href]"
    );
    links.forEach((elem) => {
      let element = elem as HTMLAnchorElement;
      element.addEventListener("click", (e) => {
        if (window.innerWidth > 1024) {
          e.preventDefault();
          let elem = e.currentTarget as HTMLAnchorElement;
          let section = elem.getAttribute("data-href");
          if (section && lenis) {
            const target = document.querySelector(section) as HTMLElement;
            if (target) {
              lenis.scrollTo(target, {
                offset: 0,
                duration: 1.5,
              });
            }
          }
        }
      });
    });

    // Handle resize
    window.addEventListener("resize", () => {
      lenis?.resize();
    });

    return () => {
      lenis?.destroy();
    };
  }, []);
  return (
    <>
      <header className="header">
        <a href="/#" className="navbar-title" data-cursor="disable">
          Tidiane SY
        </a>
        <button
          type="button"
          className="nav-toggle"
          aria-expanded={menuOpen}
          aria-controls="nav-links"
          aria-label={menuOpen ? "Fermer le menu" : "Ouvrir le menu"}
          onClick={() => setMenuOpen((open) => !open)}
          data-cursor="disable"
        >
          <span aria-hidden="true">{menuOpen ? "✕" : "☰"}</span>
        </button>
        <nav aria-label="Navigation principale">
          <ul
            id="nav-links"
            className={`nav-links ${menuOpen ? "is-open" : ""}`}
          >
            {NAV_LINKS.map((link) => (
              <li key={link.href}>
                <a
                  data-href={link.href}
                  href={link.href}
                  onClick={() => setMenuOpen(false)}
                >
                  <HoverLinks text={link.label} />
                </a>
              </li>
            ))}
            {config.contact.blog && (
              <li>
                <a href={config.contact.blog} onClick={() => setMenuOpen(false)}>
                  <HoverLinks text="BLOG" />
                </a>
              </li>
            )}
            <li>
              <a
                href={config.cv}
                className="nav-cv"
                target="_blank"
                rel="noopener noreferrer"
                aria-label="CV (PDF, nouvel onglet)"
                onClick={() => setMenuOpen(false)}
              >
                <HoverLinks text="CV" />
              </a>
            </li>
          </ul>
        </nav>
      </header>

      <div className="landing-circle1"></div>
      <div className="landing-circle2"></div>
      <div className="nav-fade"></div>
    </>
  );
};

export default Navbar;