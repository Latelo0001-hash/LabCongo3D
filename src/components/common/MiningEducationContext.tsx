import { educationSource, miningSummary } from "../../data/educationStatistics";

// Deux cartes, deux messages : où LabCongo veut agir, et ce qui manque. Aucune statistique publique ne recense les
// laboratoires scolaires : pas de carte sans chiffre.
const count = new Intl.NumberFormat("fr-FR");
const millions = count.format(Math.round(miningSummary.pupils / 100000) / 10);
const share = Math.round(miningSummary.pupilsShare * 100);

export default function MiningEducationContext() {
  return <div className="mining-education-context">
    <p><strong>Relier les minerais aux compétences locales.</strong> Pour développer l’enseignement technique, il faut des salles de pratique, du matériel qui fonctionne et des enseignants formés.</p>
    <div className="mining-context-facts">
      <article><strong>{miningSummary.provinces} provinces minières</strong><span>LabCongo veut y agir en priorité. Elles comptent {millions} millions d’élèves du secondaire, {share} % du pays.</span></article>
      <article><strong>Moins de {Math.ceil(miningSummary.maxElectricityElsewhere)} %</strong><span>des écoles secondaires ont l’électricité, dans {miningSummary.provincesElsewhere} de ces provinces. Sans courant, beaucoup d’expériences sont impossibles.</span></article>    </div>
    <p className="mining-context-source">Écoles secondaires, 2023–2024. Source : <a href={educationSource.url}>{educationSource.title}</a>, {educationSource.publisher}. Électricité : toutes ces provinces sauf le Haut-Katanga et le Lualaba.</p>
  </div>;
}
