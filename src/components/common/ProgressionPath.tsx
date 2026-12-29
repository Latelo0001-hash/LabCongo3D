import { useEffect, useRef, useState } from "react";
import { pathway } from "../../data/editorialContent";

type Step = { id: string; number: string; title: string; tagline?: string; text: string };
export default function ProgressionPath({ items = pathway }: { items?: readonly Step[] }) {
  const steps = useRef<HTMLOListElement>(null);
  const [active, setActive] = useState(0);

  useEffect(() => {
    let frame = 0;
    const update = () => {
      frame = 0;
      const items = Array.from(steps.current?.children ?? []);
      const threshold = Math.min(window.innerHeight * .35, 260);
      let current = 0;
      items.forEach((item, index) => {
        if (item.getBoundingClientRect().top <= threshold) current = index;
      });
      setActive(current);
    };
    const schedule = () => { if (!frame) frame = requestAnimationFrame(update); };
    window.addEventListener("scroll", schedule, { passive: true });
    window.addEventListener("resize", schedule);
    update();
    return () => {
      window.removeEventListener("scroll", schedule);
      window.removeEventListener("resize", schedule);
      cancelAnimationFrame(frame);
    };
  }, []);

  return <div className="progression-path">
    <nav className="progression-nav" aria-label="Les étapes du parcours">
      <ol>{items.map((step, index) => <li key={step.id}>
        <a href={`#${step.id}`} className={`${index === active ? "is-current" : ""}${index < active ? " is-past" : ""}`}
          aria-current={index === active ? "step" : undefined} aria-label={`Étape ${step.number} : ${step.title}`}>
          <span className="progression-dot" aria-hidden="true">{step.number}</span><span className="progression-label">{step.title}</span>
        </a>
      </li>)}</ol>
    </nav>
    <ol ref={steps} className="progression-steps">{items.map((step, index) => <li key={step.id} id={step.id} className={index === active ? "is-current" : undefined}>
      <span className="progression-step-number">{step.number} / {String(items.length).padStart(2, "0")}</span>
      <h3>{step.title}</h3>
      {step.tagline && <p className="progression-tagline">{step.tagline}</p>}
      <p>{step.text}</p>
    </li>)}</ol>
  </div>;
}
