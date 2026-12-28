import { Link } from "react-router-dom";
import EditorialCTA from "../../components/common/EditorialCTA";
import ProgressionPath from "../../components/common/ProgressionPath";
import { MotifField } from "../../components/motifs/LabMotifs";
import { schoolMethod } from "../../data/schoolMethod";
import "./process.css";

// `short` : version résumée pour la page d’accueil, avec un lien vers la page « Notre approche ».
export default function ApproachContent({ eyebrow = "La méthode LabCongo", short = false }: { eyebrow?: string; short?: boolean }) {
  const steps = short ? schoolMethod.map((step) => ({ ...step, tagline: "", text: step.summary })) : schoolMethod;
  return (
    <>
      <section id="parcours" className="approach-journey has-motifs" aria-labelledby="material-journey">
        <MotifField set="impact" texture="dots" drift={false} />
        <div className="container editorial-page approach-journey-content">
          <div className="approach-journey-heading">
            <p className="eyebrow">{eyebrow}</p>
            <h2 id="material-journey">Comprendre. Préparer. Installer. <em>Accompagner dans la durée.</em></h2>
            <p>{short ? "Chaque étape part des besoins réels de l’école." : "Chaque étape part des conditions réelles de l’établissement et des usages pédagogiques attendus."}</p>
          </div>
          <ProgressionPath items={steps} />
          {short
            ? <Link className="text-link" to="/notre-approche">Voir l’approche en détail ↗</Link>
            : <Link className="text-link" to="/#le-voyage">Voir le voyage du matériel en images ↗</Link>}
        </div>
      </section>
      <div className="container editorial-page approach-contribution">
        <EditorialCTA title="Du matériel ou une expertise à partager ?" text="Parlons-en." to="/nous-soutenir" label="Contribuer au projet" />
      </div>
    </>
  );
}
