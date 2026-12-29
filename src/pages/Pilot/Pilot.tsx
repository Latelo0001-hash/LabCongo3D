import "../Schools/school-tabs.css";
import SchoolsSubnav from "../../components/common/SchoolsSubnav";
import { Link } from "react-router-dom";
import PageIntro from "../../components/common/PageIntro";
import EditorialCTA from "../../components/common/EditorialCTA";
import ImpactIndicators from "../../components/common/ImpactIndicators";
import ApproachCards from "../../components/common/ApproachCards";
import { pilot, diagnosis } from "../../data/editorialContent";
export default function Pilot() {
  return <div className="school-pilot-page">
    <PageIntro eyebrow="Projet pilote" title={pilot.title} description="Tester le modèle dans quelques écoles avant de l’étendre."><SchoolsSubnav /></PageIntro>
    <div className="container editorial-page">
      <section id="pourquoi-maintenant"><p className="eyebrow">01 — Pourquoi un pilote ?</p><h2>Apprendre à petite échelle.</h2><p>{pilot.text} L’équipement, la formation et les usages sont testés ensemble, pour voir ce qui fait durer un laboratoire.</p><ApproachCards /></section>
      <section id="diagnostic" aria-labelledby="diagnostic-title"><p className="eyebrow">02 — Le choix des établissements</p><h2 id="diagnostic-title">{diagnosis.title}.</h2><p>{diagnosis.lead} Ce n’est pas une liste d’écoles déjà choisies.</p><div className="pilot-diagnostic-details">{diagnosis.axes.map(axis => <details key={axis.title}><summary>{axis.title}</summary><ul className="editorial-list">{axis.items.map(item => <li key={item}>{item}</li>)}</ul></details>)}</div></section>
      <section id="phases" aria-labelledby="pilot-phases"><p className="eyebrow">03 — Les étapes</p><h2 id="pilot-phases">Du pilote à l’extension du modèle.</h2><ol className="pilot-overview" aria-label="Les cinq phases prévues">{pilot.phases.map(phase => <li key={phase.id} id={`phase-${phase.id}`}><span>{phase.number}</span><h3>{phase.title}</h3></li>)}</ol><p>Le rythme dépend du diagnostic, du matériel disponible, de l’engagement des enseignants et du suivi.</p></section>
      <section id="suivi"><p className="eyebrow">04 — Mesurer et apprendre</p><h2>Évaluer avant d’étendre.</h2><p>Ce que LabCongo suivra. Ce ne sont pas encore des résultats.</p><ImpactIndicators /><div id="resultats" className="pilot-publication"><h3>Documenter avant de partager.</h3><p>Données et fiches d’écoles seront publiées après validation, avec leur source et leur période.</p><Link className="text-link" to="/impact">Consulter les publications sur l’impact ↗</Link></div></section>
      <EditorialCTA title="Votre école veut développer la pratique des sciences ?" to="/contact?objet=ecole" label="Présenter une école" />
    </div>
  </div>;
}
