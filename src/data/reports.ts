/**
 * Rapports publies (section "Rapports" de la page Projets).
 *
 * Deux facons de publier un rapport (details dans le README) :
 *  1. Recommande : exporter en PDF, deposer dans public/rapports/, et mettre
 *     lien: "/rapports/mon-rapport.pdf".
 *  2. Lien Google Drive / Google Docs partage en "Lecteur" pour toute
 *     personne disposant du lien.
 *
 * AVANT PUBLICATION : retirer noms de clients, adresses IP reelles,
 * identifiants, mots de passe et donnees personnelles (ou publier une
 * version anonymisee).
 *
 * La section n'apparait que s'il y a au moins un rapport.
 */
export type Report = {
  titre: string;
  type: "pentest" | "audit" | "infrastructure" | "autre";
  date: string; // ex. "Juin 2026"
  lien: string; // "/rapports/xxx.pdf" ou lien Google Drive / Docs
  projet?: string; // slug du projet lie (facultatif)
};

export const reports: Report[] = [
  // Exemple (a decommenter et adapter) :
  // {
  //   titre: "Audit de sécurité réseau selon ISO 27005",
  //   type: "audit",
  //   date: "Septembre 2026",
  //   lien: "/rapports/audit-iso-27005.pdf",
  //   projet: "aria",
  // },
];
