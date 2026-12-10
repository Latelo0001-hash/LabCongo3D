import { Link } from "react-router-dom";
import FadeIn from "../animations/FadeIn";
import SchoolFilm from "../../features/film/SchoolFilm";
import "../../styles/home-editorial.css";
import "../../pages/Home/home-summary.css";
import "../../pages/Home/home-reference.css";
type Props = { id?: string; eyebrow?: string; title?: string; description?: string; to?: string; linkLabel?: string };
export default function SchoolExperienceSection({ id = "approche", eyebrow = "02 — Notre approche", title, description = "Le matériel n’est qu’un début. La formation, l’usage régulier et le suivi font la différence.", to = "/notre-approche", linkLabel = "Explorer la démarche" }: Props) {
  return <div className="home-content home-summary home-reference shared-school-experience"><section id={id} className="home-approach-film" aria-labelledby={`${id}-title`}><div className="process-section container"><FadeIn><div className="process-heading"><div><p className="eyebrow">{eyebrow}</p><h2 id={`${id}-title`}>{title ?? <>Équiper. Former. <em>Pérenniser.</em></>}</h2><p className="home-section-lead">{description}</p></div><Link to={to} className="text-link">{linkLabel} ↗</Link></div></FadeIn></div><SchoolFilm /></section></div>;
}
