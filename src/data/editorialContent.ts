// Référence éditoriale fournie le 20 octobre 2026 : docs/contenus-reference-2026-10-20.md.
// Les exemples d’actualités et les résultats non documentés ne sont pas des publications.
export const context = {
  title: "Les sciences s’apprennent par la pratique",
  paragraphs: [
    "En RDC, beaucoup d’élèves étudient les sciences sans laboratoire ni matériel pour faire des expériences.",
    "Le matériel et les enseignants formés manquent dans de nombreuses écoles. LabCongo veut changer cela.",
  ],
  findings: [
    { title: "Peu de laboratoires", text: "Sans laboratoire ni matériel, les travaux pratiques restent rares." },
    { title: "Peu de compétences spécialisées", text: "Pour apprendre les sciences, les élèves ont besoin de pratique et d’enseignants accompagnés." },
    { title: "Un pays riche, des compétences rares", text: "La RDC a d’immenses ressources naturelles, mais manque encore de compétences scientifiques et techniques." },
  ],
};
export const strategicFields = ["Les mines", "L’ingénierie", "La transformation industrielle", "L’environnement", "Les technologies", "Les sciences appliquées"];
export const nationalChallenge = {
  title: "Faire de la richesse du sous-sol une richesse humaine",
  lead: "La RDC a un potentiel minier exceptionnel. Pour en tirer parti, le pays a besoin de personnes formées pour concevoir, construire, exploiter et diriger son industrie.",
  action: "LabCongo veut agir tôt : à l’école, auprès des jeunes.",
  text: "En pratiquant les sciences, les élèves se préparent aux métiers clés du pays.",
  conclusion: "Il ne suffit pas d’avoir des emplois en RDC : il faut aussi des Congolais formés pour les postes qualifiés et à responsabilité.",
};
export const association = {
  title: "Former les jeunes aux sciences et aux techniques",
  lead: "LabCongo est une initiative basée à Kinshasa. Son but : aider les jeunes Congolais à apprendre les sciences et les techniques.",
  ambition: "Que les élèves apprennent en observant, en manipulant et en expérimentant.",
  response: "LabCongo crée ou rénove des laboratoires scolaires, fournit le matériel, forme les enseignants et suit leur utilisation dans la durée.",
  mission: "Donner aux jeunes le goût des sciences et les préparer aux métiers clés de la RDC.",
  services: ["Du matériel adapté", "Des enseignants formés", "Des travaux pratiques organisés", "Un accompagnement dans la durée", "Le suivi et l’entretien du matériel"],
};
export const pillars = [
  {
    number: "01", id: "equiper", label: "Équiper", title: "Des laboratoires prêts à servir",
    text: "LabCongo aménage et équipe des laboratoires adaptés à chaque école.",
    summary: "Aménager des laboratoires adaptés à chaque école : physique, chimie, biologie et technologie.",
    items: ["Sciences physiques", "Chimie", "Biologie", "Technologies", "Autres disciplines scientifiques"],
    conclusion: "Livrer du matériel ne suffit pas : la salle doit permettre de s’en servir en classe.",
  },
  {
    number: "02", id: "former", label: "Former et accompagner", title: "Un laboratoire n’a de valeur que s’il sert",
    text: "LabCongo forme les enseignants et les aide à organiser des travaux pratiques réguliers.",
    summary: "Former les enseignants et organiser des travaux pratiques réguliers : observer, manipuler, expérimenter, comprendre.",
    items: ["Observer", "Manipuler", "Expérimenter", "Comprendre"],
    conclusion: "Des enseignants accompagnés, c’est du matériel utilisé dans la durée.",
  },
  {
    number: "03", id: "perenniser", label: "Pérenniser et relier", title: "Le laboratoire, un point de départ",
    text: "LabCongo veut prolonger l’apprentissage au-delà du laboratoire.",
    summary: "Mentorat, stages, liens avec l’université, suivi et entretien du matériel.",
    items: ["Du mentorat", "Des stages", "Des passerelles vers l’enseignement supérieur", "Des liens avec les secteurs clés", "L’entretien du matériel", "Le suivi des laboratoires"],
    conclusion: "Le laboratoire ouvre la voie vers des études et des métiers scientifiques et techniques.",
  },
];
export const pathway = [
  { number: "01", id: "identifier", title: "Identifier", tagline: "Tout commence par l’école.", text: "Étudier les locaux, le matériel, les enseignants, les programmes et les besoins de l’école." },
  { number: "02", id: "diagnostiquer", title: "Diagnostiquer", tagline: "Comprendre avant d’agir.", text: "Chaque école est différente. Le diagnostic montre ce qui manque pour faire des travaux pratiques." },
  { number: "03", id: "mobiliser", title: "Mobiliser", tagline: "Trouver le bon matériel.", text: "Rassembler le matériel utile, notamment auprès de partenaires en Belgique, en France et ailleurs en Europe." },
  { number: "04", id: "preparer", title: "Préparer", tagline: "Vérifier, inventorier, emballer.", text: "Contrôler chaque appareil, l’inscrire à l’inventaire, puis l’emballer pour le transport." },
  { number: "05", id: "acheminer", title: "Acheminer", tagline: "De l’Europe jusqu’à l’école.", text: "Organiser le transport, la réception en RDC et la livraison à l’école." },
  { number: "06", id: "installer", title: "Installer", tagline: "Aménager une salle pour les sciences.", text: "Créer ou rénover une salle où le matériel s’utilise correctement et en sécurité." },
  { number: "07", id: "accompagner", title: "Former et accompagner", tagline: "Former ceux qui feront vivre le laboratoire.", text: "Les enseignants sont au centre. On les aide à intégrer le matériel dans leurs cours et leurs travaux pratiques." },
  { number: "08", id: "experimenter", title: "Expérimenter", tagline: "Passer de la théorie à la pratique.", text: "Les élèves observent, manipulent, mesurent et comprennent." },
  { number: "09", id: "suivre", title: "Suivre et pérenniser", tagline: "Faire durer le laboratoire.", text: "Suivre l’utilisation, entretenir le matériel, évaluer et améliorer." },
];
export const pilot = {
  title: "Commencer petit pour construire un modèle durable",
  lead: "LabCongo avance par étapes : comprendre le terrain, tester une méthode, mesurer les résultats, puis reproduire ce qui marche.",
  text: "Plutôt que d’équiper beaucoup d’écoles à la fois, le projet pilote teste l’équipement et l’accompagnement dans quelques écoles.",
  phases: [
    { number: "01", id: "diagnostic", title: "Diagnostic", text: "Repérer les besoins, évaluer les locaux et fixer les priorités." },
    { number: "02", id: "projet-pilote", title: "Projet pilote", text: "Choisir quelques écoles, les équiper et tester l’accompagnement." },
    { number: "03", id: "projet-integre", title: "Projet intégré", text: "Étendre le modèle à d’autres écoles et créer des liens avec les filières clés." },
    { number: "04", id: "perennisation", title: "Pérennisation", text: "Organiser l’entretien et former des compétences locales pour que les laboratoires durent." },
    { number: "05", id: "evaluation", title: "Évaluation", text: "Mesurer les résultats, garder ce qui marche et améliorer le modèle avant un nouveau cycle." },
  ],
};
export const diagnosis = {
  title: "Comprendre avant d’agir",
  lead: "Chaque école est différente. LabCongo commence par un état des lieux pour partir de ses vrais besoins.",
  axes: [
    { title: "Cartographie et inventaire", items: ["Localisation des établissements", "Types et niveaux d’enseignement", "Infrastructures existantes", "Laboratoires disponibles", "Équipements disponibles"] },
    { title: "État et fonctionnalité", items: ["État des infrastructures", "Fonctionnement des équipements", "Accès à l’électricité et à l’eau", "Connectivité", "Conditions de sécurité"] },
    { title: "Enseignants et pratiques pédagogiques", items: ["Profils des enseignants", "Compétences disponibles", "Formation continue", "Fréquence des travaux pratiques", "Qualité de l’encadrement"] },
    { title: "Programmes et compétences", items: ["Contenus enseignés", "Lien avec les besoins actuels", "Place des compétences pratiques", "Lien avec les secteurs stratégiques"] },
    { title: "Comparaison et bonnes pratiques", items: ["Comparaison régionale et internationale", "Modèles de laboratoires et de formation", "Approches innovantes", "Partenariats pertinents"] },
    { title: "Écarts et priorités", items: ["Besoins par établissement", "Niveau de préparation de l’école", "Sélection des établissements prioritaires", "Recommandations", "Plan d’action"] },
  ],
};
export const hospitalExperience = {
  title: "Une expérience qui montre que le modèle est possible",
  lead: "Avant LabCongo, l’équipe a déjà collecté du matériel en Europe et l’a acheminé en RDC pour équiper un hôpital.",
  capacities: ["Trouver du matériel", "Le collecter", "Préparer le transport", "L’acheminer en RDC", "Le remettre au bénéficiaire"],
  conclusion: "LabCongo met aujourd’hui cette expérience au service des écoles.",
};
export const impactLevels = [
  { number: "01", label: "Impact immédiat", title: "Des laboratoires qui fonctionnent", text: "Des salles adaptées aux travaux pratiques et aux expériences." },
  { number: "02", label: "Impact éducatif", title: "De meilleurs cours de sciences", text: "Plus d’occasions pour les élèves de pratiquer et de s’intéresser aux filières scientifiques." },
  { number: "03", label: "Impact sur les talents", title: "Des talents congolais", text: "Plus de jeunes prêts pour les études et les métiers scientifiques et techniques." },
  { number: "04", label: "Impact national", title: "Les compétences dont la RDC a besoin", text: "Dans les mines, l’ingénierie, l’environnement, l’industrie et les technologies." },
];
export const partnerActors = ["Institutions éducatives", "Écoles", "Entreprises", "Acteurs du secteur minier", "Universités", "Centres de formation", "Laboratoires", "Associations", "Partenaires techniques", "Partenaires logistiques", "Donateurs"];
export const supportOptions = [
  { title: "Donner du matériel", text: "Vous avez du matériel scientifique ou technique en état de marche ? LabCongo vérifie s’il peut servir dans une école.", to: "/nous-soutenir#proposer", label: "Proposer un équipement" },
  { title: "Soutenir une école", text: "Financez ou aidez l’aménagement d’un laboratoire, le transport, l’installation, la formation ou l’entretien.", to: "/contact?objet=soutien", label: "Soutenir un projet" },
  { title: "Partager une expertise", text: "Scientifiques, enseignants, ingénieurs, techniciens : aidez à former, à conseiller et à accompagner.", to: "/contact?objet=expertise", label: "Proposer mon aide" },
];
export const beforeAfterMessage = "Ce qui change, ce n’est pas seulement la salle : ce sont les possibilités pour les enseignants et les élèves.";
