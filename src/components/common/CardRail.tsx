import { Children, useEffect, useId, useRef, useState } from "react";
import type { ReactNode } from "react";
import { ChevronLeft, ChevronRight } from "lucide-react";

export default function CardRail({ children, label, className = "" }: { children: ReactNode; label: string; className?: string }) {
  const id = useId();
  const rail = useRef<HTMLUListElement>(null);
  const [edges, setEdges] = useState({ start: true, end: true });
  const count = Children.count(children);
  useEffect(() => {
    const element = rail.current;
    if (!element) return;
    const update = () => setEdges({ start: element.scrollLeft <= 2, end: element.scrollLeft + element.clientWidth >= element.scrollWidth - 2 });
    const observer = new ResizeObserver(update);
    observer.observe(element);
    element.addEventListener("scroll", update, { passive: true });
    update();
    return () => { observer.disconnect(); element.removeEventListener("scroll", update); };
  }, [count]);
  function move(direction: number) {
    const element = rail.current;
    if (!element) return;
    element.scrollBy({ left: direction * ((element.firstElementChild?.getBoundingClientRect().width ?? element.clientWidth) + 24), behavior: window.matchMedia("(prefers-reduced-motion: reduce)").matches ? "instant" : "smooth" });
  }
  return <div className={`home-card-rail ${className}`}>
    <ul ref={rail} id={id} className="home-card-track" aria-label={label} tabIndex={0}>{Children.map(children, child => <li>{child}</li>)}</ul>
    {!(edges.start && edges.end) && <div className="home-card-controls" aria-label={`Parcourir : ${label}`}>
      <button type="button" onClick={() => move(-1)} disabled={edges.start} aria-controls={id} aria-label={`${label} : précédent`}><ChevronLeft size={18} /></button>
      <span aria-hidden="true" />
      <button type="button" onClick={() => move(1)} disabled={edges.end} aria-controls={id} aria-label={`${label} : suivant`}><ChevronRight size={18} /></button>
    </div>}
  </div>;
}
