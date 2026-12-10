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
import NewsSection from "./sections/NewsSection";
import "./home-life.css";
import "../../styles/architecture.css";
import "../../styles/home-editorial.css";
import "./home-summary.css";
import "./home-reference.css";
export default function Home() {
  const { hash } = useLocation();
  const relocated: Record<string, string> = {
    "#avant-apres": "/impact#avant-apres", "#collecte": "/nous-soutenir#proposer",
    "#enjeu-national": "/notre-vision#enjeu-national", "#presentation": "/notre-vision",
    "#voyage": "/notre-approche#parcours",
    "#impact": "/impact",
    "#actualites": "/impact#actualites", "#temoignages": "/impact#stories",
    "#equipements": "/equipements",
    "#carte-rdc": "/labcongo-dans-les-ecoles#carte-rdc", "#ecoles": "/labcongo-dans-les-ecoles#ecoles", "#rencontres": "/notre-approche#parcours",
  };
  if (relocated[hash]) return <Navigate to={relocated[hash]} replace />;
  return <>
    <Helmet><title>LabCongo — La science en pratique</title><meta name="description" content="LabCongo développe depuis Kinshasa une initiative consacrée à l’éducation scientifique et technique des jeunes : équiper les laboratoires, former les encadreurs et pérenniser les usages." /></Helmet>
    <FilmSequence />
    <div className="home-content home-summary home-reference">
      {/* Du besoin à l'action : chaque contenu détaillé vit sur sa page, l'accueil en donne le résumé ; l'appel à soutenir ferme la page. */}
      <ProjectOverviewSection />
      <KeyFiguresSection />
      <ProcessSection />
      <PilotSection />
      <TerritoriesTeaser />
      <PreviousExperienceSection />
      <NewsSection />
      <TeamSection />
      <TestimonialsSection />
      <CTASection />
    </div>
  </>;
}
