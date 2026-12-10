import scienceClassroom from "../../assets/img/science-day-celebration-with-kids-learning-laboratory (1).jpg";
import ApproachCards from "../../components/common/ApproachCards";
import { Link } from "react-router-dom";
import PageIntro from "../../components/common/PageIntro";
import EditorialCTA from "../../components/common/EditorialCTA";
import { PhotoImage } from "../../components/common/Photo";
import { homeSchoolPhotos } from "../../data/homeSchoolPhotos";
import { pilot } from "../../data/editorialContent";
import SchoolsSubnav from "../../components/common/SchoolsSubnav";
import TerritoriesSection from "../../components/common/TerritoriesSection";
import "../../styles/home-editorial.css";
import "../Home/home-summary.css";
import "../Home/sections/territories.css";
import "../../styles/architecture.css";
import "./activities.css";
import "./schools.css";

export default function Schools() {
  return <div className="schools-page">
    <PageIntro eyebrow="LabCongo dans les écoles" title="Du matériel à la pratique des sciences." description="Équiper les écoles, former les enseignants et faire vivre les laboratoires dans la durée."><SchoolsSubnav /></PageIntro>
    <div className="container editorial-page">
      <section id="modele" aria-labelledby="school-model-title"><p className="eyebrow">01 — Notre modèle</p><h2 id="school-model-title">Équiper. Former. Pérenniser.</h2><p className="school-section-lead">Trois piliers complémentaires pour passer de l’équipement du laboratoire à son utilisation dans la durée.</p><ApproachCards /><Link className="text-link" to="/notre-approche">Comprendre notre approche ↗</Link></section>
      <section id="equiper" className="school-equipment-section" aria-labelledby="school-equipment-title">
        <div className="school-equipment-heading"><p className="eyebrow">02 — Équiper une école</p><h2 id="school-equipment-title">Partir des besoins de l’école.</h2><p>{pilot.lead}</p></div>
        <div className="school-equipment-layout"><figure className="architecture-photo"><PhotoImage photo={homeSchoolPhotos.laboratory} sizes="(max-width: 760px) 90vw, 45vw" /></figure><div className="school-equipment-copy"><h3>Un diagnostic avant l’installation.</h3><ol className="school-diagnostic-steps"><li><strong>Les espaces et les conditions</strong><span>Examiner les salles, l’accès à l’eau et à l’électricité, et les conditions de sécurité.</span></li><li><strong>Le matériel et les usages</strong><span>Inventorier les équipements et vérifier leur fonctionnement et leur utilité pédagogique.</span></li><li><strong>L’équipe et l’accompagnement</strong><span>Identifier les besoins des enseignants, la formation et les conditions d’entretien du laboratoire.</span></li></ol><p className="school-pilot-note">{pilot.text}</p><div className="content-actions"><Link className="text-link" to="/projet-pilote#diagnostic">Découvrir le diagnostic du projet pilote ↗</Link><Link className="text-link" to="/notre-approche#parcours">Suivre le parcours des équipements ↗</Link></div></div></div>
      </section>
    </div>
      <section id="experiences" className="school-experiences-feature" aria-labelledby="experiences-title" style={{ backgroundImage: `linear-gradient(180deg, #031b4e9c 0%, #031b4ed9 55%, #031b4ef5 100%), url("${scienceClassroom}")` }}>
        <div className="container school-experiences-layout">
        <div className="school-experiences-heading"><p className="eyebrow">03 — Expériences scientifiques</p><h2 id="experiences-title">Observer, manipuler <em>et comprendre.</em></h2></div>
        <div className="school-experiences-copy"><p>Le laboratoire permet de relier les notions enseignées à des gestes concrets : observer, manipuler et expérimenter.</p><p>Les enseignants choisissent les activités selon le matériel disponible et les règles de sécurité.</p><div className="content-actions"><Link className="school-experiences-action" to="/sciences-jeunes#experimentation">Explorer Sciences & jeunes ↗</Link><Link className="text-link" to="/#ecole">Le parcours en RDC, de l’arrivée à la leçon ↗</Link></div></div>
        </div>
      </section>
    <TerritoriesSection eyebrow="04 — Les territoires et les établissements" />
    <div className="container editorial-page"><EditorialCTA title="Votre école souhaite développer son laboratoire ?" to="/contact?objet=ecole" label="Présenter un établissement" /></div>
  </div>;
}
