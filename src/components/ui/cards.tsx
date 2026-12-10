import { Link } from "react-router-dom";
import { ArrowUpRight } from "lucide-react";
import "./cards.css";

export interface CardItem {
  id: string | number;
  title: string;
  subtitle: string;
  imageUrl: string;
  imageAlt: string;
  href: string;
  imageSmall?: string;
  imageWidth?: number;
  imageHeight?: number;
  imagePosition?: string;
  imageZoom?: number;
}

export interface HoverRevealCardsProps {
  items: readonly CardItem[];
  className?: string;
  cardClassName?: string;
  label?: string;
}

export default function HoverRevealCards({ items, className = "", cardClassName = "", label = "Notre équipe" }: HoverRevealCardsProps) {
  return <ul className={`hover-reveal-grid ${className}`} aria-label={label}>
    {items.map(item => <li key={item.id}>
      <Link to={item.href} className={`hover-reveal-card ${cardClassName}`} aria-label={`Voir le profil de ${item.title}, ${item.subtitle}`}>
        <img className="hover-reveal-photo" src={item.imageUrl} alt={item.imageAlt}
          srcSet={item.imageSmall && item.imageWidth ? `${item.imageSmall} ${Math.floor(item.imageWidth / 2)}w, ${item.imageUrl} ${item.imageWidth}w` : undefined}
          sizes="(max-width: 640px) 86vw, (max-width: 1000px) 43vw, 30vw" width={item.imageWidth} height={item.imageHeight} loading="lazy" decoding="async"
          style={{ objectPosition: item.imagePosition ?? "50% 50%", transform: `scale(${item.imageZoom ?? 1})` }} />
        <div className="hover-reveal-copy"><p>{item.subtitle}</p><h3>{item.title}</h3><span className="hover-reveal-profile">Voir le profil <ArrowUpRight size={18} aria-hidden="true" /></span></div>
      </Link>
    </li>)}
  </ul>;
}
