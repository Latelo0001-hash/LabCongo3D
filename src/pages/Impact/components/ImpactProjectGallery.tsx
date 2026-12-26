import { Link } from "react-router-dom";
import { ArrowUpRight } from "lucide-react";
import Gallery from "../../../components/gallery/Gallery";
import type { Project } from "../../../types/project";

// Les paires avant / après ne sont plus dans les albums : elles ont leur propre parcours (ImpactBeforeAfter), où
// `#avant-apres-<projet>` mène au premier lieu du projet.
export default function ImpactProjectGallery({ projects }: { projects: readonly Project[] }) {
  return (
    <div className="impact-project-gallery">
      {projects.map((project) => {
        const cover = project.image;
        const gallery = project.gallery ?? [];
        const images = cover
          ? [{ id: `${project.id}-cover`, ...cover }, ...gallery.filter((image) => image.src !== cover.src)]
          : gallery;
        const titleId = `archive-title-${project.id}`;
        const comparisons = project.archive?.comparisons;

        return (
          <article key={project.id} id={project.id} className="impact-album" aria-labelledby={titleId}>
            <header className="impact-album-header">
              <div>
                <p className="impact-album-meta">{project.location}{project.archive && ` · ${project.archive.period}`}</p>
                <h3 id={titleId}>{project.name}</h3>
                <p>{project.summary}</p>
              </div>
              <div className="impact-album-links">
                {comparisons && comparisons.length > 0 && (
                  <Link className="text-link" to={`#avant-apres-${project.id}`} aria-label={`Voir l’avant et après — ${project.name}`}>
                    Avant et après
                  </Link>
                )}
                <Link
                  className="text-link"
                  to={`/projets/${encodeURIComponent(project.slug)}`}
                  aria-label={`Lire la fiche — ${project.name}`}
                >
                  Lire la fiche <ArrowUpRight size={17} aria-hidden="true" />
                </Link>
              </div>
            </header>
            <Gallery images={images} />
          </article>
        );
      })}
    </div>
  );
}
