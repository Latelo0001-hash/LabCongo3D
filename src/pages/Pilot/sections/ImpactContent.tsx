import type { ReactNode } from "react";
import { Link } from "react-router-dom";
import ImpactIndicators from "../../../components/common/ImpactIndicators";
import { impactLevels, nationalChallenge } from "../../../data/editorialContent";

// « Pourquoi maintenant ? » ouvre la page du projet pilote ; les effets attendus, la mesure des résultats (passée par
// `children`), les indicateurs et le suivi de chaque établissement se lisent ensuite d'un seul tenant.
export function WhyNow() {
  return <section id="pourquoi-maintenant" className="editorial-split editorial-band"><div><p className="eyebrow">Pourquoi maintenant ?</p><h2>Renforcer les compétences et les responsabilités.</h2></div><div><p>La RDC emploie déjà beaucoup de Congolais. L’étape suivante : plus de Congolais aux postes techniques, scientifiques et de direction.</p><p>{nationalChallenge.conclusion}</p><Link className="text-link" to="/notre-vision#enjeu-national">L’enjeu pour la RDC ↗</Link></div></section>;
}

export default function ImpactContent({ children }: { children?: ReactNode }) {
  return <div id="impact" className="editorial-group">
      <section id="effets" className="color-stage" aria-labelledby="impact-results"><p className="eyebrow">03 — Les effets attendus</p><h2 id="impact-results">Du laboratoire aux compétences de demain.</h2><div className="impact-levels">{impactLevels.map((item) => <article key={item.number}><p className="eyebrow">{item.number} — {item.label}</p><h3>{item.title}</h3><p>{item.text}</p></article>)}</div></section>
      {children}
      <section id="suivi" className="impact-followup"><p className="eyebrow">04 — Les indicateurs et le suivi</p><h2>Des résultats à mesurer dans la durée.</h2><p>Ces effets sont des objectifs. Les résultats seront publiés au fil des interventions, avec leur source et leur période.</p><ImpactIndicators /></section>
      <section className="editorial-split editorial-band"><h2>Suivre chaque école.</h2><ol className="editorial-checklist"><li><strong>Avant.</strong> Décrire la salle, le matériel disponible et les besoins.</li><li><strong>Pendant.</strong> Noter les travaux, le matériel installé et la formation des enseignants.</li><li><strong>Après.</strong> Suivre les élèves, les enseignants, les travaux pratiques et l’état du matériel.</li><li><strong>Dans la durée.</strong> Évaluer les résultats et améliorer le modèle avant de l’étendre.</li></ol></section>
  </div>;
}
