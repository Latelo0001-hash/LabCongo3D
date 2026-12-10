import { Link } from "react-router-dom";
import FadeIn from "../../../components/animations/FadeIn";
import PartnerList from "../../../components/common/PartnerList";
import { getPartners } from "../../../services/publication";
import { HeartHandshake } from "lucide-react";
import { PhotoImage } from "../../../components/common/Photo";
import SupportImageCarousel from "../../../components/common/SupportImageCarousel";
import SupportPledgeForm from "../../../components/forms/SupportPledgeForm";
import { sciencePhotos } from "../../../data/sciencePhotos";
import { activityIllustrations } from "../../../data/activityIllustrations";
import { MotifField } from "../../../components/motifs/LabMotifs";
import "./support-section.css";
export default function CTASection() {
  return <section id="agir" className="final-cta section-space has-section-background background-learning has-motifs" aria-labelledby="cta-title"><MotifField set="impact" drift={false} /><div className="container">
    <div className="home-support-feature">
      <div className="home-support-collage" aria-label="L’équipement et la pratique des sciences">
        <figure className="home-support-photo"><PhotoImage photo={sciencePhotos.experimentation} sizes="(max-width: 760px) 90vw, 45vw" /></figure>
        <figure className="home-support-photo-round"><img src={activityIllustrations[0].src} alt={activityIllustrations[0].alt} width={1536} height={1024} loading="lazy" decoding="async" /></figure>
      </div>
      <div className="home-support-copy"><FadeIn><p className="eyebrow">09 — Soutenir LabCongo</p><p className="home-support-tagline"><HeartHandshake size={23} strokeWidth={1.6} aria-hidden="true" />Votre soutien fait grandir les possibilités.</p><h2 id="cta-title">Construire LabCongo, <em>ensemble.</em></h2><p className="participation-lead">Du matériel, un don, une expertise ou un partenariat : choisissez comment aider.</p></FadeIn><SupportPledgeForm /></div>
    </div>
    </div><SupportImageCarousel /><div className="container">
    <div id="partenaires" className="home-partnerships" role="group" aria-labelledby="participation-partners-title">
      <div><h3 id="participation-partners-title">Vous représentez une organisation ?</h3><p>Écoles, universités, entreprises, laboratoires, logisticiens : travaillons ensemble pour faire durer les laboratoires.</p></div>
      <Link className="button button-secondary" to="/nous-soutenir#devenir-partenaire">Devenir partenaire ↗</Link>
    </div>
    {getPartners().length > 0 && <PartnerList />}
  </div></section>;
}
