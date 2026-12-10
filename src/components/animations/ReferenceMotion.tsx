import { useEffect } from "react";
import { useLocation } from "react-router-dom";
import { useMediaQuery } from "../../hooks/useMediaQuery";

type MotionKind = "text" | "image" | "card";
const cards = ".shared-approach-cards article, .public-indicators article, .architecture-stats article, .diagnosis-grid article, .support-options article, .notched-project-card, .home-event-card, .home-journal-card, .pilot-overview li, .home-support-options article";
const texts = "h1, h2, .eyebrow, .home-section-lead, .participation-lead, .experience-story > p, .page-intro > p, .content-actions, .editorial-split > div > p, .about-vision-copy > p, .about-mission-panel > p";
const images = "figure img, .home-overview-collage img, .home-support-collage img";

export default function ReferenceMotion() {
  const { pathname } = useLocation();
  const reduced = useMediaQuery("(prefers-reduced-motion: reduce)");
  useEffect(() => {
    if (reduced) return;
    const main = document.getElementById("main");
    if (!main) return;
    const seen = new Set<Element>();
    const kinds = new WeakMap<Element, MotionKind>();
    const animations = new Set<Animation>();
    const mobile = matchMedia("(max-width:760px), (pointer:coarse)").matches;
    const observer = new IntersectionObserver(entries => {
      const visible = entries.filter(entry => entry.isIntersecting);
      visible.forEach((entry, index) => {
        observer.unobserve(entry.target);
        if (entry.boundingClientRect.bottom <= 0) return;
        const kind = kinds.get(entry.target);
        // Pas de zoom sur les lettres ni de déplacement d’une section entière.
        const text = kind === "text";
        const offset = mobile ? 12 : 48;
        const frames: Keyframe[] = kind === "image"
          ? [{ scale: mobile ? "1.015" : "1.035" }, { scale: "1" }]
          : kind === "card"
            ? [{ transform: `translateY(${mobile ? 18 : 32}px)` }, { transform: "translateY(0)" }]
            : [{ opacity: .15, translate: `${-offset}px 0` }, { opacity: 1, translate: "0 0" }];
        // Même rythme éditorial sur toutes les pages : titre, texte, action.
        const phase = entry.target.matches(".eyebrow") ? 0
          : entry.target.matches("h1, h2") ? 90
          : entry.target.matches(".content-actions") ? 350
          : text ? 180 : 120;
        const animation = entry.target.animate(frames, {
          duration: kind === "image" ? (mobile ? 1300 : 1700) : (mobile ? 1000 : 1300),
          delay: phase + Math.min(index, 3) * (mobile ? 80 : 130),
          easing: "cubic-bezier(.25,.65,.3,1)", fill: "none",
        });
        animations.add(animation);
        void animation.finished.then(() => animations.delete(animation), () => animations.delete(animation));
      });
    }, { threshold: 0, rootMargin: "0px 0px -24px 0px" });
    function discover() {
      main!.querySelectorAll(`${cards}, ${texts}, ${images}`).forEach(element => {
        if (seen.has(element)) return;
        seen.add(element);
        if (element.closest(".film, .film-simple, .film-simple-hero, .school-film, dialog, .reading-morph-card") || element.getBoundingClientRect().height > innerHeight) return;
        const kind: MotionKind = element.matches(cards) ? "card" : element.matches(images) ? "image" : "text";
        // Une carte et son contenu ne s’animent pas deux fois.
        if (element.parentElement?.closest(cards)) return;
        kinds.set(element, kind);
        observer.observe(element);
      });
    }
    discover();
    const mutations = new MutationObserver(discover);
    mutations.observe(main, { childList: true, subtree: true });
    return () => {
      observer.disconnect(); mutations.disconnect();
      animations.forEach(animation => animation.cancel());
    };
  }, [pathname, reduced]);
  return null;
}
