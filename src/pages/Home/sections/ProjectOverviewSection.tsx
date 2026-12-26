import { Link } from "react-router-dom";
import { ArrowUpRight, CircleCheck } from "lucide-react";
import { association, context } from "../../../data/editorialContent";
import { homeSchoolPhotos } from "../../../data/homeSchoolPhotos";
import { PhotoImage } from "../../../components/common/Photo";
import { MotifField } from "../../../components/motifs/LabMotifs";
export default function ProjectOverviewSection() {
  return <section id="decouvrir" className="home-project-overview container has-motifs" aria-labelledby="home-overview-title">
    <MotifField set="impact" texture="dots" drift={false} bleed />
    <div className="home-overview-collage" aria-label="La pratique des sciences en images">
      <figure className="home-overview-photo-main"><PhotoImage photo={homeSchoolPhotos.practical} sizes="(max-width: 760px) 80vw, 40vw" /></figure>
      <figure className="home-overview-photo-inset"><PhotoImage photo={homeSchoolPhotos.laboratory} sizes="(max-width: 760px) 45vw, 24vw" /></figure>
    </div>
    <div className="home-overview-heading" id="enjeux">
      <div><p className="eyebrow">01 — Le besoin et notre mission</p><h2 id="home-overview-title">Les sciences s’apprennent <em>par la pratique.</em></h2><p>{context.paragraphs[0]}</p></div>
      <div className="home-overview-response" id="mission"><p className="eyebrow">La réponse de LabCongo</p><h3>Observer. Manipuler. Expérimenter.</h3><p>{association.response}</p></div>
      <ul className="home-overview-needs">{context.findings.map(item => <li key={item.title}><CircleCheck size={20} strokeWidth={1.5} aria-hidden="true" />{item.title}</li>)}</ul>
      <Link className="text-link home-reference-button" to="/notre-vision">Découvrir LabCongo <ArrowUpRight size={18} aria-hidden="true" /></Link>
    </div>
  </section>;
}
