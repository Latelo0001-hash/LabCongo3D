import MapSection from "../../pages/Home/sections/MapSection";
import "../../styles/home-editorial.css";
import "../../pages/Home/home-summary.css";
import "../../pages/Home/home-reference.css";
export default function TerritoriesSection({ eyebrow }: { eyebrow?: string }) {
  return <div className="home-content home-summary home-reference"><div id="ecoles" className="home-summary-territories"><MapSection eyebrow={eyebrow} /></div></div>;
}
