import { useLayoutEffect, useRef } from "react";
import { Link } from "react-router-dom";
import { ArrowUpRight } from "lucide-react";
import "./cards.css";

export interface CardItem {
  id: string | number;
  title: string;
  // Affichage du titre sur plusieurs lignes, sans retour à la ligne dans chacune (ex. prénom puis nom).
  titleLines?: readonly string[];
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

// Toutes les cartes réservent la même hauteur pour la fonction et pour le nom (celle du texte le plus long),
// pour que les textes commencent au même niveau et occupent le même nombre de lignes sur chaque photo.
function useEqualCopyLines(grid: React.RefObject<HTMLUListElement | null>) {
  useLayoutEffect(() => {
    const list = grid.current;
    if (!list) return;
    let frame = 0;
    let width = -1;
    const measure = () => {
      list.style.removeProperty("--card-role-height");
      list.style.removeProperty("--card-name-height");
      list.style.removeProperty("--card-name-scale");
      // Une même taille pour tous les noms : réduite seulement si la plus longue ligne ne tient pas dans la carte.
      const ratios = [...list.querySelectorAll<HTMLElement>(".hover-reveal-title-line")].map((line) => {
        const available = line.parentElement?.clientWidth ?? 0;
        return available && line.scrollWidth > available ? available / line.scrollWidth : 1;
      });
      const scale = Math.min(1, ...ratios);
      if (scale < 1) list.style.setProperty("--card-name-scale", (Math.floor(scale * 100) / 100).toString());
      const tallest = (selector: string) => Math.max(0, ...[...list.querySelectorAll<HTMLElement>(selector)].map((element) => element.getBoundingClientRect().height));
      list.style.setProperty("--card-role-height", `${Math.ceil(tallest(".hover-reveal-copy p"))}px`);
      list.style.setProperty("--card-name-height", `${Math.ceil(tallest(".hover-reveal-copy h3"))}px`);
    };
    const schedule = () => { cancelAnimationFrame(frame); frame = requestAnimationFrame(measure); };
    const observer = new ResizeObserver(([entry]) => {
      if (Math.round(entry.contentRect.width) === width) return;
      width = Math.round(entry.contentRect.width);
      schedule();
    });
    observer.observe(list);
    document.fonts?.ready.then(schedule);
    return () => { observer.disconnect(); cancelAnimationFrame(frame); };
  }, [grid]);
}

export default function HoverRevealCards({ items, className = "", cardClassName = "", label = "Notre équipe" }: HoverRevealCardsProps) {
  const grid = useRef<HTMLUListElement>(null);
  useEqualCopyLines(grid);
  return <ul ref={grid} className={`hover-reveal-grid ${className}`} aria-label={label}>
    {items.map(item => <li key={item.id}>
      <Link to={item.href} className={`hover-reveal-card ${cardClassName}`} aria-label={`Voir le profil de ${item.title}, ${item.subtitle}`}>
        <img className="hover-reveal-photo" src={item.imageUrl} alt={item.imageAlt}
          srcSet={item.imageSmall && item.imageWidth ? `${item.imageSmall} ${Math.floor(item.imageWidth / 2)}w, ${item.imageUrl} ${item.imageWidth}w` : undefined}
          sizes="(max-width: 640px) 86vw, (max-width: 1199px) 43vw, 30vw" width={item.imageWidth} height={item.imageHeight} loading="lazy" decoding="async"
          style={{ objectPosition: item.imagePosition ?? "50% 50%", transform: `scale(${item.imageZoom ?? 1})` }} />
        <div className="hover-reveal-copy"><p>{item.subtitle}</p><h3>{item.titleLines ? item.titleLines.map((line) => <span key={line} className="hover-reveal-title-line">{line}</span>) : item.title}</h3><span className="hover-reveal-profile">Voir le profil <ArrowUpRight size={18} aria-hidden="true" /></span></div>
      </Link>
    </li>)}
  </ul>;
}
