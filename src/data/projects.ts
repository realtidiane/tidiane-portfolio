/**
 * Projets du portfolio : UN SEUL fichier a modifier pour ajouter ou mettre a
 * jour un projet (carte de l'accueil, page /projets et page /projets/<slug>).
 *
 * Regles
 * - Ne rien inventer. Une information manquante s'ecrit avec todo("...") :
 *   elle n'apparait pas sur le site en production, mais reste visible ici
 *   (et, en developpement, dans un encadre pointille sur la page du projet).
 *   Pour lister ce qui manque : rechercher "todo(" dans ce fichier.
 * - Un lien vide ou absent n'affiche pas de bouton : jamais de lien mort.
 * - Captures : deposer les fichiers dans public/projets/<slug>/ (WebP
 *   conseille, 1600 px de large maximum) puis remplacer CAPTURE_A_VENIR par
 *   "/projets/<slug>/nom-du-fichier.webp".
 * - Rapport : voir README.md, section "Rapports" (PDF dans public/rapports/
 *   ou lien Google Drive / Google Docs partage en lecture).
 */

export type Project = {
  slug: string;
  titre: string;
  categorie: string; // ex. "Securite defensive"
  resume: string; // 1 phrase pour la carte
  probleme: string; // le besoin de depart
  role: string; // ce que J'AI fait, concretement
  stack: string[];
  resultats: string[]; // chiffres si possible (ex. "12 regles de detection testees")
  captures: { src: string; legende: string }[]; // vraies captures d'ecran
  liens: {
    github?: string;
    demo?: string; // vide si hors ligne
    video?: string; // demo YouTube ou Loom, si pas de demo en ligne
    rapport?: string; // PDF (/rapports/...) ou lien Google Drive / Docs
  };
  statut?: "en ligne" | "démo hors ligne" | "en cours";
  /** Visuel de la carte en attendant une vraie capture (illustration). */
  couverture?: string;
};

/** Image neutre affichee tant qu'une capture n'a pas ete fournie. */
export const CAPTURE_A_VENIR = "/projets/capture-a-venir.svg";

/**
 * Informations a fournir, par projet et par champ. Affichees en
 * developpement seulement, dans l'encadre "A completer" de la page projet.
 */
export const todosParProjet: Record<string, Record<string, string>> = {};

/** Marque une information a fournir : vide sur le site, visible ici. */
const todo = (slug: string, champ: string, aFournir: string): string => {
  (todosParProjet[slug] ??= {})[champ] = aFournir;
  return "";
};

