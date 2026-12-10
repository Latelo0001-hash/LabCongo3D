import { Helmet } from "react-helmet-async";
import { useNavigate } from "react-router-dom";
import ReadingMorphCard from "../../components/ui/reading-morph-card";
import { MotifField } from "../../components/motifs/LabMotifs";
import TeamCards from "../../components/common/TeamCards";
import { Building2, GraduationCap, Compass, ArrowUpRight, Check, FlaskConical, Sprout } from "lucide-react";
import { PhotoImage } from "../../components/common/Photo";
import { Link } from "react-router-dom";
import EditorialCTA from "../../components/common/EditorialCTA";
import { sciencePhotos } from "../../data/sciencePhotos";
import { homeSchoolPhotos } from "../../data/homeSchoolPhotos";
import { team } from "../../data/presentation";
import { association, context, nationalChallenge, strategicFields } from "../../data/editorialContent";
import "./about.css";
import { educationSource, miningProvinceCodes, miningSummary } from "../../data/educationStatistics";
import { provinces } from "../../data/provinces";

// Chiffres officiels du secondaire (Annuaire statistique 2023-2024), calculés depuis les données par province.
const statCount = new Intl.NumberFormat("fr-FR");
const nationalFigures = [
  { value: `${statCount.format(Math.round(miningSummary.pupils / 100000) / 10)} millions`, label: `d’élèves du secondaire dans les ${miningSummary.provinces} provinces minières, près de la moitié des élèves du pays.` },
  { value: `Moins de ${Math.ceil(miningSummary.maxElectricityElsewhere)}\u00a0%`, label: `des écoles secondaires ont l’électricité dans ${miningSummary.provincesElsewhere} des ${miningSummary.provinces} provinces minières, hors Haut-Katanga et Lualaba.` },
  { value: "Aucun", label: "chiffre officiel sur les laboratoires scolaires : l’annuaire statistique national ne les recense pas." },
];
const miningProvinceNames = new Intl.ListFormat("fr", { type: "conjunction" }).format(
  miningProvinceCodes.map((code) => provinces.find((province) => province.code === code)?.name ?? code),
);

const findingIcons = [Building2, GraduationCap, Compass];



