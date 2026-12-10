import { Link } from "react-router-dom";
import PageIntro from "../../components/common/PageIntro";
import { site } from "../../config/site";
import DonationForm from "../../components/forms/DonationForm";
import { PackageCheck, Wrench, HeartHandshake, ArrowUpRight } from "lucide-react";
import { supportOptions } from "../../data/editorialContent";
import "./donate.css";
const icons = [PackageCheck, HeartHandshake, Wrench];
const contributionAnchors = ["donner-materiel", "faire-un-don", "benevole"];

// Deux temps : choisir sa contribution, puis présenter son matériel. Les partenariats, l'expertise et le soutien financier
// passent par le contact (cartes et note sous les cartes) ; #partenaires et #devenir-partenaire restent des ancres valides.
export default function Donate() {
  return <div className="donate-page donate-page-streamlined">
    <PageIntro className="donate-intro" eyebrow="Nous soutenir" title="Choisissez comment aider." description="Donnez du matériel, soutenez une école ou partagez vos compétences.">
      <figure className="donate-intro-visual"><img src="/media/parcours/ecole-labo.jpg" alt="Illustration d’un laboratoire scolaire avec du matériel scientifique" width="1920" height="1080" /></figure>
    </PageIntro>
    <div className="container editorial-page">
      <section id="contribuer" aria-labelledby="contribuer-title" className="donate-contributions">
        <span id="partenaires" className="donate-anchor" aria-hidden="true" />
        <div className="donate-heading"><p className="eyebrow">01 — Comment aider</p><h2 id="contribuer-title">Trois façons d’agir.</h2></div>
        <div className="editorial-columns support-options">{supportOptions.map((item, index) => {
          const Icon = icons[index];
          return <article key={item.title} id={contributionAnchors[index]}>
            {index === 1 && <span id="equiper-ecole" className="donate-anchor" aria-hidden="true" />}
            <div className="donate-card-top"><Icon size={28} strokeWidth={1.5} aria-hidden="true" /><span aria-hidden="true">0{index + 1}</span></div>
            <h3>{item.title}</h3><p>{item.text}</p>
            <Link className="text-link" to={item.to}>{item.label} <ArrowUpRight size={18} aria-hidden="true" /></Link>
          </article>;
        })}</div>
        <p className="donate-financial-note">Vous représentez une organisation ? <Link id="devenir-partenaire" to="/contact?objet=partenariat">Devenir partenaire</Link>. Pour un don financier, écrivez à <a href={`mailto:${site.email}`}>{site.email}</a> : aucun paiement ne se fait sur cette page.</p>
      </section>
      <section id="proposer" className="form-layout" aria-labelledby="donate-material-title">
        <div>
          <p className="eyebrow">02 — Proposer du matériel</p>
          <h2 id="donate-material-title">Présentez vos équipements.</h2>
          <p>Décrivez votre matériel : l’équipe vérifie son état, son utilité et son transport. Attendez sa réponse avant de l’envoyer. <Link to="/equipements">Voir les familles de matériel utiles</Link>.</p>
        </div>
        <DonationForm />
      </section>
    </div>
  </div>;
}
