import type { NarrativePhoto } from "../features/experience/photos";

// Illustrations générées pour les thèmes pédagogiques, sans valeur de reportage.
function sciencePhoto(name: string, alt: string, position = "50% 50%"): NarrativePhoto {
  return {
    src: `/images/sciences-jeunes/${name}-v1.jpg`,
    small: `/images/sciences-jeunes/${name}-v1-640.jpg`,
    width: 1536,
    height: 1024,
    alt,
    caption: "",
    author: "Illustration générée avec imagegen",
    position,
  };
}

export const sciencePhotos = {
  experimentation: sciencePhoto("experimentation", "Illustration d’une enseignante et d’élèves congolais en blouses fermées réalisant une expérience électrique à basse tension."),
  minerais: sciencePhoto("minerais", "Illustration d’une géologue adulte équipée d’un casque, de lunettes et d’un gilet de visibilité examinant un échantillon près d’une mine à ciel ouvert en RDC."),
  materiaux: sciencePhoto("materiaux", "Illustration d’une encadrante et d’un étudiant en blouses et lunettes de protection comparant des matériaux avec un pied à coulisse."),
  energie: sciencePhoto("energie", "Illustration d’une démonstration pédagogique de l’énergie avec des piles et un moteur à basse tension, encadrée en laboratoire."),
  metiers: sciencePhoto("metiers", "Illustration d’une ingénieure congolaise accompagnant deux jeunes adultes en blouses dans un laboratoire de formation."),
  clubs: sciencePhoto("clubs", "Illustration d’élèves congolais en blouses et de leur enseignant collaborant sur un modèle de pont dans une salle de sciences."),
};
