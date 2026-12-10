import { Link } from "react-router-dom";
import { Helmet } from "react-helmet-async";
import { ArrowDown, ArrowUpRight, Camera } from "lucide-react";
import { PhotoImage } from "../../components/common/Photo";
import { sciencePhotos } from "../../data/sciencePhotos";
import EditorialCTA from "../../components/common/EditorialCTA";
import ImpactIndicators from "../../components/common/ImpactIndicators";
import ImpactProjectCards from "./components/ImpactProjectCards";
import SchoolComparisons from "../../components/gallery/SchoolComparisons";
import TestimonialsSection from "../Home/sections/TestimonialsSection";
import ExperienceSection from "../../components/common/ExperienceSection";
import { publishedArticles, publishedProjects, articleCategories, displayDate } from "../../services/editorial";
import { getStatistics } from "../../services/publication";
import { getPublishedComparisons } from "../../services/comparisons";
import "../../styles/architecture.css";
import "./impact.css";

export default function Impact() {
  const articles = publishedArticles();
  const comparisons = getPublishedComparisons();
  // Tant que rien n'est publié, la page ne présente ni chiffres ni projets comme des résultats : les indicateurs sont
  // décrits avec le projet pilote, et les fiches projets sont des aperçus de ce que sera une intervention.
  const results = getStatistics();
  const completed = publishedProjects().some((project) => project.status === "completed");
  return <div className="architecture-impact">
    <Helmet><title>Impact — LabCongo</title><meta name="description" content="Documenter les actions et comprendre ce qui change : résultats publiés, expérience antérieure de l’équipe, projets et rapport d’impact de LabCongo." /></Helmet>
    <header className="container impact-intro impact-intro-feature">
      <div className="impact-intro-copy"><p className="eyebrow">Impact · Les gestes et les parcours</p><h1>Documenter les actions,<br /><em>comprendre ce qui change.</em></h1><p>Le matériel, les personnes, les usages : voici comment LabCongo suit son impact.</p><Link className="impact-intro-action" to="#projets-realises">Les projets en images <span className="impact-action-icon"><ArrowDown size={18} aria-hidden="true" /></span></Link></div>
      <figure className="impact-cover"><PhotoImage photo={sciencePhotos.experimentation} priority sizes="(max-width: 760px) 86vw, 55vw" /><figcaption><span>La pratique au cœur du projet</span><strong>Observer.<br />Manipuler. Comprendre.</strong></figcaption></figure>
    </header>
    <div className="container editorial-page">
      <section id="resultats" aria-labelledby="impact-results-title"><p className="eyebrow">01 — Nos résultats</p>{results.length ? <><h2 id="impact-results-title">Quatre repères pour suivre les usages.</h2><p>Le suivi porte sur les équipements, les élèves et la pratique pédagogique. Les données chiffrées sont publiées avec leur source et leur période de référence après validation.</p><ImpactIndicators photoCards /></> : <><h2 id="impact-results-title">Des résultats publiés après validation.</h2><p>Aucun résultat n’est encore publié. Les premières données viendront des écoles du projet pilote, avec leur source et leur période. Les quatre indicateurs suivis sont présentés dans le projet pilote.</p></>}<Link className="text-link" to="/projet-pilote#suivi">{results.length ? "Comprendre la méthode de suivi" : "Les indicateurs du projet pilote"} <ArrowUpRight size={17} aria-hidden="true" /></Link></section>
    </div>
    <ExperienceSection id="dialyse" eyebrow="02 — Une expérience antérieure : le projet de dialyse" details />
    <div className="container editorial-page">
      <section id="stories" className="impact-stories" aria-labelledby="impact-projects-title"><div className="impact-stories-heading"><div><p className="eyebrow"><Camera size={19} aria-hidden="true" />{completed ? "03 — Projets réalisés" : "03 — Les projets à venir"}</p><h2 id="impact-projects-title">{completed ? <>Les projets,<br /><em>en détail.</em></> : <>À quoi ressemblera<br /><em>un projet.</em></>}</h2></div><Link className="text-link" to="/contact?objet=information">Présenter un projet <ArrowUpRight size={17} aria-hidden="true" /></Link></div><ImpactProjectCards /><TestimonialsSection /></section>
      {articles.length > 0 ? <section id="actualites"><p className="eyebrow">04 — Actualités</p><h2>Les nouvelles du projet.</h2><div className="architecture-news">{articles.map(article => <article key={article.id}><p className="eyebrow">{articleCategories[article.category]}</p><time dateTime={article.publishedAt}>{displayDate(article.publishedAt)}</time><h3><Link to={`/actualites/${encodeURIComponent(article.slug)}`}>{article.title}</Link></h3><p>{article.summary}</p></article>)}</div></section> : <span id="actualites" className="impact-section-anchor" aria-hidden="true" />}
      {comparisons.length > 0 ? <SchoolComparisons /> : <span id="avant-apres" className="impact-section-anchor" aria-hidden="true" />}
      <section id="rapport" className="impact-report-summary" aria-labelledby="impact-report-title"><div><p className="eyebrow">{articles.length ? "05" : "04"} — Rapport d’impact</p><h2 id="impact-report-title">Le bilan des actions.</h2></div><div><p>Le rapport d’impact n’est pas encore disponible. Il présentera les actions, les écoles concernées et les leçons du suivi.</p><Link className="text-link" to="/contact?objet=information">Demander une information <ArrowUpRight size={17} aria-hidden="true" /></Link></div></section>
      <EditorialCTA title="Participez aux prochaines étapes de LabCongo." to="/nous-soutenir" label="Soutenir LabCongo" />
    </div>
  </div>;
}
