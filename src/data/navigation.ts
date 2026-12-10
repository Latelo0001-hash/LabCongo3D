// Rubriques principales et accès direct au contact.
export const navigation = [
  { label: "Accueil", to: "/" },
  { label: "Notre vision", to: "/notre-vision" },
  { label: "LabCongo dans les écoles", to: "/labcongo-dans-les-ecoles", also: ["/notre-approche", "/projet-pilote"] },
  { label: "Sciences & jeunes", to: "/sciences-jeunes" },
  { label: "Impact", to: "/impact" },
  { label: "Nous soutenir", to: "/nous-soutenir" },
  { label: "Contact", to: "/contact" },
];
// Pages de la rubrique « LabCongo dans les écoles » : hors du menu, elles allument cette rubrique (`also`), ont leur
// sous-navigation et figurent au pied de page.
export const schoolPages = [
  { label: "Vue d’ensemble", to: "/labcongo-dans-les-ecoles" },
  { label: "Notre approche", to: "/notre-approche" },
  { label: "Projet pilote", to: "/projet-pilote" },
];
export const footerNavigationGroups = [
  { title: "Le projet", links: [
    { label: "Notre vision", to: "/notre-vision" },
    { label: "Notre approche", to: "/notre-approche" },
    { label: "Projet pilote", to: "/projet-pilote" },
  ] },
  { title: "Nos actions", links: [
    { label: "LabCongo dans les écoles", to: "/labcongo-dans-les-ecoles" },
    { label: "Sciences & jeunes", to: "/sciences-jeunes" },
    { label: "Impact", to: "/impact" },
  ] },
  { title: "Participer", links: [
    { label: "Nous soutenir", to: "/nous-soutenir" },
    { label: "Nous contacter", to: "/contact" },
  ] },
];
