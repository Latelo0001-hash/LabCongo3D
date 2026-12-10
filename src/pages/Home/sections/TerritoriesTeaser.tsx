import MiningEducationContext from "../../../components/common/MiningEducationContext";
import "./territories.css";
import { Link } from "react-router-dom";
import { ArrowUpRight } from "lucide-react";

// Résumé : la carte interactive des provinces est sur la page « LabCongo dans les écoles ».
export default function TerritoriesTeaser() {
  return <div id="territoires" className="home-summary-territories home-territories-teaser">
    <section className="container" aria-labelledby="home-territories-title">
      <div className="home-summary-heading">
        <div>
          <p className="eyebrow">05 — Les territoires et les établissements</p>
          <h2 id="home-territories-title">Des territoires riches en minerais. <em>Des compétences à développer.</em></h2>
          <p className="home-section-lead">LabCongo veut faire pratiquer les sciences aux jeunes des provinces minières. La carte montre les conditions d’enseignement dans chaque province.</p>
        </div>
      </div>
      <MiningEducationContext />
      <div className="content-actions"><Link className="text-link" to="/labcongo-dans-les-ecoles#carte-rdc">Explorer la carte des provinces <ArrowUpRight size={18} aria-hidden="true" /></Link></div>
    </section>
  </div>;
}
