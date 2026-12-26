import { Navigate, useLocation } from "react-router-dom";
import { Helmet } from "react-helmet-async";
import FilmSequence from "../../features/film/FilmSequence";
import CTASection from "./sections/CTASection";
import ProjectOverviewSection from "./sections/ProjectOverviewSection";
import KeyFiguresSection from "./sections/KeyFiguresSection";
import ProcessSection from "./sections/ProcessSection";
import PilotSection from "./sections/PilotSection";
import PreviousExperienceSection from "./sections/PreviousExperienceSection";
import TerritoriesTeaser from "./sections/TerritoriesTeaser";
import TeamSection from "./sections/TeamSection";
import TestimonialsSection from "./sections/TestimonialsSection";
import ImpactBeforeAfter from "../Impact/components/ImpactBeforeAfter";
import { publishedProjects } from "../../services/editorial";
import "./home-life.css";
import "../../styles/architecture.css";
import "../../styles/home-editorial.css";
import "./home-summary.css";
import "./home-reference.css";
export default function Home() {
  const { hash } = useLocation();
  const relocated: Record<string, string> = {
    "#collecte": "/nous-soutenir#proposer",
    "#enjeu-national": "/notre-vision#enjeu-national", "#presentation": "/notre-vision",
    "#voyage": "/notre-approche#parcours",
    "#impact": "/impact",
    "#actualites": "/impact#actualites", "#temoignages": "/impact#stories",
    "#equipements": "/equipements",
    "#carte-rdc": "/labcongo-dans-les-ecoles#carte-rdc", "#ecoles": "/labcongo-dans-les-ecoles#ecoles", "#rencontres": "/notre-approche#parcours",
  };
  if (relocated[hash]) return <Navigate to={relocated[hash]} replace />;
  const completed = publishedProjects().filter((project) => project.status === "completed");
  return <>
    <Helmet><title>LabCongo — La science en pratique</title><meta name="description" content="Basée en RDC, LabCongo équipe des laboratoires scolaires avec du matériel collecté en Europe, forme les enseignants et suit l’usage du matériel dans la durée." /></Helmet>
    <FilmSequence />
    <div className="home-content home-summary home-reference">
      {/* Du besoin à l'action : chaque contenu détaillé vit sur sa page, l'accueil en donne le résumé ; l'appel à soutenir ferme la page. */}
      <ProjectOverviewSection />
      <KeyFiguresSection />
      <ProcessSection />
      <PilotSection />
      <TerritoriesTeaser />
      <PreviousExperienceSection />
      {/* 07 : le parcours avant / après des réalisations, aussi sur la page Impact (choix de l'utilisateur). */}
      <ImpactBeforeAfter projects={completed} id="avant-apres" eyebrow="07 — Avant / Après" contained />
      <TeamSection />
      <TestimonialsSection />
      <CTASection />
    </div>
  </>;
}
