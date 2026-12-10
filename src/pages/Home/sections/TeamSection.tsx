import { Link } from "react-router-dom";
import { ArrowUpRight, Mail } from "lucide-react";
import { team } from "../../../data/presentation";
import { site } from "../../../config/site";
import { MotifField } from "../../../components/motifs/LabMotifs";
import TeamCards from "../../../components/common/TeamCards";
export default function TeamSection() {
  return <section className="home-team-section container has-motifs" id="equipe" aria-labelledby="home-team-title">
    <MotifField set="impact" texture="dots" drift={false} bleed />
    <div className="home-summary-heading"><div><p className="eyebrow">08 — Notre équipe · Les visages de LabCongo</p><h2 id="home-team-title">Les personnes qui portent <em>LabCongo.</em></h2></div><Link className="text-link" to="/notre-vision#equipe">Rencontrer l’équipe <ArrowUpRight size={18} aria-hidden="true" /></Link></div>
    <TeamCards members={team} />
    <div className="home-team-information"><a href={`mailto:${site.email}`}><Mail size={18} aria-hidden="true" />{site.email}</a><Link to="/mentions-legales">Informations sur LabCongo</Link><Link to="/confidentialite">Confidentialité des échanges</Link></div>
  </section>;
}
