import { Link } from "react-router-dom";
import { site } from "../../config/site";
import { socialLinks, type SocialLink } from "../../config/social";
import { footerNavigationGroups } from "../../data/navigation";
import "./footer-social.css";
import "./footer-navigation.css";
function SocialIcon({ network }: { network: SocialLink["network"] }) {
  return <svg width="19" height="19" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.7" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
    {network === "facebook" && <path d="M14 22v-9h3l.5-4H14V6.5c0-1 .5-1.5 1.5-1.5H18V1h-3c-3 0-5 2-5 5v3H7v4h3v9" />}
    {network === "instagram" && <><rect x="3" y="3" width="18" height="18" rx="5" /><circle cx="12" cy="12" r="4" /><circle cx="17.5" cy="6.5" r=".7" fill="currentColor" /></>}
    {network === "linkedin" && <><path d="M4 10v10M10 20V10h4v2c2-4 7-3 7 2v6M14 13v7" /><circle cx="4" cy="5" r="1.5" /></>}
    {network === "youtube" && <><rect x="2" y="5" width="20" height="14" rx="4" /><path d="m10 9 5 3-5 3z" /></>}
    {network === "x" && <><path d="m4 3 12 18h4L8 3zM20 3 4 21" /></>}
  </svg>;
}
const networks = [
  { network: "facebook", label: "Facebook" },
  { network: "instagram", label: "Instagram" },
  { network: "linkedin", label: "LinkedIn" },
  { network: "youtube", label: "YouTube" },
  { network: "x", label: "X" },
] as const;
const officialAccounts = networks.flatMap(({ network, label }) => {
  const url = socialLinks.find(link => link.network === network)?.url;
  return url ? [{ network, label, url }] : [];
});
export default function Footer() {
  return <footer className="site-footer"><div className="container"><div className="footer-grid">
    <div><Link to="/" className="brand" aria-label="LabCongo"><img src="/images/brand/logo-white.png" alt="LabCongo" className="brand-logo" width="800" height="382" /></Link><p>Créer les conditions pour apprendre, expérimenter et construire l’avenir.</p><a href={`mailto:${site.email}`}>{site.email}</a>
      {/* Seuls les comptes officiels confirmés (src/config/social.ts) s'affichent : aucune icône sans adresse. */}
      {officialAccounts.length > 0 && <div className="footer-social" role="group" aria-label="Réseaux sociaux de LabCongo">{officialAccounts.map(({ network, label, url }) =>
        <a key={network} href={url} target="_blank" rel="noopener noreferrer" aria-label={`${label} · nouvel onglet`} title={label}><SocialIcon network={network} /></a>)}</div>}
    </div>
    {footerNavigationGroups.map((group) => <nav key={group.title} className={group.title === "Participer" ? "footer-participation" : undefined} aria-label={group.title}><p className="eyebrow">{group.title}</p>{group.links.map(({label,to}) => <Link key={to} to={to}>{label}</Link>)}</nav>)}
  </div><div className="footer-bottom"><nav className="footer-information" aria-label="Informations"><Link to="/confidentialite">Politique de confidentialité</Link><Link to="/mentions-legales">Mentions légales</Link></nav><p>© {new Date().getFullYear()} LabCongo</p></div></div></footer>;
}
