export const config = {
    developer: {
        name: "Tidiane",
        fullName: "Tidiane SY",
        // Nom complet, pour les metadonnees et le pied de page.
        legalName: "Cheikh Ahmed Tidiane SY",
        title: "Cybersécurité & Développement Fullstack",
        description: "Diplômé d'une Licence en Télécoms et Réseaux, option Cybersécurité, je travaille entre la cybersécurité et le développement fullstack."
    },
    cv: "/CV_Cheikh_Ahmed_Tidiane_SY.pdf",
    social: {
        github: "realtidiane",
        email: "tidianepro.sn@gmail.com",
        location: "Dakar, Sénégal"
    },
    about: {
        title: "À propos",
        paragraphs: [
            "Diplômé d'une Licence en Télécoms et Réseaux, option Cybersécurité (EC2LT), je poursuis un Master en cybersécurité à Swiss UMEF et termine une Licence 3 en Informatique et Développement d'Applications à l'UNCHK.",
            "Je travaille sur trois volets : les réseaux et télécoms, la cybersécurité et le développement. Je déploie et sécurise des réseaux et des serveurs, j'audite et surveille leur sécurité, et je développe des applications web et mobiles.",
            "J'apprends beaucoup par moi-même, surtout en forensique et en reverse engineering, et je cherche des projets concrets pour progresser."
        ]
    },
    // Parcours : identique au CV (public/CV_Cheikh_Ahmed_Tidiane_SY.pdf),
    // de la plus récente a la plus ancienne.
    experiences: [
        {
            position: "Stagiaire en développement et réseau",
            company: "RTN (Réseaux et Techniques Numériques), Dakar",
            period: "Mars – Septembre 2026 (6 mois)",
            year: "2026",
            description: "Étude et mise en place d'une plateforme d'audit de sécurité réseau basée sur la norme ISO/CEI 27005 et pilotée par l'IA."
        },
        {
            position: "Master en Cybersécurité",
            company: "Swiss UMEF University, Campus de Dakar",
            period: "2026 – en cours",
            year: "En cours",
            description: "Master 1 en cours."
        },
        {
            position: "Licence Télécoms et Réseaux, option Cybersécurité",
            company: "EC2LT, École Centrale des Logiciels Libres et de la Télécommunication",
            period: "2023 – 2026",
            year: "2026",
            description: "Diplômé."
        },
        {
            position: "Licence IDA, Informatique et Développement d'Applications",
            company: "UNCHK, Université Numérique Cheikh Hamidou Kane (ex-UVS)",
            period: "2022 – 2026",
            year: "En cours",
            description: "Licence 3 en cours."
        }
    ],
    contact: {
        email: "tidianepro.sn@gmail.com",
        github: "https://github.com/realtidiane",
        linkedin: "https://www.linkedin.com/in/cheikh-tidiane-sy",
        // Numero au format international, sans "+" ni espaces (convention wa.me).
        whatsapp: "221783856764",
        // Message pre-rempli dans la discussion WhatsApp.
        whatsappMessage:
            "Bonjour Tidiane, je vous contacte depuis votre portfolio.",
        website: "https://tidiane-portfolio.vercel.app",
        // Adresse du blog. Vide : le lien "Blog" n'apparait pas dans le menu.
        blog: "https://tidiane-blog.vercel.app"
    },
    // "Ce que je fais" : trois domaines, sans liste d'outils (ils sont dans
    // la section "Outils utilises").
    skills: [
        {
            title: "RÉSEAUX & TÉLÉCOMS",
            description: "Infrastructures, systèmes, téléphonie",
            details: "Conception et déploiement de réseaux locaux et d'accès distants, administration de serveurs Windows et Linux, virtualisation en haute disponibilité, téléphonie sur IP et supervision du réseau."
        },
        {
            title: "CYBERSÉCURITÉ",
            description: "Tests d'intrusion, détection, audit",
            details: "Tests d'intrusion, sécurisation des réseaux et des services web, supervision et détection d'incidents, analyse forensique et audit de sécurité selon les normes. Notions de reverse engineering."
        },
        {
            title: "DÉVELOPPEMENT FULLSTACK",
            description: "Applications web et mobiles",
            details: "Applications web et mobiles de bout en bout : interfaces, API, échanges en temps réel, bases de données et automatisation du déploiement."
        }
    ]
};