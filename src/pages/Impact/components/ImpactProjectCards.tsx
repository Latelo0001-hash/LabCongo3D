import { useEffect, useRef, useState } from "react";
import { X, MapPin } from "lucide-react";
import NotchedProjectCard from "../../../components/ui/notched-project-card";
import { publishedProjects } from "../../../services/editorial";
import { sciencePhotos } from "../../../data/sciencePhotos";
import { homeSchoolPhotos } from "../../../data/homeSchoolPhotos";
import { activityIllustrations } from "../../../data/activityIllustrations";

// Maquette uniquement : ces scénarios ne sont pas publiés comme des réalisations.
const scenarios = [
  { id: "laboratoire", name: "Un laboratoire pour apprendre autrement", location: "Kinshasa", image: homeSchoolPhotos.laboratory, category: "Laboratoire scolaire", summary: "Un espace aménagé pour passer de la théorie aux premières expériences de physique, de chimie et de biologie.", action: "Aménagement de la salle, installation des équipements et préparation des premiers travaux pratiques avec les encadreurs.", result: "Un laboratoire fonctionnel où les élèves peuvent observer, manipuler et expérimenter dans des conditions adaptées.", tags: ["Équipement", "Travaux pratiques"] },
  { id: "formation", name: "Des enseignants prêts à faire vivre les sciences", location: "Kongo-Central", image: activityIllustrations[2], category: "Formation des encadreurs", summary: "Une formation pratique consacrée à l’utilisation des instruments et à l’organisation de séances d’expérimentation.", action: "Prise en main du matériel, préparation d’expériences et échanges sur la sécurité et l’accompagnement des élèves.", result: "Des encadreurs préparés à organiser des séances régulières et à entretenir les équipements du laboratoire.", tags: ["Formation", "Accompagnement"] },
  { id: "suivi", name: "Un laboratoire entretenu dans la durée", location: "Haut-Katanga", image: sciencePhotos.metiers, category: "Suivi & maintenance", summary: "Un accompagnement technique pour entretenir les instruments et soutenir leur utilisation régulière.", action: "Vérification des équipements, appui à leur entretien et échanges avec les encadreurs sur les besoins du laboratoire.", result: "Un suivi de l’état du matériel et des pratiques d’entretien pour prolonger son utilisation dans l’établissement.", tags: ["Maintenance", "Suivi"] },
];
type Scenario = typeof scenarios[number];

function ProjectPreview({ project, onClose }: { project: Scenario; onClose: () => void }) {
  const dialogRef = useRef<HTMLDialogElement>(null);
  useEffect(() => {
    const previousFocus = document.activeElement instanceof HTMLElement ? document.activeElement : null;
    const overflow = document.body.style.overflow;
    dialogRef.current?.showModal();
    document.body.style.overflow = "hidden";
    return () => { document.body.style.overflow = overflow; previousFocus?.focus({ preventScroll: true }); };
  }, []);
  return <dialog ref={dialogRef} className="impact-project-preview" aria-labelledby="project-preview-title" data-lenis-prevent="true" onCancel={event => { event.preventDefault(); onClose(); }} onClick={event => { if (event.target === event.currentTarget) onClose(); }}>
    <button className="impact-project-preview-close" type="button" onClick={onClose} aria-label="Fermer la fiche du projet"><X size={21} /></button>
    <img src={project.image.src} alt={project.image.alt} width={1536} height={1024} />
    <div className="impact-project-preview-copy"><p className="eyebrow">Aperçu simulé · {project.category}</p><h2 id="project-preview-title">{project.name}</h2><p className="impact-project-location"><MapPin size={17} aria-hidden="true" />{project.location}</p><p>{project.summary}</p><h3>L’action</h3><p>{project.action}</p><h3>Le résultat présenté</h3><p>{project.result}</p><p className="impact-project-demo-note">Scénario de démonstration : ces informations illustrent la présentation d’un projet, sans attester une intervention réalisée.</p></div>
  </dialog>;
}

export default function ImpactProjectCards() {
  const completed = publishedProjects().filter(project => project.status === "completed");
  const [active, setActive] = useState<Scenario | null>(null);
  return <div id="projets-realises" className="impact-project-cards">
    {!completed.length && <p className="impact-project-demo-note">Maquette · Projets simulés, à remplacer par les réalisations validées de LabCongo.</p>}
    <div className="impact-notched-grid">
      {completed.length ? completed.map(project => {
        const image = project.image ?? project.gallery?.[0];
        if (!image) return <a key={project.id} className="impact-project-without-photo" href={`/projets/${encodeURIComponent(project.slug)}`}><span>Projet réalisé · {project.location}</span><h3>{project.name}</h3><p>{project.summary}</p><span>Découvrir le projet ↗</span></a>;
        return <NotchedProjectCard key={project.id} href={`/projets/${encodeURIComponent(project.slug)}`} title={project.name} description={project.summary} image={image.src} imageAlt={image.alt} badge="Projet réalisé" tags={[project.location]} monochrome surface="#fff" accent="#0054a6" accentForeground="#fff" />;
      }) : scenarios.map(project => <NotchedProjectCard key={project.id} href="#projets-realises" title={project.name} description={project.summary} image={project.image.src} imageAlt={project.image.alt} badge={project.location} tags={project.tags} monochrome surface="#fff" accent="#0054a6" accentForeground="#fff" onOpen={() => setActive(project)} />)}
    </div>
    {active && <ProjectPreview project={active} onClose={() => setActive(null)} />}
  </div>;
}