export default function About() {
  const navigate = useNavigate();
  return <div className="about-page">
    <Helmet><title>Notre vision — LabCongo</title><meta name="description" content="Pourquoi LabCongo, l’enjeu national, la mission et l’équipe : transformer la richesse du pays en compétences par la pratique des sciences." /></Helmet>
    <div className="container editorial-page about-opening">
      <section id="vision" className="about-vision-feature" aria-labelledby="about-vision-title">
        <div className="about-vision-collage">
          <figure className="about-vision-main"><PhotoImage photo={sciencePhotos.metiers} sizes="(max-width: 760px) 80vw, 38vw" /></figure>
          <figure className="about-vision-inset"><PhotoImage photo={homeSchoolPhotos.microscope} sizes="(max-width: 760px) 44vw, 20vw" /></figure>
        </div>
        <div className="about-vision-copy">
          <p className="eyebrow"><Compass size={21} aria-hidden="true" />01 — Notre vision</p>
          <h1 id="about-vision-title">Transformer la richesse du pays <em>en compétences.</em></h1>
          <p>{nationalChallenge.lead}</p><p className="about-vision-action"><strong>{nationalChallenge.action}</strong></p>
          <div className="about-vision-values"><div><span><FlaskConical size={25} aria-hidden="true" /></span><strong>Apprendre par la pratique</strong></div><div><span><Sprout size={25} aria-hidden="true" /></span><strong>Préparer l’avenir</strong></div></div>
          <ul className="about-vision-commitments">{association.services.slice(0, 3).map(service => <li key={service}><Check size={16} aria-hidden="true" /><span>{service}</span></li>)}</ul>
          <Link className="button" to="/labcongo-dans-les-ecoles">Découvrir notre modèle <ArrowUpRight size={17} aria-hidden="true" /></Link>
        </div>
      </section>
    </div>
      <section id="enjeu-national" className="about-national about-national-morph about-national-complete" aria-label="Notre vision · L’enjeu national">
        <div className="container">
          <ReadingMorphCard title="L’enjeu national" author="Notre vision · République démocratique du Congo" className="national-complete-card"
            scenes={[sciencePhotos.minerais, sciencePhotos.materiaux, sciencePhotos.experimentation, sciencePhotos.metiers]}
            stats={[
              { value: `${Math.round(miningSummary.pupils / 100000) / 10} M`, label: "Élèves*" },
              { value: `< ${Math.ceil(miningSummary.maxElectricityElsewhere)} %`, label: "Électricité*" },
              { value: "N. D.", label: "Laboratoires*" },
              { value: "2023–24", label: "Annuaire", restOnly: true },
            ]}
            expandedContent={<div className="national-card-editorial">
              <div className="national-card-columns">
                <div><p>{nationalChallenge.text}</p><ul className="national-card-sectors">{strategicFields.map(field => <li key={field}>{field}</li>)}</ul><p>{nationalChallenge.conclusion}</p></div>
                <div className="national-card-data"><p className="national-card-data-label">* Comprendre les chiffres · 2023–2024</p><ul>{nationalFigures.map(figure => <li key={figure.value}><strong>{figure.value}</strong><span>{figure.label}</span></li>)}</ul></div>
              </div>
              <p className="national-card-source">Source : <a href={educationSource.url} target="_blank" rel="noreferrer">{educationSource.title}</a>, {educationSource.publisher} (juin 2026), enseignement secondaire. Provinces minières retenues : {miningProvinceNames}.</p>
            </div>}
            resumeLabel="Notre réponse" onResume={() => navigate("/labcongo-dans-les-ecoles")} width="100%" height="580px" fontHref={null} />
        </div>
      </section>
    <div className="container editorial-page about-body">
      <section id="constat" className="about-context" aria-labelledby="about-context-title">
        <div className="about-section-heading">
          <div><p className="eyebrow">02 — Pourquoi LabCongo ?</p><h2 id="about-context-title">{context.title}.</h2></div>
          <div>{context.paragraphs.map((text) => <p key={text}>{text}</p>)}</div>
        </div>
        <div className="about-findings">{context.findings.map((item, index) => {
          const Icon = findingIcons[index];
          return <article key={item.title}><span className="about-icon"><Icon size={25} strokeWidth={1.5} aria-hidden="true" /></span><h3>{item.title}</h3><p>{item.text}</p></article>;
        })}</div>
      </section>
    </div>
    <div className="container editorial-page about-body about-mission-body">

      <section id="mission" className="about-mission" aria-labelledby="about-mission-title">
        <div className="about-section-heading"><div><p className="eyebrow">03 — Notre mission</p><h2 id="about-mission-title">Observer, manipuler, expérimenter.</h2></div><p>{association.ambition}</p></div>
        <div className="about-mission-grid">
          <figure className="editorial-photograph about-mission-photo"><PhotoImage photo={homeSchoolPhotos.microscope} sizes="(max-width: 760px) 90vw, 40vw" /></figure>
          <div className="about-mission-panel"><p className="eyebrow">Notre mission</p><p className="about-mission-statement">{association.mission}</p><p>{association.response}</p><ul className="editorial-list">{association.services.map((service) => <li key={service}>{service}</li>)}</ul><Link className="text-link" to="/notre-approche">Découvrir notre approche <ArrowUpRight size={17} aria-hidden="true" /></Link></div>
        </div>
      </section>
    </div>
    <div className="container editorial-page about-body">

      <section id="approche" className="editorial-split editorial-band" aria-labelledby="vision-approach-title"><div><p className="eyebrow">04 — Notre approche</p><h2 id="vision-approach-title">Équiper. Former. Pérenniser.</h2></div><div><p>Trois piliers : équiper des laboratoires, former les enseignants, et ouvrir aux jeunes la voie des études et des métiers scientifiques.</p><div className="content-actions"><Link className="text-link" to="/notre-approche">Notre approche en détail ↗</Link><Link className="text-link" to="/labcongo-dans-les-ecoles">Le modèle dans les écoles ↗</Link></div></div></section>
      <section id="equipe" className="about-team has-motifs" aria-labelledby="about-team-title">
        <MotifField set="impact" texture="dots" drift={false} />
        <div className="about-team-heading"><div><p className="eyebrow">05 — Notre équipe</p><h2 id="about-team-title">Les personnes qui portent LabCongo.</h2></div></div>
        <TeamCards members={team} />
      </section>
      <EditorialCTA title="Créer les conditions pour apprendre." to="/nous-soutenir" label="Nous soutenir" />
    </div>
  </div>;
}
