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
    article?: string; // article du blog sur ce projet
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

// Contenu repris du CV (public/CV_Cheikh_Ahmed_Tidiane_SY.pdf). Rien d'autre.
const capture = (slug: string) => ({
  src: CAPTURE_A_VENIR,
  legende: todo(slug, "captures", `Fournir 2 ou 3 captures réelles dans public/projets/${slug}/.`),
});

export const projects: Project[] = [
  {
    // Ajouté à ma demande en décembre 2026, contenu tiré du dépôt GitHub.
    slug: "signaliic",
    titre: "SignalIIC",
    categorie: "Développement · Sécurité",
    resume: "Plateforme de déclaration des incidents de cybersécurité qui fait respecter le délai légal de 24 heures.",
    probleme:
      "La loi n° 2026-20 impose aux exploitants d'infrastructures d'information critiques de déclarer sans délai un incident grave et d'en transmettre les informations sous 24 heures. Par courriel et par téléphone, les déclarations arrivent incomplètes, personne ne suit le délai et rien ne prouve qui a validé quoi.",
    role:
      "Conception et réalisation de l'application complète : assistant de déclaration en 6 étapes, circuit de validation par le RSSI, compte à rebours de 24 heures avec rappels et escalade, export PDF du dossier et tableau de bord. Sécurité prise en compte dès la conception : modèle de menaces STRIDE, traçabilité OWASP ASVS niveau 2, double authentification obligatoire, cloisonnement entre organisations et journal d'audit chaîné. Déploiement en conteneurs Docker durcis.",
    stack: ["React", "TypeScript", "Tailwind CSS", "Python", "FastAPI", "PostgreSQL", "Docker", "nginx", "ClamAV"],
    resultats: [
      "90 tests automatisés, dont le cloisonnement entre organisations vérifié sur toutes les routes et pour chaque rôle",
      "Rappels à H+4, H+12 et H+20, escalade vers le RSSI et alerte de dépassement, testés avec une horloge simulée",
      "Journal d'audit chaîné (HMAC-SHA256) avec export signé (Ed25519) qui révèle toute altération",
      "Pièces jointes vérifiées sur leur contenu réel, analysées par ClamAV et chiffrées (AES-256-GCM)",
    ],
    captures: [
      { src: "/projets/signaliic/tableau-de-bord.webp", legende: "Tableau de bord : incidents, gravité, statuts et échéances à traiter" },
      { src: "/projets/signaliic/assistant-declaration.webp", legende: "Assistant de déclaration : récapitulatif avant l'envoi au RSSI" },
      { src: "/projets/signaliic/fiche-incident.webp", legende: "Fiche d'un incident transmis au CERT dans le délai, avec son historique" },
      { src: "/projets/signaliic/journal-audit.webp", legende: "Journal d'audit : chaque entrée est liée à la précédente par son empreinte" },
      { src: "/projets/signaliic/mode-sombre.webp", legende: "Tableau de bord en mode sombre" },
    ],
    liens: {
      github: "https://github.com/realtidiane/SIGNALIIC",
      article: "https://tidiane-blog.vercel.app/articles/signaliic-declarer-un-incident/",
    },
    statut: "démo hors ligne",
  },
  {
    // Ajouté à ma demande en décembre 2026, contenu tiré du dépôt GitHub.
    slug: "simguard",
    titre: "SIMGUARD AI",
    categorie: "Télécoms · Intelligence artificielle",
    resume: "Détection des SIM box qui détournent les appels internationaux, à partir des journaux d'appels.",
    probleme:
      "Une SIM box fait passer des appels internationaux pour des appels locaux : l'opérateur perd la taxe de terminaison et la qualité des appels se dégrade. Ces boîtiers se cachent parmi des millions d'enregistrements d'appels (CDR), et un signalement à tort pénalise un client honnête, comme un centre d'appels.",
    role:
      "Conception et réalisation de la plateforme pour un opérateur fictif : génération de 50 000 abonnés et de 6,7 millions de CDR synthétiques, 20 indicateurs quotidiens par SIM, règles métier configurables, Isolation Forest et modèle supervisé calibré, combinés en un score expliqué par SHAP. Interface d'investigation pour les analystes, import de CDR au format CSV et rapport PDF. Numéros et IMEI pseudonymisés dès l'entrée ; la plateforme alerte mais ne coupe jamais une ligne.",
    stack: ["Python", "FastAPI", "PostgreSQL", "scikit-learn", "SHAP", "pandas", "React", "TypeScript", "Tailwind CSS", "Docker"],
    resultats: [
      "Sur 50 000 abonnés synthétiques : 99 % des SIM box du jeu de test détectées, avec 88 % de précision",
      "Données découpées par groupe de terminaux : aucun boîtier n'est à la fois appris et évalué",
      "Un modèle trop faible n'est jamais activé : l'ancien reste en service et les alertes sont conservées",
      "Au moins trois raisons lisibles par alerte, et 38 tests automatisés, dont l'absence de tout numéro en clair",
    ],
    captures: [
      { src: "/projets/simguard/tableau-de-bord.webp", legende: "Tableau de bord : SIM suspectes, alertes critiques et taux de détection mesuré" },
      { src: "/projets/simguard/alertes.webp", legende: "Alertes triées par score, avec niveau de risque et décision de l'analyste" },
      { src: "/projets/simguard/fiche-sim.webp", legende: "Fiche SIM : score par détecteur, raisons lisibles et règles déclenchées" },
      { src: "/projets/simguard/modeles.webp", legende: "Supervision des modèles : précision, rappel et faux positifs par jour" },
      { src: "/projets/simguard/investigations.webp", legende: "Historique des décisions des analystes, qui servent au réentraînement" },
    ],
    liens: {
      github: "https://github.com/realtidiane/SIMGUARD",
      article: "https://tidiane-blog.vercel.app/articles/simguard-reperer-les-sim-box/",
    },
    statut: "démo hors ligne",
  },
  {
    // Ajouté à ma demande en décembre 2026, contenu tiré du dépôt GitHub.
    slug: "ren-ussd-sms",
    titre: "REN · Paiement USSD et SMS",
    categorie: "Télécoms · Développement",
    resume: "Paiement des factures d'eau par USSD (*123#) et mobile money, avec SMS de confirmation et rapprochement journalier.",
    probleme:
      "Payer sa facture d'eau avec n'importe quel téléphone, sans se déplacer au guichet. Le paiement par USSD et mobile money doit pourtant résister aux coupures du réseau et aux réponses en retard ou en double du fournisseur, sans jamais perdre un paiement ni débiter deux fois la même facture.",
    role:
      "Conception et réalisation de la plateforme pour une régie des eaux fictive : menu USSD *123# en français et en wolof (paiement en 5 écrans au plus, reprise après une coupure), fournisseur mobile money simulé en HTTP réel avec webhooks signés, machine à états et idempotence imposées par la base de données, SMS de confirmation par file d'attente, rapprochement journalier et back-office en trois rôles. Paiements, SMS et opérateurs sont simulés.",
    stack: ["NestJS", "TypeScript", "Prisma", "PostgreSQL", "Redis", "React", "Tailwind CSS", "Docker", "nginx", "k6"],
    resultats: [
      "200 sessions USSD simultanées (k6) : 0 % d'erreur, écran final de paiement en 244 ms (p95) et aucun double paiement au contrôle SQL",
      "10 requêtes de paiement identiques envoyées en parallèle donnent un seul paiement, garanti par la base",
      "Rapprochement automatique chaque soir : 7 types d'écarts avec le relevé du fournisseur, classés par gravité",
      "57 tests automatisés, dont 42 de bout en bout avec PostgreSQL et Redis réels",
    ],
    captures: [
      { src: "/projets/ren-ussd-sms/simulateur-ussd.webp", legende: "Simulateur USSD : paiement d'une facture par Wave, de l'identification au reçu" },
      { src: "/projets/ren-ussd-sms/tableau-de-bord.webp", legende: "Tableau de bord : encaissements, taux de réussite, paiements par jour et par opérateur" },
      { src: "/projets/ren-ussd-sms/detail-paiement.webp", legende: "Détail d'un paiement : machine à états, historique des événements et SMS envoyé" },
      { src: "/projets/ren-ussd-sms/rapprochement.webp", legende: "Rapprochement journalier avec le relevé du fournisseur mobile money" },
      { src: "/projets/ren-ussd-sms/centre-de-simulation.webp", legende: "Centre de simulation : dix demandes identiques envoyées ensemble, un seul paiement créé" },
    ],
    liens: {
      github: "https://github.com/realtidiane/ren-ussd-sms",
      article: "https://tidiane-blog.vercel.app/articles/ren-payer-sans-double-paiement/",
    },
    statut: "démo hors ligne",
  },
  {
    // Ajouté à ma demande en décembre 2026, contenu tiré du dépôt GitHub.
    slug: "bouclier",
    titre: "Bouclier · Anti-arnaques Mobile Money",
    categorie: "Cybersécurité · Intelligence artificielle",
    resume: "Assistant anti-arnaques Mobile Money en français : il analyse un message ou un lien et explique le risque.",
    probleme:
      "Faux agents Wave ou Orange Money, faux gains, demandes de code secret : les arnaques Mobile Money visent souvent des personnes peu familières du numérique. Il leur faut un moyen simple de vérifier avant de répondre, sans que leurs messages soient conservés.",
    role:
      "Conception et réalisation pour un client fictif : catalogue de 12 arnaques, jeu de 3 063 messages synthétiques en français découpé par gabarit, moteur hybride (règles explicables, TF-IDF et régression logistique), vérificateur de liens qui ne les ouvre jamais, interface React avec lecture audio, bot Telegram et API FastAPI. Confidentialité dès la conception : aucun message conservé, partage d'exemples seulement avec consentement et après anonymisation.",
    stack: ["Python", "FastAPI", "scikit-learn", "PostgreSQL", "React", "TypeScript", "Tailwind CSS", "Docker", "nginx", "Telegram"],
    resultats: [
      "Sur 74 messages écrits à la main : 37 arnaques sur 38 repérées, aucune fausse alerte",
      "Sur le jeu de test synthétique : 95,7 % des arnaques repérées ; des fausses alertes restent possibles sur les messages d'argent entre proches",
      "Environ 2 ms d'analyse par message, écriture SMS comprise (abréviations, fautes de frappe, messages sans accents)",
      "Liens analysés sans jamais être ouverts : imitation de marques, homoglyphes, extensions suspectes",
      "75 tests automatisés, dont l'absence de tout message analysé dans la base et dans les journaux",
    ],
    captures: [
      { src: "/projets/bouclier/analyse-message.webp", legende: "Analyse d'un faux message du service client Wave : risque élevé, raisons et bons réflexes" },
      { src: "/projets/bouclier/accueil.webp", legende: "Accueil : coller un message ou un lien pour le vérifier avant de répondre" },
      { src: "/projets/bouclier/verification-lien.webp", legende: "Vérification d'un lien imitant Wave, sans jamais l'ouvrir" },
      { src: "/projets/bouclier/tableau-de-bord.webp", legende: "Tableau de bord : compteurs anonymes, jamais le contenu des messages" },
      { src: "/projets/bouclier/catalogue.webp", legende: "Catalogue des 12 arnaques Mobile Money les plus courantes" },
    ],
    liens: {
      github: "https://github.com/realtidiane/Bouclier-Anti-Arnaques",
      article: "https://tidiane-blog.vercel.app/articles/faux-message-mobile-money/",
    },
    statut: "démo hors ligne",
  },
  {
    slug: "senegram",
    titre: "Senegram",
    categorie: "Développement",
    resume: "Messagerie web temps réel de type WhatsApp : messages, appels, authentification.",
    probleme:
      "Projet de fin de Licence 3 (UNCHK), mené en équipe de six de mai à juillet 2026 : réaliser une messagerie web de type WhatsApp.",
    role: todo("senegram", "role", "Préciser ma part dans l'équipe de six (front, back, temps réel, appels…)."),
    stack: ["React 18", "Vite", "Tailwind CSS", "Node.js", "Express", "Socket.IO", "PostgreSQL", "WebRTC", "JWT"],
    resultats: [
      "Échanges en temps réel avec Socket.IO",
      "Appels via WebRTC",
      "Authentification JWT et mots de passe hachés avec bcrypt",
    ],
    captures: [
      { src: "/projets/senegram/conversation.webp", legende: "Conversation en temps réel, au moment où l'autre personne écrit" },
      { src: "/projets/senegram/groupe.webp", legende: "Discussion de groupe" },
      { src: "/projets/senegram/appel-video.webp", legende: "Appel vidéo entre deux navigateurs (caméras de démonstration)" },
      { src: "/projets/senegram/appel-entrant.webp", legende: "Appel vidéo entrant : répondre ou refuser" },
      { src: "/projets/senegram/connexion.webp", legende: "Page de connexion" },
    ],
    liens: {
      github: "https://github.com/realtidiane/senegram",
      article: "https://tidiane-blog.vercel.app/articles/senegram-messagerie-temps-reel/",
      // demo : senegram.deadsec.tech est hors ligne depuis la fin du VPS.
      video: todo("senegram", "video", "Optionnel : vidéo de démo (YouTube ou Loom)."),
    },
    statut: "démo hors ligne",
    couverture: "/images/senegram.webp",
  },
  {
    slug: "laboratoire-siem-wazuh",
    titre: "Laboratoire SIEM Wazuh + YARA + LLM",
    categorie: "Sécurité défensive",
    resume: "SIEM Wazuh avec réponse active YARA et alertes enrichies par IA.",
    probleme: todo("laboratoire-siem-wazuh", "probleme", "Décrire le contexte (formation, lab personnel) et l'objectif."),
    role:
      "Laboratoire SIEM avec des agents Ubuntu et Windows, et analyse de leurs évaluations de sécurité. Réponse active : YARA détecte un fichier malveillant et le supprime, puis l'alerte est enrichie par un LLM (via OpenRouter).",
    stack: ["Wazuh", "YARA", "LLM via OpenRouter", "Ubuntu", "Windows"],
    resultats: [
      todo("laboratoire-siem-wazuh", "resultats", "Ajouter 1 à 3 résultats (ex. nombre de règles testées, délai de réponse)."),
    ].filter(Boolean),
    captures: [capture("laboratoire-siem-wazuh")],
    liens: {
      rapport: todo("laboratoire-siem-wazuh", "rapport", "Rapport (PDF ou lien Google Drive) à fournir."),
    },
    couverture: "/images/blue-team.webp",
  },
  {
    slug: "analyse-forensique-volatility",
    titre: "Analyse forensique avec Volatility",
    categorie: "Sécurité défensive · DFIR",
    resume: "Analyse d'un dump mémoire Windows compromis par Meterpreter.",
    probleme: todo("analyse-forensique-volatility", "probleme", "Décrire le contexte (exercice, CTF, formation) et la question posée."),
    role:
      "Analyse d'un dump mémoire Windows compromis par Meterpreter : identification du profil, psscan, netscan, hashdump, reconstitution du scénario d'intrusion et préservation de la preuve par hash.",
    stack: ["Volatility", "Windows", "DFIR"],
    resultats: [
      todo("analyse-forensique-volatility", "resultats", "Ajouter les conclusions principales (sans données sensibles)."),
    ].filter(Boolean),
    captures: [capture("analyse-forensique-volatility")],
    liens: {
      rapport: todo("analyse-forensique-volatility", "rapport", "Rapport d'analyse (PDF ou lien Google Drive) à fournir."),
    },
  },
  {
    slug: "virtualisation-haute-disponibilite",
    titre: "Virtualisation haute disponibilité",
    categorie: "Réseaux et systèmes",
    resume: "Cluster Proxmox à haute disponibilité avec stockage Ceph.",
    probleme: todo("virtualisation-haute-disponibilite", "probleme", "Décrire le contexte et l'objectif."),
    role: "Mise en place d'un cluster Proxmox à haute disponibilité avec stockage Ceph, et découverte d'OpenStack.",
    stack: ["Proxmox", "Ceph", "OpenStack"],
    resultats: [
      todo("virtualisation-haute-disponibilite", "resultats", "Ajouter 1 à 3 résultats (ex. nombre de nœuds, test de bascule)."),
    ].filter(Boolean),
    captures: [capture("virtualisation-haute-disponibilite")],
    liens: {
      rapport: todo("virtualisation-haute-disponibilite", "rapport", "Rapport d'infrastructure (PDF ou lien Google Drive) à fournir."),
    },
  },
  {
    slug: "ansible-infrastructure-as-code",
    titre: "Ansible, infrastructure as code",
    categorie: "DevOps",
    resume: "Playbooks multi-OS pour configurer Linux et Windows à distance.",
    probleme: todo("ansible-infrastructure-as-code", "probleme", "Décrire le contexte et l'objectif."),
    role:
      "Playbooks multi-OS avec gestion des utilisateurs, rôles, handlers et templates Jinja2, et configuration à distance de Windows via WinRM.",
    stack: ["Ansible", "Linux", "Windows", "Apache", "OpenSSH", "WinRM", "Jinja2"],
    resultats: [
      todo("ansible-infrastructure-as-code", "resultats", "Ajouter 1 à 3 résultats."),
    ].filter(Boolean),
    captures: [capture("ansible-infrastructure-as-code")],
    liens: {
      github: todo("ansible-infrastructure-as-code", "github", "Lien GitHub des playbooks, s'il est public."),
    },
  },
  {
    slug: "services-reseau-telecoms",
    titre: "Services réseau et télécoms",
    categorie: "Réseaux et systèmes",
    resume: "Téléphonie sur IP avec Asterisk, supervision réseau, administration Windows Server et Ubuntu.",
    probleme: todo("services-reseau-telecoms", "probleme", "Décrire le contexte et l'objectif."),
    role:
      "Serveur de téléphonie sur IP avec Asterisk, serveur de supervision réseau, et administration de réseaux sous Windows Server et Ubuntu.",
    stack: ["Asterisk", "Supervision réseau", "Windows Server", "Ubuntu"],
    resultats: [
      todo("services-reseau-telecoms", "resultats", "Ajouter 1 à 3 résultats."),
    ].filter(Boolean),
    captures: [capture("services-reseau-telecoms")],
    liens: {},
  },
  {
    slug: "securite-reseaux-services-web",
    titre: "Sécurité des réseaux et des services web",
    categorie: "Cybersécurité",
    resume: "Architectures sécurisées avec IDS/IPS, VPN, TLS et WAF.",
    probleme: todo("securite-reseaux-services-web", "probleme", "Décrire le contexte et l'objectif."),
    role:
      "Mise en place d'architectures sécurisées avec IDS/IPS, et mise en pratique de mesures de protection des réseaux et des services web.",
    stack: ["IDS/IPS", "VPN", "TLS", "WAF"],
    resultats: [
      todo("securite-reseaux-services-web", "resultats", "Ajouter 1 à 3 résultats."),
    ].filter(Boolean),
    captures: [capture("securite-reseaux-services-web")],
    liens: {},
  },
  {
    // Absent du CV : a confirmer (s'agit-il de la plateforme du stage RTN ?).
    slug: "aria",
    titre: "Aria",
    categorie: "Intelligence artificielle · Sécurité",
    resume: "Application d'audit de sécurité assistée par l'IA.",
    probleme: todo("aria", "probleme", "Projet absent du CV : confirmer qu'il doit rester, et décrire le besoin."),
    role: todo("aria", "role", "Décrire ce que j'ai fait concrètement."),
    stack: ["Python", "FastAPI", "React"],
    resultats: [todo("aria", "resultats", "Ajouter 1 à 3 résultats.")].filter(Boolean),
    captures: [capture("aria")],
    liens: {
      github: todo("aria", "github", "Lien GitHub du dépôt Aria (à fournir)."),
      // demo : aria.deadsec.tech est hors ligne depuis la fin du VPS.
    },
    statut: "démo hors ligne",
    couverture: "/images/aria.webp",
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
    { key: "article", label: "Article", href: project.liens.article },
  ].filter((link): link is { key: string; label: string; href: string } =>
    Boolean(link.href && link.href.trim())
  );

/** Image de la carte : premiere vraie capture, sinon l'illustration. */
export const projectCover = (project: Project) =>
  project.captures.find((c) => c.src && c.src !== CAPTURE_A_VENIR)?.src ||
  project.couverture ||
  CAPTURE_A_VENIR;
