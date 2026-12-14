/**
 * Outils que j'ai utilises (pas forcement maitrises), groupes par categorie.
 * Icônes : https://api.iconify.design (chargees en differe).
 */
export interface Tool {
  name: string;
  icon: string;
}

export interface ToolCategory {
  title: string;
  tools: Tool[];
}

const icon = (path: string) => `https://api.iconify.design/${path}`;

export const toolCategories: ToolCategory[] = [
  {
    title: "Langages",
    tools: [
      { name: "Python", icon: icon("devicon/python.svg") },
      { name: "TypeScript", icon: icon("devicon/typescript.svg") },
      { name: "JavaScript", icon: icon("devicon/javascript.svg") },
      { name: "C++", icon: icon("devicon/cplusplus.svg") },
      { name: "PHP", icon: icon("devicon/php.svg") },
      { name: "Bash", icon: icon("devicon/bash.svg") },
      { name: "HTML", icon: icon("devicon/html5.svg") },
      { name: "CSS", icon: icon("devicon/css3.svg") },
    ],
  },
  {
    title: "Front-end",
    tools: [
      { name: "React", icon: icon("devicon/react.svg") },
      { name: "React Native", icon: icon("tabler/brand-react-native.svg?color=%2361dafb") },
      { name: "Tailwind", icon: icon("devicon/tailwindcss.svg") },
      { name: "Bootstrap", icon: icon("devicon/bootstrap.svg") },
    ],
  },
  {
    title: "Back-end & bases de données",
    tools: [
      { name: "Node.js", icon: icon("devicon/nodejs.svg") },
      { name: "NestJS", icon: icon("devicon/nestjs.svg") },
      { name: "Express", icon: icon("simple-icons/express.svg?color=%23ffffff") },
      { name: "FastAPI", icon: icon("devicon/fastapi.svg") },
      { name: "Django", icon: icon("vscode-icons/file-type-django.svg") },
      { name: "Prisma", icon: icon("devicon/prisma.svg") },
      { name: "Socket.IO", icon: icon("simple-icons/socketdotio.svg?color=%23ffffff") },
      { name: "PostgreSQL", icon: icon("devicon/postgresql.svg") },
      { name: "MySQL", icon: icon("devicon/mysql.svg") },
      { name: "Redis", icon: icon("devicon/redis.svg") },
      { name: "Postman", icon: icon("devicon/postman.svg") },
      { name: "Hugging Face", icon: icon("logos/hugging-face-icon.svg") },
    ],
  },
  {
    title: "DevOps & virtualisation",
    tools: [
      { name: "Docker", icon: icon("devicon/docker.svg") },
      { name: "Ansible", icon: icon("devicon/ansible.svg") },
      { name: "Proxmox", icon: icon("simple-icons/proxmox.svg?color=%23E57000") },
      { name: "Ceph", icon: icon("simple-icons/ceph.svg?color=%23EF5C55") },
      { name: "OpenStack", icon: icon("devicon/openstack.svg") },
      { name: "Git", icon: icon("devicon/git.svg") },
      { name: "GitHub", icon: icon("mdi/github.svg?color=%23ffffff") },
      { name: "VS Code", icon: icon("devicon/vscode.svg") },
    ],
  },
  {
    title: "Systèmes",
    tools: [
      { name: "Linux", icon: icon("devicon/linux.svg") },
      { name: "Ubuntu", icon: icon("logos/ubuntu.svg") },
      { name: "Windows Server", icon: icon("devicon/windows8.svg") },
      { name: "Active Directory", icon: icon("mdi/account-network.svg?color=%2300a4ef") },
      { name: "Asterisk", icon: icon("simple-icons/asterisk.svg?color=%23F68B1F") },
    ],
  },
  {
    title: "Sécurité offensive",
    tools: [
      { name: "Kali Linux", icon: icon("devicon/kalilinux.svg") },
      { name: "Nmap", icon: icon("file-icons/nmap.svg?color=%234682B4") },
      { name: "Burp Suite", icon: icon("devicon-plain/burpsuite.svg?color=%23FF6633") },
      { name: "Metasploit", icon: icon("simple-icons/metasploit.svg?color=%232596CD") },
      { name: "BloodHound", icon: icon("mdi/dog-side.svg?color=%23ff3b3b") },
    ],
  },
  {
    title: "Sécurité défensive",
    tools: [
      { name: "Wazuh", icon: icon("mdi/shield-search.svg?color=%2300A9E0") },
      { name: "Wireshark", icon: icon("simple-icons/wireshark.svg?color=%231679A7") },
      { name: "YARA", icon: icon("file-icons/yara.svg?color=%23e05d44") },
      { name: "Volatility", icon: icon("mdi/memory.svg?color=%2300e676") },
    ],
  },
  {
    title: "Reverse engineering",
    tools: [
      { name: "Ghidra", icon: icon("devicon-plain/ghidra.svg?color=%23e53935") },
      { name: "IDA", icon: icon("mdi/magnify-scan.svg?color=%23c2a4ff") },
      { name: "Frida", icon: icon("mdi/bug-outline.svg?color=%23ef6c00") },
    ],
  },
];
