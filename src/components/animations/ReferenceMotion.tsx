import { useEffect } from "react";
import { useLocation } from "react-router-dom";
import { useMediaQuery } from "../../hooks/useMediaQuery";
import { gsap } from "../../lib/gsap";

const collages = [
  ".home-overview-collage", ".home-support-collage",
  ".about-vision-collage", ".science-practice-collage",
].join(", ");

const imageGroups = [
  ".home-journal .home-card-rail", ".impact-album > .photo-gallery",
  ".architecture-stats", ".home-activity-previews", ".testimonial-grid",
  ".impact-cover", ".science-topic-photo", ".school-equipment-layout .architecture-photo",
  ".donate-intro-visual",
].join(", ");

const headings = ".home-life-heading, .impact-album-header";
const targets = [collages, imageGroups, headings].join(", ");

export default function ReferenceMotion() {
  const { pathname } = useLocation();
  const reduced = useMediaQuery("(prefers-reduced-motion: reduce)");

  useEffect(() => {
    const main = document.getElementById("main");
    if (!main || reduced) return;

    const compact = matchMedia("(max-width: 760px)");
    const frameScale = () => compact.matches ? .78 : .73;
    const bound = new WeakSet<Element>();

    function followScroll(trigger: HTMLElement, start: string, end: string | (() => string)) {
      return gsap.timeline({
        defaults: { duration: 1, ease: "none" },
        scrollTrigger: { trigger, start, end, scrub: true, invalidateOnRefresh: true },
      });
    }

    function animateCollage(collage: HTMLElement) {
      const [photo, inset] = collage.querySelectorAll<HTMLElement>(":scope > figure");
      if (!photo || !inset) return;

      const direction = collage.matches(".about-vision-collage") ? -1 : 1;
      followScroll(collage, "top 96%", "top 58%")
        .fromTo(inset, { x: () => direction * (compact.matches ? 10 : 22) }, { x: 0 });

      // Le cadre se resserre autour de son bord supérieur. Le visuel superposé
      // suit sa hauteur, en gardant ses propres dimensions.
      followScroll(collage, "clamp(top 36%)", () => `+=${Math.round(innerHeight * .21)}`)
        .fromTo(photo, { scale: 1, transformOrigin: "50% 0%" }, { scale: frameScale }, 0)
        .fromTo(inset, { y: 0 }, { y: () => -photo.offsetHeight * (1 - frameScale()) }, 0);
    }

    function animateHeading(heading: HTMLElement) {
      const left = heading.querySelectorAll(":scope > .eyebrow, :scope > h2, :scope > div:first-child");
      const right = heading.querySelectorAll(":scope > p:not(.eyebrow), :scope > .impact-album-links");
      const timeline = followScroll(heading, "top 96%", "top 62%");
      timeline.fromTo(left, { x: () => compact.matches ? -15 : -42 }, { x: 0 }, 0);
      timeline.fromTo(right, { x: () => compact.matches ? 15 : 42 }, { x: 0 }, 0);
    }

    function observe(element: Element) {
      if (!(element instanceof HTMLElement) || bound.has(element)) return;
      bound.add(element);
      if (element.matches(collages)) {
        animateCollage(element);
      } else if (element.matches(headings)) {
        animateHeading(element);
      } else {
        // Déplacer la grille entière garde les photos d'une même rangée alignées.
        followScroll(element, "top 96%", "top 58%")
          .fromTo(element, { y: () => compact.matches ? 26 : 44 }, { y: 0 });
      }
    }

    const context = gsap.context(() => main.querySelectorAll(targets).forEach(observe), main);
    const mutations = new MutationObserver(records => {
      context.add(() => {
        for (const { addedNodes } of records) {
          for (const node of addedNodes) {
            if (!(node instanceof Element)) continue;
            if (node.matches(targets)) observe(node);
            node.querySelectorAll(targets).forEach(observe);
          }
        }
      });
    });
    mutations.observe(main, { childList: true, subtree: true });

    return () => {
      mutations.disconnect();
      context.revert();
    };
  }, [pathname, reduced]);

  return null;
}
