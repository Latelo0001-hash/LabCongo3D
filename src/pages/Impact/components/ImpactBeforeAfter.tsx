import { useEffect, useMemo, useRef, useState } from "react";
import type { CSSProperties } from "react";
import type { GalleryImage, ImageComparison } from "../../../types/gallery";
import type { Project } from "../../../types/project";
import "../impactBeforeAfter.css";

// Parcours avant / après de la page Impact : une scène reste à l'écran pendant le défilement et chaque lieu passe de
// l'avant à l'après au rythme du défilement, jamais tout seul. Ordre chronologique ; le parcours finit sur les élèves.
// « wipe » : une ligne traverse l'image de gauche à droite et dévoile l'après (même pièce, photos recalées ci-dessous) ;
// « fade » : fondu, pour les paires dont le cadrage diffère. Entre deux lieux, le suivant apparaît en fondu sur le
// précédent : une image reste toujours à l'écran. Le bureau de Kimbuta reste dans l'album : sa photo « après » montre une
// pièce qui paraît inachevée. Les images remplissent la scène, qui garde la largeur de la section : pas tout l'écran, la
// définition des archives ne le permet pas (choix de l'utilisateur ; les vues de Kimbuta font 616 px de large). Les textes
// sont posés sur la photo, sur un voile sombre côté texte. Les deux vues vides de Mama Yemo sont des reconstitutions.

// Position d'une photo dans l'image 3:2, en % de celle-ci (recalage de deux vues d'une même pièce). L'image 3:2 couvre la
// scène ; `focus` (0–1) est le point de l'image gardé à l'écran quand elle est recadrée sur les côtés. Sur téléphone, où
// l'image remplit l'écran, la caméra la parcourt plutôt de gauche à droite (`--pan`), pour qu'on la voie en entier.
type Placement = { left: number; top: number; width: number; height: number };
type Step = { comparison: string; mode: "wipe" | "fade"; focus: number; panorama?: boolean; before?: Placement; intermediate?: Placement };
const steps: readonly Step[] = [
  // Kintambo : photo carrée (janvier) et photo 16:9 (décembre) de la même salle, recalées sur le mur du fond.
  {
    comparison: "kintambo-salle",
    mode: "wipe",
    focus: 0.53,
    before: { left: 0, top: -17.5, width: 100, height: 150 },
    intermediate: { left: -14.1, top: -15.6, width: 155.5, height: 131.2 },
  },
  { comparison: "mama-yemo-salle", mode: "wipe", focus: 0.73 },
  { comparison: "kimbuta-cour", mode: "fade", focus: 0.5, panorama: true },
  { comparison: "kimbuta-facades", mode: "fade", focus: 0.55, panorama: true },
  { comparison: "kimbuta-classes", mode: "fade", focus: 0.62, panorama: true },
];

// Défilement par lieu, en hauteurs d'écran (garder les passages sans texte courts).
const per = 0.9;
const enter = 0.14; // fondu d'un lieu sur le précédent
const clamp = (value: number) => Math.min(1, Math.max(0, value));
const seg = (t: number, from: number, to: number) => clamp((t - from) / (to - from));

type Chapter = { step: Step; comparison: ImageComparison; project: Project; start: number; duration: number };

function chaptersFrom(projects: readonly Project[]): Chapter[] {
  let start = 0;
  return steps.flatMap((step) => {
    for (const project of projects) {
      const comparison = project.archive?.comparisons?.find((item) => item.id === step.comparison);
      if (comparison) {
        const duration = step.panorama ? 2.2 : 1;
        const chapter = { step, comparison, project, start, duration };
        start += duration;
        return [chapter];
      }
    }
    return [];
  });
}

const place = (placement?: Placement): CSSProperties | undefined =>
  placement && {
    left: `${placement.left}%`,
    top: `${placement.top}%`,
    width: `${placement.width}%`,
    height: `${placement.height}%`,
  };

function Photo({ image, placement, eager }: { image: GalleryImage; placement?: Placement; eager: boolean }) {
  return (
    <img
      className={placement ? "iba-placed" : undefined}
      style={place(placement)}
      src={image.detailSrc ?? image.src}
      alt={image.alt}
      loading={eager ? "eager" : "lazy"}
      decoding="async"
      draggable={false}
    />
  );
}

const heading = (eyebrow: string, intro: string) => (
  <div className="iba-heading">
    <p className="eyebrow">{eyebrow}</p>
    <h2 id="impact-before-after-title">Ce qui a changé, <em>lieu par lieu.</em></h2>
    <p>{intro}</p>
  </div>
);

const number = (index: number) => String(index + 1).padStart(2, "0");