export const projects: Project[] = [
  {
    slug: "aria",
    titre: "Aria",
    categorie: "Intelligence artificielle · Sécurité",
    resume: "Application d'audit de sécurité assistée par l'IA.",
    probleme: todo("aria", "probleme", "Décrire le besoin de départ (pour qui, quel problème)."),
    role: todo("aria", "role", "Décrire ce que j'ai fait concrètement (back-end, interface, modèle, tests…)."),
    stack: ["Python", "FastAPI", "React"],
    resultats: [
      todo("aria", "resultats", "Ajouter 1 à 3 résultats, chiffrés si possible."),
    ].filter(Boolean),
    captures: [
      {
        src: CAPTURE_A_VENIR,
        legende: todo("aria", "captures", "Fournir 2 ou 3 captures réelles dans public/projets/aria/."),
      },
    ],
    liens: {
      github: todo("aria", "github", "Lien GitHub du dépôt Aria (à fournir)."),
      // demo : la démo aria.deadsec.tech est hors ligne depuis la fin du VPS.
    },
    statut: "démo hors ligne",
    couverture: "/images/aria.webp",
  },
  {
    slug: "senegram",
    titre: "Senegram",
    categorie: "Réseau social · Communication",
    resume:
      "Plateforme de communication et de réseau social : messagerie en temps réel, partage de contenu et profils utilisateurs.",
    probleme: todo("senegram", "probleme", "Décrire le besoin de départ (pour qui, quel problème)."),
    role: todo("senegram", "role", "Décrire ce que j'ai fait concrètement."),
    stack: ["React", "Node.js", "Python", "WebSocket", "MongoDB"],
    resultats: [
      todo("senegram", "resultats", "Ajouter 1 à 3 résultats, chiffrés si possible."),
    ].filter(Boolean),
    captures: [
      {
        src: CAPTURE_A_VENIR,
        legende: todo("senegram", "captures", "Fournir 2 ou 3 captures réelles dans public/projets/senegram/."),
      },
    ],
    liens: {
      github: "https://github.com/realtidiane/senegram",
      // demo : senegram.deadsec.tech est hors ligne depuis la fin du VPS.
      video: todo("senegram", "video", "Optionnel : vidéo de démo (YouTube ou Loom)."),
    },
    statut: "démo hors ligne",
    couverture: "/images/senegram.webp",
  },
  {
    slug: "infrastructure-virtualisee",
    titre: "Infrastructure virtualisée",
    categorie: "DevOps · Virtualisation",
    resume:
      "Infrastructure virtualisée avec Proxmox, Ceph et OpenStack, automatisée avec Ansible.",
    probleme: todo("infrastructure-virtualisee", "probleme", "Décrire le contexte (projet de formation, lab personnel…) et l'objectif."),
    role: todo("infrastructure-virtualisee", "role", "Décrire ce que j'ai mis en place concrètement."),
    stack: ["Proxmox", "Ceph", "OpenStack", "Ansible", "Linux", "Docker"],
    resultats: [
      todo("infrastructure-virtualisee", "resultats", "Ajouter 1 à 3 résultats (ex. nombre de nœuds, tests de bascule)."),
    ].filter(Boolean),
    captures: [
      {
        src: CAPTURE_A_VENIR,
        legende: todo("infrastructure-virtualisee", "captures", "Fournir des captures réelles dans public/projets/infrastructure-virtualisee/."),
      },
    ],
    liens: {
      rapport: todo("infrastructure-virtualisee", "rapport", "Rapport d'infrastructure (PDF ou lien Google Drive) à fournir."),
    },
    couverture: "/images/virtualization.webp",
  },
  {
    slug: "supervision-blue-team",
    titre: "Supervision et Blue Team",
    categorie: "Sécurité défensive",
    resume:
      "Détection et réponse aux incidents avec Wazuh, règles YARA et analyse mémoire avec Volatility.",
    probleme: todo("supervision-blue-team", "probleme", "Décrire le contexte et l'objectif."),
    role: todo("supervision-blue-team", "role", "Décrire ce que j'ai fait concrètement (règles écrites, scénarios testés…)."),
    stack: ["Wazuh", "YARA", "Volatility", "IDS/IPS", "VPN", "TLS", "WAF", "Linux"],
    resultats: [
      todo("supervision-blue-team", "resultats", "Ajouter 1 à 3 résultats (ex. nombre de règles de détection testées)."),
    ].filter(Boolean),
    captures: [
      {
        src: CAPTURE_A_VENIR,
        legende: todo("supervision-blue-team", "captures", "Fournir des captures réelles dans public/projets/supervision-blue-team/."),
      },
    ],
    liens: {
      rapport: todo("supervision-blue-team", "rapport", "Rapport (PDF ou lien Google Drive) à fournir."),
    },
    couverture: "/images/blue-team.webp",
  },
];

export const getProject = (slug: string | undefined) =>
  projects.find((project) => project.slug === slug);

/** Liens a afficher : uniquement ceux qui existent. */
export const projectLinks = (project: Project) =>
  [
    { key: "github", label: "GitHub", href: project.liens.github },
    { key: "demo", label: "Démo", href: project.liens.demo },
    { key: "video", label: "Vidéo", href: project.liens.video },
    { key: "rapport", label: "Rapport", href: project.liens.rapport },
  ].filter((link): link is { key: string; label: string; href: string } =>
    Boolean(link.href && link.href.trim())
  );

/** Image de la carte : premiere vraie capture, sinon l'illustration. */
export const projectCover = (project: Project) =>
  project.captures.find((c) => c.src && c.src !== CAPTURE_A_VENIR)?.src ||
  project.couverture ||
  CAPTURE_A_VENIR;
