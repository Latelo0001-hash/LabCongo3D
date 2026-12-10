import { Link } from "react-router-dom";
import { ArrowUpRight, BookOpen, Newspaper } from "lucide-react";
import { publishedArticles, articleCategories, displayDate } from "../../../services/editorial";
import { sciencePhotos } from "../../../data/sciencePhotos";
import { activityIllustrations } from "../../../data/activityIllustrations";
import CardRail from "../../../components/common/CardRail";

const discoveries = [
  { title: "Donner une nouvelle utilité au matériel scientifique", summary: "Proposez un équipement en état de marche : LabCongo vérifie s’il peut servir dans une école.", category: "Équipements", href: "/nous-soutenir#proposer", image: activityIllustrations[0] },
  { title: "Un laboratoire adapté à chaque école", summary: "Comprendre les besoins, aménager la salle, accompagner les enseignants : le modèle du projet pilote.", category: "Écoles", href: "/projet-pilote", image: sciencePhotos.experimentation },
  { title: "Relier les sciences aux ressources de la RDC", summary: "Minerais, matériaux, énergie et métiers : apprendre en expérimentant.", category: "Sciences & jeunes", href: "/sciences-jeunes", image: sciencePhotos.minerais },
  { title: "Former pour bien utiliser le matériel", summary: "LabCongo forme les enseignants et suit les laboratoires dans la durée.", category: "Formation", href: "/notre-approche", image: sciencePhotos.metiers },
];

export default function NewsSection() {
  const articles = publishedArticles();
  const cards = articles.length ? articles.map(article => ({ title: article.title, summary: article.summary, category: articleCategories[article.category], href: `/actualites/${encodeURIComponent(article.slug)}`, image: article.image, date: article.publishedAt })) : discoveries.map(item => ({ ...item, date: undefined }));
  return <section id="journal" className="home-journal" aria-labelledby="home-news-title"><div className="container">
    <div className="home-life-heading"><p className="eyebrow"><Newspaper size={19} aria-hidden="true" />{articles.length ? "07 — Actualités · La vie du projet" : "07 — À découvrir · Le projet en perspective"}</p><h2 id="home-news-title">La science en pratique,<br /><em>une ambition à partager.</em></h2><p>{articles.length ? "Les nouvelles de LabCongo, des équipements aux établissements." : "Les idées et les étapes du projet, en quatre dossiers."}</p></div>
    <CardRail label={articles.length ? "Actualités LabCongo" : "Découvrir LabCongo"}>
      {cards.map(card => <article className="home-journal-card" key={card.href}>
        <Link to={card.href} className="home-life-photo" aria-label={card.title}>{card.image && <img src={card.image.src} alt={card.image.alt} width={1536} height={1024} loading="lazy" />}<span>{card.category}</span></Link>
        <div className="home-life-card-copy"><h3><Link to={card.href}>{card.title}</Link></h3><p>{card.summary}</p><div className="home-life-card-footer">{card.date ? <time dateTime={card.date}>{displayDate(card.date)}</time> : <span><BookOpen size={14} aria-hidden="true" />Dossier LabCongo</span>}<Link to={card.href}>Découvrir <ArrowUpRight size={15} aria-hidden="true" /></Link></div></div>
      </article>)}
    </CardRail>
  </div></section>;
}