// Version fixe (mouvements réduits, écran trop bas).
function StaticBeforeAfter({ chapters }: { chapters: readonly Chapter[] }) {
  return (
    <div className="iba-static">
      {chapters.map(({ comparison, project }, index) => (
        <article
          key={comparison.id}
          id={chapters.findIndex((item) => item.project.id === project.id) === index ? `avant-apres-${project.id}` : undefined}
          className="iba-static-place"
        >
          <p className="iba-kicker">{number(index)} · {project.name}</p>
          <h3>{comparison.title}</h3>
          <div className="iba-static-pair">
            {[comparison.before, comparison.intermediate, comparison.after].map((image, side) => image && (
              <div key={image.id}>
                <p className={side === 2 ? "iba-state is-after" : "iba-state"}>{image.caption ?? (side ? "Après" : "Avant")}</p>
                <div className="iba-static-photo">
                  <img src={image.detailSrc ?? image.src} alt={image.alt} loading="lazy" decoding="async" />
                </div>
              </div>
            ))}
          </div>
        </article>
      ))}
    </div>
  );
}

// Aussi sur l'accueil, en section 07 (choix de l'utilisateur, 2026-12-26) : `eyebrow` porte le numéro de la section,
// `contained` ajoute la largeur de page (l'accueil n'a pas de conteneur commun).
export default function ImpactBeforeAfter({
  projects,
  id,
  eyebrow = "Avant / Après",
  contained = false,
}: {
  projects: readonly Project[];
  id: string;
  eyebrow?: string;
  contained?: boolean;
}) {
  const chapters = useMemo(() => chaptersFrom(projects), [projects]);
  const track = useRef<HTMLDivElement>(null);
  const stage = useRef<HTMLDivElement>(null);
  const places = useRef<(HTMLDivElement | null)[]>([]);
  const texts = useRef<(HTMLDivElement | null)[]>([]);
  // Choisi une fois au chargement, comme le film : pas de changement de mode pendant la lecture.
  const [still] = useState(
    () =>
      typeof window === "undefined" ||
      window.matchMedia("(prefers-reduced-motion: reduce)").matches ||
      window.innerHeight < 500,
  );
  const count = chapters.length;
  const total = chapters.reduce((sum, chapter) => sum + chapter.duration, 0);

  useEffect(() => {
    if (still || !count) return;
    let frame = 0;
    // La scène a la largeur de la section (pas tout l'écran : les archives sont de faible définition) et reste centrée
    // en hauteur pendant le défilement : sa hauteur et son décalage sont mesurés ici.
    let height = 0;
    let top = 0;
    const measure = () => {
      const node = track.current;
      const scene = stage.current;
      if (!node || !scene) return;
      height = scene.offsetHeight;
      top = Math.max(0, Math.round((window.innerHeight - height) / 2));
      node.style.setProperty("--stage-h", `${height}px`);
      node.style.setProperty("--stage-top", `${top}px`);
    };
    const update = () => {
      frame = 0;
      const node = track.current;
      if (!node) return;
      const bounds = node.getBoundingClientRect();
      if (bounds.bottom < -100 || bounds.top > window.innerHeight + 100) return;
      const span = bounds.height - height;
      const t = span > 0 ? clamp((top - bounds.top) / span) * total : 0;
      chapters.forEach(({ comparison, step, start, duration }, i) => {
        const place = places.current[i];
        const text = texts.current[i];
        if (!place) return;
        // Le lieu i apparaît sur le précédent juste avant son tour, puis reste dessous jusqu'à ce que le suivant le couvre.
        const end = start + duration;
        const shown = i === 0 ? 1 : seg(t, start - enter, start);
        const covered = i < count - 1 && t >= end;
        place.style.setProperty("--show", String(covered ? 0 : shown));
        const elapsed = t - start;
        const reveal = step.panorama
          ? seg(elapsed, 0.95, 1.15)
          : seg(elapsed, 0.08, comparison.intermediate ? 0.38 : 0.7);
        const equipped = comparison.intermediate ? seg(elapsed, 0.52, 0.82) : 0;
        place.style.setProperty("--reveal", reveal.toFixed(4));
        if (comparison.intermediate) place.style.setProperty("--equipped", equipped.toFixed(4));
        if (step.panorama) {
          // Chaque vue reste entière à son extrémité pendant le fondu.
          place.style.setProperty("--pan-before", `${100 * seg(elapsed, 0.06, 0.9)}%`);
          place.style.setProperty("--pan-after", `${100 * seg(elapsed, 1.2, 2.01)}%`);
        } else {
          const pan = seg(t, start - enter, end);
          place.style.setProperty("--zoom", (1 + 0.05 * pan).toFixed(4));
          place.style.setProperty("--pan", pan.toFixed(4));
        }
        if (!text) return;
        const on = i === 0 ? 1 : seg(t, start - 0.07, start);
        const off = i === count - 1 ? 0 : seg(t, end - enter, end - 0.08);
        const visible = Math.min(on, 1 - off);
        text.style.setProperty("--text", visible.toFixed(3));
        text.style.visibility = visible > 0 ? "visible" : "hidden";
        const progress = comparison.intermediate ? (reveal + equipped) / 2 : reveal;
        text.style.setProperty("--reveal", progress.toFixed(4));
      });
    };
    const request = () => {
      if (!frame) frame = requestAnimationFrame(update);
    };
    const resize = () => {
      measure();
      request();
    };
    const observer = new ResizeObserver(resize);
    if (stage.current) observer.observe(stage.current);
    measure();
    update();
    window.addEventListener("scroll", request, { passive: true });
    window.addEventListener("resize", resize);
    return () => {
      cancelAnimationFrame(frame);
      observer.disconnect();
      window.removeEventListener("scroll", request);
      window.removeEventListener("resize", resize);
    };
  }, [still, count, chapters, total]);

  if (!count) return null;

  return (
    <section id={id} className="impact-before-after" aria-labelledby="impact-before-after-title">
      {/* Netteté des vues de Kimbuta (images tirées d'un film), comme dans les albums de la page Impact. */}
      <svg width="0" height="0" aria-hidden="true" className="iba-filters">
        <filter id="iba-film-detail" colorInterpolationFilters="sRGB">
          <feConvolveMatrix kernelMatrix="0 -0.12 0 -0.12 1.48 -0.12 0 -0.12 0" preserveAlpha="true" />
        </filter>
      </svg>
      {still ? (
        <div className={contained ? "container" : undefined}>
          {heading(eyebrow, "Les lieux avant et après les travaux ou l’installation du matériel.")}
          <StaticBeforeAfter chapters={chapters} />
        </div>
      ) : (
        <div className={contained ? "iba-track container" : "iba-track"} ref={track} style={{ "--places": total, "--per": per } as CSSProperties}>
          {chapters.map(({ project, start }, index) =>
            chapters.findIndex((item) => item.project.id === project.id) === index ? (
              <span
                key={project.id}
                id={`avant-apres-${project.id}`}
                className="iba-anchor"
                style={{ "--at": start } as CSSProperties}
                aria-hidden="true"
              />
            ) : null,
          )}
          <div className="iba-stage" ref={stage}>
            <div className="iba-frame">
              {chapters.map(({ comparison, step }, index) => (
                <div
                  key={comparison.id}
                  className={`iba-place is-${step.mode}${step.panorama ? " is-panorama" : ""}`}
                  ref={(node) => {
                    places.current[index] = node;
                  }}
                  style={{ "--show": index ? 0 : 1, zIndex: index + 1 } as CSSProperties}
                >
                  <div className="iba-zoom">
                    <div className="iba-canvas" style={{ "--focus": step.focus } as CSSProperties}>
                      <div className="iba-layer">
                        <Photo image={comparison.before} placement={step.before} eager={index < 2} />
                      </div>
                      <div className="iba-layer iba-after">
                        <Photo image={comparison.intermediate ?? comparison.after} placement={step.intermediate} eager={index < 2} />
                      </div>
                      {step.mode === "wipe" && <span className="iba-wipe" aria-hidden="true" />}
                      {comparison.intermediate && (
                        <div className="iba-layer iba-equipped">
                          <Photo image={comparison.after} eager={index < 2} />
                        </div>
                      )}
                      {/* Second rideau (choix de l'utilisateur) : la salle remise en état laisse place à la salle équipée. */}
                      {step.mode === "wipe" && comparison.intermediate && <span className="iba-wipe is-second" aria-hidden="true" />}
                    </div>
                  </div>
                </div>
              ))}
            </div>
            <div className="iba-scrim" aria-hidden="true" />
            <div className="container iba-layout">
              {heading(eyebrow, "Faites défiler : chaque lieu passe de l’avant à l’après.")}
              <div className="iba-copy">
                {chapters.map(({ comparison, project }, index) => (
                  <div
                    key={comparison.id}
                    className="iba-text"
                    ref={(node) => {
                      texts.current[index] = node;
                    }}
                    style={{ "--text": index ? 0 : 1, visibility: index ? "hidden" : "visible" } as CSSProperties}
                  >
                    <p className="iba-kicker">
                      <span>{number(index)} / {String(count).padStart(2, "0")}</span> {project.name}
                    </p>
                    <h3>{comparison.title}</h3>
                    {project.archive?.period && <p className="iba-period">{project.archive.period}</p>}
                    <div className="iba-rail">
                      <span className="iba-state">{comparison.before.caption ?? "Avant"}</span>
                      <span className="iba-line" aria-hidden="true"><i /></span>
                      {comparison.intermediate && <span className="iba-state iba-intermediate">{comparison.intermediate.caption}</span>}
                      <span className="iba-state is-after">{comparison.after.caption ?? "Après"}</span>
                    </div>
                  </div>
                ))}
              </div>
            </div>
          </div>
        </div>
      )}
    </section>
  );
}
