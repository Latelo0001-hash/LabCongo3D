import { NavLink } from "react-router-dom";
import { schoolPages } from "../../data/navigation";

// Sous-navigation de la rubrique « LabCongo dans les écoles » : vue d'ensemble, approche détaillée, projet pilote.
export default function SchoolsSubnav() {
  return <nav className="content-subnav schools-subnav" aria-label="LabCongo dans les écoles">
    {schoolPages.map((page) => <NavLink key={page.to} to={page.to} end>{page.label}</NavLink>)}
  </nav>;
}
