import type { CSSProperties } from "react";
import { ArrowUpRight } from "lucide-react";
import "./notched-project-card.css";

export interface NotchedProjectCardProps {
  href: string;
  title: string;
  description?: string;
  image: string;
  imageAlt?: string;
  badge?: string;
  tags?: readonly string[];
  screen?: { src: string; alt: string; className?: string };
  dim?: number;
  monochrome?: boolean;
  surface?: string;
  accent?: string;
  accentForeground?: string;
  className?: string;
  onOpen?: () => void;
}

export function NotchedProjectCard({ href, title, description, image, imageAlt = "", badge, tags = [], screen, dim = screen ? .45 : 0, monochrome = false, surface = "#fff", accent = "#0054a6", accentForeground = "#fff", className = "", onOpen }: NotchedProjectCardProps) {
  const style = { "--notched-surface": surface, "--notched-accent": accent, "--notched-accent-foreground": accentForeground } as CSSProperties;
  return <a href={href} className={`notched-project-card${monochrome ? " is-monochrome" : ""} ${className}`} style={style} onClick={event => { if (onOpen) { event.preventDefault(); onOpen(); } }} aria-label={onOpen ? `Agrandir : ${title}` : undefined} aria-haspopup={onOpen ? "dialog" : undefined}>
    <div className="notched-cover-wrap">
      <div className="notched-cover"><img className="notched-photo" src={image} alt={screen ? "" : imageAlt} width={1536} height={1024} loading="lazy" decoding="async" />
        {dim > 0 && <span className="notched-dim" style={{ backgroundColor: `rgb(0 0 0 / ${dim})` }} aria-hidden="true" />}
        {screen && <img className={`notched-screen ${screen.className ?? ""}`} src={screen.src} alt={screen.alt} loading="lazy" />}
        {badge && <span className="notched-badge">{badge}</span>}
      </div>
      <span className="notched-cut" aria-hidden="true" />
      <span className="notched-fillet is-right" aria-hidden="true" /><span className="notched-fillet is-bottom" aria-hidden="true" />
      <span className="notched-arrow" aria-hidden="true"><ArrowUpRight size={23} /></span>
    </div>
    <h3>{title}</h3>
    {description && <p className="notched-description">{description}</p>}
    {tags.length > 0 && <ul className="notched-tags">{tags.map(tag => <li key={tag}>{tag}</li>)}</ul>}
  </a>;
}
export default NotchedProjectCard;
