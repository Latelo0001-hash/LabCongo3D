import { Link } from "react-router-dom";
export default function EditorialCTA({
  id,
  title = "Une place pour chaque contribution.",
  text = "Du matériel, une école à aider ou une compétence à partager ? Parlons-en.",
  to = "/contact",
  label = "Échanger avec LabCongo",
}: {
  id?: string;
  title?: string;
  text?: string;
  to?: string;
  label?: string;
}) {
  return (
    <aside id={id} className="editorial-cta">
      <div>
        <p className="eyebrow">Construire ensemble</p>
        <h2>{title}</h2>
        <p>{text}</p>
      </div>
      <Link className="button" to={to}>
        {label} ↗
      </Link>
    </aside>
  );
}
