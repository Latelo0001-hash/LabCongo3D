import { Link } from "react-router-dom";
import { Atom, Gem, Layers, BatteryCharging, GraduationCap, Users, ArrowUpRight, CircleCheck } from "lucide-react";
import PageIntro from "../../components/common/PageIntro";
import EditorialCTA from "../../components/common/EditorialCTA";
import { PhotoImage } from "../../components/common/Photo";
import { homeSchoolPhotos } from "../../data/homeSchoolPhotos";
import { nationalChallenge, strategicFields, pillars } from "../../data/editorialContent";
import { sciencePhotos } from "../../data/sciencePhotos";
import { MotifField } from "../../components/motifs/LabMotifs";
import "../../styles/architecture.css";
import "./science.css";

const topics = [
  { id: "minerais", photo: sciencePhotos.minerais, title: "Les minerais de la RDC", Icon: Gem, text: nationalChallenge.lead, note: "Relier les ressources du pays aux compétences nécessaires pour les étudier et les transformer." },
  { id: "materiaux", photo: sciencePhotos.materiaux, title: "Sciences des matériaux", Icon: Layers, text: "Observer, comparer, mesurer : étudier les matériaux, c’est relier les sciences à l’industrie.", note: "Un thème qui donne du sens à la physique, à la chimie et aux technologies." },
  { id: "energie", photo: sciencePhotos.energie, title: "Énergie & batteries", Icon: BatteryCharging, text: "L’énergie et les batteries relient les expériences en classe aux technologies et à l’industrie.", note: "Les supports pédagogiques détaillés seront ajoutés après validation." },
  { id: "metiers", photo: sciencePhotos.metiers, title: "Métiers scientifiques", Icon: GraduationCap, text: pillars[2].text, note: "Mentorat, stages et passerelles vers l’enseignement supérieur font partie des perspectives du projet." },
  { id: "clubs", photo: sciencePhotos.clubs, title: "Clubs & challenges", Icon: Users, text: "Un espace pour encourager la curiosité, le travail en équipe et l’envie d’expérimenter.", note: "Aucun club ni challenge n’est encore programmé. Vous voulez aider à les préparer ? Écrivez à l’équipe." },
];
export default function Science() {
  return <div className="science-page">
    <PageIntro className="science-intro has-motifs" eyebrow="Sciences & jeunes" title="La curiosité ouvre des chemins." description="Relier les sciences de l’école aux matériaux, aux technologies et aux métiers d’avenir de la RDC.">
      <MotifField set="impact" texture="dots" drift={false} bleed />
      <figure className="science-intro-photo"><PhotoImage photo={homeSchoolPhotos.microscope} priority sizes="(max-width: 760px) 90vw, 50vw" /><span className="science-photo-mark" aria-hidden="true"><Atom size={30} strokeWidth={1.3} /></span></figure>
    </PageIntro>
    <div className="container editorial-page science-content">
      <section id="experimentation" className="science-practice" aria-labelledby="science-practice-title">
        <div className="science-practice-collage">
          <figure className="science-practice-photo"><PhotoImage photo={sciencePhotos.experimentation} sizes="(max-width: 760px) 75vw, 36vw" /></figure>
          <figure className="science-practice-inset"><PhotoImage photo={sciencePhotos.materiaux} sizes="(max-width: 760px) 45vw, 22vw" /></figure>
        </div>
        <div className="science-practice-copy">
          <p className="eyebrow">01 — Sciences & expérimentation</p>
          <h2 id="science-practice-title">Apprendre par l’observation <em>et la pratique.</em></h2>
          <p>{pillars[1].summary}</p>
          <p>Les activités sont encadrées par les enseignants, avec du matériel et des consignes adaptés.</p>
          <ul className="science-practice-checklist" aria-label="Les gestes scientifiques">{["Observer et comprendre", "Manipuler avec un encadrement", "Expérimenter en sécurité"].map(item => <li key={item}><CircleCheck size={20} strokeWidth={1.6} aria-hidden="true" />{item}</li>)}</ul>
          <Link className="button science-practice-link" to="/labcongo-dans-les-ecoles#experiences">Les sciences dans les écoles <ArrowUpRight size={18} aria-hidden="true" /></Link>
        </div>
      </section>
      <div className="science-topics">{topics.map(({id, title, Icon, text, note, photo}, index) => <div className="science-topic-group" key={id}>{id === "minerais" && <header className="science-group-heading"><p className="eyebrow">Explorer les sciences</p><h2>Des ressources de la RDC <em>aux technologies.</em></h2><p>Trois portes d’entrée : les minerais, les matériaux et l’énergie.</p></header>}{id === "metiers" && <header className="science-group-heading science-perspectives-heading has-motifs"><MotifField set="impact" texture="dots" drift={false} /><p className="eyebrow">Ouvrir des perspectives</p><h2>Des découvertes <em>aux parcours d’avenir.</em></h2><p>Découvrir les métiers et encourager l’apprentissage collectif.</p></header>}<section id={id} className={`science-topic science-topic--${id}`} aria-labelledby={`science-${id}-title`}>
        <figure className="science-topic-photo"><PhotoImage photo={photo} sizes="(max-width: 760px) 90vw, 45vw" /></figure>
        <div className="science-topic-body"><div className="science-topic-top"><span className="science-topic-icon"><Icon size={28} strokeWidth={1.4} aria-hidden="true" /></span><span className="science-topic-number" aria-hidden="true">0{index + 2}</span></div><h2 id={`science-${id}-title`}>{title}</h2><p>{text}</p><p className="science-topic-note">{note}</p>{id === "metiers" && <ul className="content-tags">{strategicFields.map(field => <li key={field}>{field}</li>)}</ul>}{id === "clubs" && <Link className="science-contribution-link" to="/contact?objet=expertise"><span>Proposer une contribution</span><ArrowUpRight size={18} aria-hidden="true" /></Link>}</div>
      </section></div>)}</div>
      <EditorialCTA title="Vous souhaitez transmettre votre passion des sciences ?" to="/nous-soutenir#benevole" label="Devenir bénévole" />
    </div>
  </div>;
}
