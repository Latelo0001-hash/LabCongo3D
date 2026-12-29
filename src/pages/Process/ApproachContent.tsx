import { Link } from "react-router-dom";
import EditorialCTA from "../../components/common/EditorialCTA";
import ProgressionPath from "../../components/common/ProgressionPath";
import { MotifField } from "../../components/motifs/LabMotifs";
import { schoolMethod } from "../../data/schoolMethod";
import { sciencePhotos } from "../../data/sciencePhotos";
import "./process.css";

const background = sciencePhotos.clubs;

// Section identique sur l’accueil et sur « Notre approche » (textes, photo de fond, couleurs, polices).
// `short` ne change que le lien du bas : vers « Notre approche » depuis l’accueil, vers le voyage du matériel ailleurs.
export default function ApproachContent({ eyebrow = "La méthode LabCongo", short = false }: { eyebrow?: string; short?: boolean }) {
  return (
    <div id="approche" className="home-approach-film">
      <div className="home-still-backdrop" aria-hidden="true">
        <img
          src={background.src}
          srcSet={`${background.small} 640w, ${background.src} ${background.width}w`}
          sizes="100vw"
          width={background.width}
          height={background.height}
          alt=""
          loading="lazy"
          decoding="async"
        />
      </div>
      <section id="parcours" className="approach-journey has-motifs" aria-labelledby="material-journey">
        <MotifField set="impact" texture="dots" drift={false} />
        <div className="container editorial-page approach-journey-content">
          <div className="approach-journey-heading">
            <p className="eyebrow">{eyebrow}</p>
            <h2 id="material-journey">Comprendre. Préparer. Installer. <em>Accompagner dans la durée.</em></h2>
            <p>Chaque étape part des besoins réels de l’école.</p>
          </div>
          <ProgressionPath items={schoolMethod} />
          {short
            ? <Link className="text-link" to="/notre-approche">Voir l’approche en détail ↗</Link>
            : <Link className="text-link" to="/#le-voyage">Voir le voyage du matériel en images ↗</Link>}
        </div>
      </section>
      <div className="container editorial-page approach-contribution">
        <EditorialCTA title="Du matériel ou une expertise à partager ?" text="Parlons-en." to="/nous-soutenir" label="Contribuer au projet" />
      </div>
    </div>
  );
}
