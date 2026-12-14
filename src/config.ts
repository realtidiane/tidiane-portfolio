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
            "Diplômé d'une Licence en Télécoms et Réseaux, option Cybersécurité (EC2LT), je termine une Licence 3 en Informatique et Développement d'Applications à l'UNCHK.",
            "Je travaille entre la cybersécurité et le développement fullstack : tests d'intrusion, supervision et détection (Wazuh), audit selon ISO 27005, et applications web en React, Node.js et FastAPI.",
            "J'apprends beaucoup par moi-même, surtout en forensique et en reverse engineering, et je cherche des projets concrets pour progresser."
        ]
    },
    // Parcours : identique au CV, de la plus récente a la plus ancienne.
    experiences: [
        {
            position: "Stagiaire en développement et réseau",
            company: "RTN (Réseaux et Techniques Numériques), Dakar",
            period: "Mars – Septembre 2026 (6 mois)",
            year: "2026",
            description: "Étude et mise en place d'une plateforme d'audit de sécurité réseau basée sur la norme ISO/CEI 27005 et pilotée par l'IA."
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
            period: "2022 – aujourd'hui",
            year: "En cours",
            description: "Licence 3 en cours."
        },
        {
            position: "Baccalauréat Sciences sociales (L2)",
            company: "Collège Saint Gabriel, Thiès",
            period: "2022",
            year: "2022",
            description: ""
        }
    ],
    projects: [
        {
            id: 1,
            title: "Aria",
            category: "Intelligence artificielle",
            technologies: "Python, FastAPI, React, IA",
            image: "/images/aria.webp",
            description: "Application d'audit assiste par l'IA. Interface moderne et réactive pour l'interaction homme-machine.",
            link: "https://aria.deadsec.tech"
        },
        {
            id: 2,
            title: "Senegram",
            category: "Réseau social · Communication",
            technologies: "React, Node.js, Python, WebSocket, MongoDB",
            image: "/images/senegram.webp",
            description: "Plateforme de communication et de réseau social développée pour la communauté sénégalaise. Messagerie en temps réel, partage de contenu et profils utilisateurs.",
            link: "https://senegram.deadsec.tech"
        },
        {
            id: 3,
            title: "Infrastructure virtualisée",
            category: "DevOps · Virtualisation",
            technologies: "Proxmox, Ceph, OpenStack, Ansible, Linux, Docker",
            image: "/images/virtualization.webp",
            description: "Infrastructure virtualisée haute disponibilité avec Proxmox, Ceph et OpenStack. Automatisation avec Ansible et conteneurisation avec Docker.",
        },
        {
            id: 4,
            title: "Système de monitoring et Blue Team",
            category: "Sécurité défensive",
            technologies: "Wazuh, YARA, Volatility, IDS/IPS, VPN, TLS, WAF, Linux",
            image: "/images/blue-team.webp",
            description: "Système de détection et de réponse aux incidents avec SIEM Wazuh, règles YARA, analyses forensics avec Volatility, et durcissement réseau avec IDS/IPS, VPN et WAF.",
        }
    ],
    contact: {
        email: "tidianepro.sn@gmail.com",
        github: "https://github.com/realtidiane",
        linkedin: "https://www.linkedin.com/in/cheikh-tidiane-sy",
        phone: "+221 78 385 67 64",
        // Numero au format international, sans "+" ni espaces (convention wa.me).
        whatsapp: "221783856764",
        // Message pre-rempli dans la discussion WhatsApp.
        whatsappMessage:
            "Bonjour Tidiane, je vous contacte depuis votre portfolio.",
        website: "https://tidiane-portfolio.vercel.app"
    },
    skills: {
        develop: {
            title: "DÉVELOPPEMENT FULLSTACK",
            description: "Applications web",
            details: "Applications web en React et TypeScript côté interface, Node.js et FastAPI côté serveur, avec PostgreSQL ou MySQL. Conteneurs Docker et automatisation avec Ansible.",
            tools: ["React", "TypeScript", "Node.js", "FastAPI", "Python", "PostgreSQL", "MySQL", "Docker", "Ansible", "Git"]
        },
        secure: {
            title: "CYBERSÉCURITÉ",
            description: "Tests d'intrusion, détection, audit",
            details: "Tests d'intrusion (Nmap, Burp Suite, Metasploit), supervision et détection avec Wazuh, analyse avec YARA et Volatility, audit selon ISO 27005. Notions de reverse engineering (Ghidra, Frida).",
            tools: ["Kali Linux", "Nmap", "Burp Suite", "Metasploit", "Wazuh", "YARA", "Volatility", "ISO 27005", "Ghidra", "Frida"]
        }
    }
};