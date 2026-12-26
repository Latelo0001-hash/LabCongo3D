import { Link } from "react-router-dom";
import EditorialCTA from "../../components/common/EditorialCTA";
import ProgressionPath from "../../components/common/ProgressionPath";
import { MotifField } from "../../components/motifs/LabMotifs";
import { schoolMethod } from "../../data/schoolMethod";
import "./process.css";

export default function ApproachContent({ eyebrow = "La méthode LabCongo" }: { eyebrow?: string }) {
  return (
    <>
      <section id="parcours" className="approach-journey has-motifs" aria-labelledby="material-journey">
        <MotifField set="impact" texture="dots" drift={false} />
        <div className="container editorial-page approach-journey-content">
          <div className="approach-journey-heading">
            <p className="eyebrow">{eyebrow}</p>
            <h2 id="material-journey">Comprendre. Préparer. Installer. <em>Accompagner dans la durée.</em></h2>
            <p>Chaque étape part des conditions réelles de l’établissement et des usages pédagogiques attendus.</p>
          </div>
          <ProgressionPath items={schoolMethod} />
          <Link className="text-link" to="/#le-voyage">Voir le voyage du matériel en images ↗</Link>
        </div>
      </section>
      <div className="container editorial-page approach-contribution">
        <EditorialCTA title="Du matériel ou une expertise à partager ?" to="/nous-soutenir" label="Contribuer au projet" />
      </div>
    </>
  );
}
