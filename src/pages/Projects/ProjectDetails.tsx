import { Link, useParams } from "react-router-dom";
import { Helmet } from "react-helmet-async";
import { ArrowLeft } from "lucide-react";
import Gallery from "../../components/gallery/Gallery";
import UnavailableContent from "../../components/common/UnavailableContent";
import EditorialCTA from "../../components/common/EditorialCTA";
import {
  displayDate,
  projectStatuses,
  publishedProjects,
} from "../../services/editorial";
import { getPublishedSchools } from "../../features/schools/services/catalog";
export default function ProjectDetails() {
  const { slug } = useParams();
  const project = publishedProjects().find((item) => item.slug === slug);
  if (!project)
    return (
      <UnavailableContent
        title="Ce projet n’est pas disponible."
        to="/impact#projets-realises"
        label="Voir les réalisations"
      />
    );
  const { archive } = project;
  const schools = getPublishedSchools().filter((school) =>
    project.schoolIds.includes(school.id),
  );
  return (
    <article className="container editorial-page publication-detail">
      <Helmet>
        <title>{`${project.name} — LabCongo`}</title>
        <meta name="description" content={project.summary} />
      </Helmet>
      <header>
        {archive && (
          <Link className="text-link publication-back-link" to="/impact#projets-realises">
            <ArrowLeft size={17} aria-hidden="true" /> Toutes les réalisations
          </Link>
        )}
        <p className="eyebrow">
          {archive?.period ?? projectStatuses[project.status]} · {project.location}
        </p>
        <h1>{project.name}</h1>
        <p className="publication-lead">{project.summary}</p>
        {archive ? (
          <p className="publication-attribution">{archive.attribution}</p>
        ) : Number.isFinite(Date.parse(project.updatedAt)) && (
          <p className="publication-date">
            Mis à jour le{" "}
            <time dateTime={project.updatedAt}>
              {displayDate(project.updatedAt)}
            </time>
          </p>
        )}
      </header>
      {project.image && (
        <figure className="publication-figure">
          <img className="publication-cover" src={project.image.src} alt={project.image.alt} width="1200" height="720" />
          {project.image.credit && <figcaption>{project.image.credit}</figcaption>}
        </figure>
      )}
      <div className="publication-body">
        {project.sections.map((section, i) => (
          <section key={i}>
            <h2>{section.title}</h2>
            <p>{section.text}</p>
          </section>
        ))}
      </div>
      {schools.length > 0 && (
        <section>
          <h2>Les écoles concernées</h2>
          <ul className="school-project-links">
            {schools.map((school) => (
              <li key={school.id}>
                <Link
                  className="text-link"
                  to={`/ecoles/${encodeURIComponent(school.slug)}`}
                >
                  {school.name} ↗
                </Link>
              </li>
            ))}
          </ul>
        </section>
      )}
      {project.gallery && project.gallery.length > 0 && (
        <section>
          <h2>Le projet en images</h2>
          <Gallery images={project.gallery} />
        </section>
      )}
      {archive && (
        <section className="project-archive-sources" aria-labelledby="project-archive-sources-title">
          <h2 id="project-archive-sources-title">Sources documentaires</h2>
          <ul>{archive.sources.map((source) => <li key={source}>{source}</li>)}</ul>
        </section>
      )}
      <EditorialCTA
        to="/contact?objet=soutien"
        title="Accompagner la pratique des sciences."
      />
    </article>
  );
}
