import { Link } from "react-router-dom";
import PageIntro from "../../components/common/PageIntro";
import EditorialCTA from "../../components/common/EditorialCTA";
import ProgressionPath from "../../components/common/ProgressionPath";
import SchoolsSubnav from "../../components/common/SchoolsSubnav";
import { schoolMethod } from "../../data/schoolMethod";
import "./process.css";
import "../Schools/school-tabs.css";
export default function Process() {
  return <div className="school-approach-page">
    <PageIntro eyebrow="Notre approche" title="De l’école au laboratoire vivant." description="Cinq étapes pour construire la réponse avec l’établissement, préparer les équipements et accompagner leur utilisation dans la durée."><SchoolsSubnav /></PageIntro>
    <section id="parcours" className="approach-journey" aria-labelledby="material-journey"><div className="container editorial-page approach-journey-content"><div className="approach-journey-heading"><p className="eyebrow">La méthode LabCongo</p><h2 id="material-journey">Comprendre. Préparer. Installer. <em>Accompagner dans la durée.</em></h2><p>Chaque étape part des conditions réelles de l’établissement et des usages pédagogiques attendus.</p></div><ProgressionPath items={schoolMethod} /><Link className="text-link" to="/#le-voyage">Voir le voyage du matériel en images ↗</Link></div></section>
    <div className="container editorial-page"><section className="editorial-split editorial-band approach-next-step"><h2>Tester cette méthode à petite échelle.</h2><div><p>Le projet pilote précise le choix des écoles, ce qui sera testé et les indicateurs nécessaires avant d’étendre le modèle.</p><Link className="text-link" to="/projet-pilote">Découvrir le projet pilote ↗</Link></div></section><EditorialCTA title="Du matériel ou une expertise à partager ?" to="/nous-soutenir" label="Contribuer au projet" /></div>
  </div>;
}
