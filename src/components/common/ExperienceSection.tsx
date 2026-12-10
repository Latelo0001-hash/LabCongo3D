import "./experience-section.css";
import { Link } from "react-router-dom";
import { ArrowUpRight } from "lucide-react";
import { hospitalExperience } from "../../data/editorialContent";
import { activityIllustrations } from "../../data/activityIllustrations";
import FadeIn from "../../components/animations/FadeIn";
const experienceSteps = ["Collecter & préparer", "Acheminer & réceptionner", "Remettre au bénéficiaire"];

export default function ExperienceSection({ id = "experience", eyebrow = "Une expérience antérieure de l’équipe", contained = false, details = false, compact = false }: { id?: string; eyebrow?: string; contained?: boolean; details?: boolean; compact?: boolean }) {
  return (
    <section
      id={id}
      className="experience-feature experience-section section-space"
      aria-labelledby={`${id}-title`}
    >
      <div className={contained ? undefined : "container"}>
      <FadeIn>
        <div className="experience-grid">
          <div>
            <p className="eyebrow">{eyebrow}</p>
            <h2 id={`${id}-title`}>
              Une expérience qui montre
              <br />
              <em>que le modèle est possible.</em>
            </h2>
          </div>
          <div className="experience-story">
            <p>{hospitalExperience.lead}</p>
            <p>{hospitalExperience.conclusion}</p>
            {!details && <Link className="text-link" to="/impact#dialyse">
              Le projet de dialyse en détail <ArrowUpRight size={18} aria-hidden="true" />
            </Link>}
            {details && <details className="experience-details"><summary>Les précisions sur le volet dialyse</summary><p>La présentation détaillée du volet dialyse, de ses bénéficiaires et de ses résultats sera complétée avec les éléments validés par l’équipe.</p></details>}
          </div>
        </div>
      </FadeIn>
      {!compact && <div className="home-activity-previews">{activityIllustrations.map((image, index) => <figure key={image.id}><Link to="/impact#stories"><img src={image.src} alt={image.alt} width={1536} height={1024} loading="lazy" decoding="async" /><figcaption><strong><small className="experience-photo-step">{String(index + 1).padStart(2, "0")}</small>{experienceSteps[index]}</strong><ArrowUpRight size={21} aria-hidden="true" /></figcaption></Link></figure>)}</div>}
      </div>
    </section>
  );
}
