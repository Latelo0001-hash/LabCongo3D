import { School, Users, Zap, CalendarDays, ArrowUpRight } from "lucide-react";
import { Link } from "react-router-dom";
import { educationSource, nationalSecondaryStats } from "../../../data/educationStatistics";
import { homeSchoolPhotos } from "../../../data/homeSchoolPhotos";
import { sciencePhotos } from "../../../data/sciencePhotos";
import type { NarrativePhoto } from "../../../features/experience/photos";

function FigureBackground({ photo }: { photo: NarrativePhoto }) {
  return <img className="figures-photo" src={photo.src} srcSet={`${photo.small} 640w, ${photo.src} ${photo.width}w`} sizes="(max-width: 760px) 90vw, 30vw" alt="" loading="lazy" decoding="async" />;
}

const number = new Intl.NumberFormat("fr-FR");
export default function KeyFiguresSection() {
  return <section id="chiffres" className="container home-key-figures" aria-labelledby="home-figures-title">
    <div className="figures-heading"><div><p className="eyebrow">02 — Chiffres clés · Le contexte en RDC</p><h2 id="home-figures-title">Comprendre l’échelle <em>des besoins.</em></h2></div><span className="figures-period"><CalendarDays size={17} aria-hidden="true" />Année scolaire 2023–2024</span></div>
    <div className="architecture-stats">
      <article><FigureBackground photo={homeSchoolPhotos.laboratory} /><span className="figures-icon"><School size={24} aria-hidden="true" /></span><strong>{number.format(nationalSecondaryStats.schools)}</strong><h3>Écoles secondaires recensées</h3><p>Écoles ayant répondu au recensement national.</p></article>
      <article><FigureBackground photo={homeSchoolPhotos.practical} /><span className="figures-icon"><Users size={24} aria-hidden="true" /></span><strong>{number.format(nationalSecondaryStats.pupils)}</strong><h3>Élèves du secondaire</h3><p>Élèves déclarés par les écoles recensées.</p></article>
      <article className="figures-energy"><FigureBackground photo={sciencePhotos.energie} /><span className="figures-icon"><Zap size={24} aria-hidden="true" /></span><strong>{number.format(nationalSecondaryStats.electricity)} %</strong><h3>Accès à l’électricité</h3><p>Part des écoles secondaires disposant de l’électricité.</p><div className="figures-meter" aria-hidden="true"><span style={{ width: `${nationalSecondaryStats.electricity}%` }} /></div></article>
    </div>
    <p className="architecture-source"><a href={educationSource.url}>{educationSource.title}</a></p>
    <div className="content-actions"><Link className="text-link" to="/labcongo-dans-les-ecoles#carte-rdc">Explorer les données par province <ArrowUpRight size={17} aria-hidden="true" /></Link></div>
  </section>;
}
