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
    <PageIntro eyebrow="Projet pilote" title={pilot.title} description="Tester le modèle dans quelques écoles, observer ses usages et tirer les enseignements avant son extension."><SchoolsSubnav /></PageIntro>
    <div className="container editorial-page">
      <section id="pourquoi-maintenant"><p className="eyebrow">01 — Pourquoi un pilote ?</p><h2>Apprendre à petite échelle.</h2><p>{pilot.text}</p><p>Le pilote doit permettre de vérifier l’adéquation du matériel, l’accompagnement des enseignants et les conditions de fonctionnement du laboratoire.</p></section>
      <section id="diagnostic" aria-labelledby="diagnostic-title"><p className="eyebrow">02 — Le choix des établissements</p><h2 id="diagnostic-title">{diagnosis.title}.</h2><p>{diagnosis.lead} Le diagnostic éclaire la sélection et les priorités ; il ne constitue pas une liste d’écoles déjà retenues.</p><div className="pilot-diagnostic-details">{diagnosis.axes.map(axis => <details key={axis.title}><summary>{axis.title}</summary><ul className="editorial-list">{axis.items.map(item => <li key={item}>{item}</li>)}</ul></details>)}</div></section>
      <section id="effets"><p className="eyebrow">03 — Ce qui sera testé</p><h2>L’équipement, la formation et les usages.</h2><p>Les trois piliers sont mis à l’épreuve ensemble, pour comprendre ce qui permet au laboratoire de fonctionner dans la durée.</p><ApproachCards /></section>
      <section id="phases" aria-labelledby="pilot-phases"><p className="eyebrow">04 — Déroulement et conditions de réussite</p><h2 id="pilot-phases">Du pilote à l’extension du modèle.</h2><ol className="learning-path pilot-phases">{pilot.phases.map(phase => <li key={phase.id} id={`phase-${phase.id}`}><span className="editorial-number">{phase.number}</span><div><h3>{phase.title}</h3><p>{phase.text}</p></div></li>)}</ol><p>La progression dépend du diagnostic, de la disponibilité des équipements, de l’engagement des encadreurs et des enseignements du suivi.</p></section>
      <section id="suivi"><p className="eyebrow">05 — Mesurer et apprendre</p><h2>Évaluer avant d’étendre.</h2><p>Ces indicateurs servent à suivre le pilote. Ils ne présentent pas des résultats déjà obtenus.</p><ImpactIndicators /><div id="resultats" className="pilot-publication"><h3>Documenter avant de partager.</h3><p>Les données et les fiches d’écoles seront publiées après validation, avec leur source et leur période de référence.</p><Link className="text-link" to="/impact">Consulter les publications sur l’impact ↗</Link></div></section>
      <EditorialCTA title="Votre école veut développer la pratique des sciences ?" to="/contact?objet=ecole" label="Présenter une école" />
    </div>
  </div>;
}
