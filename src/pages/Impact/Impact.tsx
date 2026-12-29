import { Link } from "react-router-dom";
import { Helmet } from "react-helmet-async";
import { ArrowDown, ArrowUpRight, Camera } from "lucide-react";
import EditorialCTA from "../../components/common/EditorialCTA";
import ImpactIndicators from "../../components/common/ImpactIndicators";
import ImpactBeforeAfter from "./components/ImpactBeforeAfter";
import ImpactProjectGallery from "./components/ImpactProjectGallery";
import SchoolComparisons from "../../components/gallery/SchoolComparisons";
import TestimonialsSection from "../Home/sections/TestimonialsSection";
import { publishedArticles, publishedProjects, articleCategories, displayDate } from "../../services/editorial";
import { getStatistics } from "../../services/publication";
import { getPublishedComparisons } from "../../services/comparisons";
import "../../styles/architecture.css";
import "./impact.css";

// Le titre suit le nombre réel de résultats publiés (avec source et période), jamais un nombre fixé d'avance.
const counts = ["Un", "Deux", "Trois", "Quatre", "Cinq", "Six", "Sept", "Huit", "Neuf", "Dix"];
const resultsTitle = (count: number) => count === 1 ? "Un repère pour suivre les usages." : `${counts[count - 1] ?? count} repères pour suivre les usages.`;

export default function Impact() {
  const articles = publishedArticles();
  const comparisons = getPublishedComparisons();
  const results = getStatistics();
  const completed = publishedProjects().filter((project) => project.status === "completed");
  const firstArchiveComparison = completed.find((project) => project.archive?.comparisons?.length);

  return (
    <div className="architecture-impact">
      <svg width="0" height="0" aria-hidden="true" className="impact-photo-filters">
        <filter id="impact-film-detail" colorInterpolationFilters="sRGB">
          <feConvolveMatrix
            kernelMatrix="0 -0.12 0 -0.12 1.48 -0.12 0 -0.12 0"
            preserveAlpha="true"
          />
        </filter>
      </svg>
      <Helmet>
        <title>Impact — LabCongo</title>
        <meta name="description" content="Découvrez les réalisations documentées à Kimbuta, Mama Yemo et Kintambo, ainsi que les indicateurs du projet pilote de LabCongo." />
      </Helmet>
      <header className="container impact-intro impact-intro-feature">
        <div className="impact-intro-copy">
          <p className="eyebrow">Impact · Les gestes et les parcours</p>
          <h1>Documenter les actions,<br /><em>comprendre ce qui change.</em></h1>
          <p>Des rapports et des images d’archives retracent les travaux menés à Kinshasa, de la réhabilitation d’une école à l’équipement de salles hospitalières.</p>
          <Link className="impact-intro-action" to="#projets-realises">
            Explorer la galerie <span className="impact-action-icon"><ArrowDown size={18} aria-hidden="true" /></span>
          </Link>
        </div>
        <figure className="impact-cover">
          <img src="/images/realisations/kintambo-dechargement-matadi.jpg" alt="Deux personnes sortent un fauteuil d’un conteneur de matériel hospitalier à Matadi" width="1440" height="1440" fetchPriority="high" />
          <figcaption><span>Matadi · Archives du projet</span><strong>Matériel pour l’hôpital de Kintambo</strong></figcaption>
        </figure>
      </header>

      <div className="container editorial-page">
        <section id="stories" className="impact-stories" aria-labelledby="impact-projects-title">
          <div id="projets-realises" className="impact-stories-heading">
            <p className="eyebrow"><Camera size={19} aria-hidden="true" /> Éducation et santé</p>
            <h2 id="impact-projects-title">Les réalisations en images</h2>
            <p>Les rapports et les photos d’archives documentent ces travaux à Kinshasa.</p>
          </div>
          <ImpactProjectGallery projects={completed} />
        </section>

        {firstArchiveComparison && (
          <ImpactBeforeAfter projects={completed} id={comparisons.length ? "avant-apres-archives" : "avant-apres"} />
        )}

        <section id="resultats" aria-labelledby="impact-results-title">
          <p className="eyebrow">Suivi du projet pilote</p>
          <h2 id="impact-results-title">{results.length ? resultsTitle(results.length) : "Comment LabCongo mesurera ses résultats."}</h2>
          <p>Le suivi porte sur les équipements, les élèves et la pratique pédagogique. Les données des écoles du projet pilote sont publiées après validation, avec leur source et leur période de référence.</p>
          {results.length > 0 && <ImpactIndicators photoCards />}
          <Link className="text-link" to="/projet-pilote#suivi">
            Les indicateurs du projet pilote <ArrowUpRight size={17} aria-hidden="true" />
          </Link>
        </section>

        <TestimonialsSection />
        {articles.length > 0 ? (
          <section id="actualites">
            <p className="eyebrow">Actualités</p>
            <h2>Les nouvelles du projet.</h2>
            <div className="architecture-news">
              {articles.map((article) => (
                <article key={article.id}>
                  <p className="eyebrow">{articleCategories[article.category]}</p>
                  <time dateTime={article.publishedAt}>{displayDate(article.publishedAt)}</time>
                  <h3><Link to={`/actualites/${encodeURIComponent(article.slug)}`}>{article.title}</Link></h3>
                  <p>{article.summary}</p>
                </article>
              ))}
            </div>
          </section>
        ) : <span id="actualites" className="impact-section-anchor" aria-hidden="true" />}
        {comparisons.length > 0 ? <SchoolComparisons /> : !firstArchiveComparison && (
          <span id="avant-apres" className="impact-section-anchor" aria-hidden="true" />
        )}

        <section id="rapport" className="impact-report-summary" aria-labelledby="impact-report-title">
          <div><p className="eyebrow">Rapport d’impact</p><h2 id="impact-report-title">Le bilan des actions.</h2></div>
          <div>
            <p>Le rapport d’impact présentera les actions, les écoles concernées et les leçons du suivi.</p>
            <Link className="text-link" to="/contact?objet=information">Demander une information <ArrowUpRight size={17} aria-hidden="true" /></Link>
          </div>
        </section>
        <EditorialCTA title="Participez aux prochaines étapes de LabCongo." to="/nous-soutenir" label="Soutenir LabCongo" />
      </div>
    </div>
  );
}
