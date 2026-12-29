import { useEffect } from "react";
import { useLocation } from "react-router-dom";
import { useMediaQuery } from "../../hooks/useMediaQuery";
import { gsap, ScrollTrigger } from "../../lib/gsap";

// Mouvements du corps des pages (revus le 28 décembre 2026, à la demande de l'utilisateur), en trois familles :
// - les montages de deux photos et les grandes images suivent le défilement, dans les deux sens (inchangés) ;
// - les titres de section et les groupes de cartes apparaissent une fois, à leur entrée à l'écran : fondu et petite
//   montée à vitesse régulière, les cartes d'un même groupe l'une après l'autre. Une seule animation pour tout le site ;
// - ce qui est déjà à l'écran au chargement ne bouge pas (pas d'apparition sous les yeux, ni après un lien vers une ancre).
// Les films, le parcours avant / après et la carte des provinces ont leurs propres mouvements : rien ici ne les touche.

const collages = [
  ".home-overview-collage", ".home-support-collage",
  ".about-vision-collage", ".science-practice-collage",
].join(", ");

const imageGroups = [
  ".impact-album > .photo-gallery", ".impact-cover", ".science-topic-photo",
  ".school-equipment-layout .architecture-photo", ".donate-intro-visual",
].join(", ");

// Groupes de cartes : leurs enfants apparaissent en cascade.
const cardGroups = [
  ".architecture-stats", ".progression-steps", ".pilot-overview", ".mining-context-facts", ".hover-reveal-grid",
  ".about-findings", ".shared-approach-cards", ".learning-path", ".public-indicators", ".support-options",
  ".equipment-grid",
].join(", ");

// Titres : le bloc qui porte le surtitre (`.eyebrow`), ou les blocs posés par le composant FadeIn.
const fadeIns = "[data-scroll-reveal]";
const excluded = ".film, .film-sequence, .iba-stage, .iba-static, .swiper, [class*='province'], article, li, a, figure";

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
        .fromTo(inset, { x: () => direction * (compact.matches ? 36 : 64) }, { x: 0 });

      // Le cadre se resserre autour de son bord supérieur. Le visuel superposé
      // suit sa hauteur, en gardant ses propres dimensions.
      followScroll(collage, "clamp(top 36%)", () => `+=${Math.round(innerHeight * .21)}`)
        .fromTo(photo, { scale: 1, transformOrigin: "50% 0%" }, { scale: frameScale }, 0)
        .fromTo(inset, { y: 0 }, { y: () => -photo.offsetHeight * (1 - frameScale()) }, 0);
    }

    // Déjà à l'écran (ou au-dessus) : rien à faire apparaître.
    const seen = (element: HTMLElement) => element.getBoundingClientRect().top < innerHeight;

    // Accentué le 29 décembre 2026 (« les animations ne sont pas remarquables ») : montée plus ample, léger zoom et
    // flou qui se dissipe, avec un départ vif qui ralentit à l'arrivée. Sur téléphone, le mouvement reste un peu plus long.
    const from = () => ({ autoAlpha: 0, y: compact.matches ? 64 : 72, scale: .94, filter: "blur(8px)" });
    const to = (extra: gsap.TweenVars) => ({
      autoAlpha: 1, y: 0, scale: 1, filter: "blur(0px)", ease: "power3.out", duration: compact.matches ? 1.1 : 1,
      clearProps: "transform,opacity,visibility,filter", ...extra,
    });

    function reveal(trigger: HTMLElement, items: Element[]) {
      if (!items.length || seen(trigger)) return;
      gsap.fromTo(items, from(), to({
        stagger: items.length > 1 ? .14 : 0,
        scrollTrigger: { trigger, start: "top 94%", once: true },
      }));
    }

    // Chaque carte apparaît quand elle-même entre à l'écran (sur téléphone, les cartes sont empilées : avec un seul
    // déclencheur pour le groupe, celles du bas avaient fini d'apparaître avant qu'on les atteigne). Les cartes d'une
    // même rangée gardent un léger décalage, de gauche à droite.
    function revealCards(group: HTMLElement) {
      const cards = [...group.children].filter((card): card is HTMLElement => card instanceof HTMLElement && !seen(card));
      cards.forEach((card) => {
        const row = cards.filter((other) => Math.abs(other.offsetTop - card.offsetTop) < 8);
        gsap.fromTo(card, from(), to({
          delay: row.indexOf(card) * .14,
          scrollTrigger: { trigger: card, start: "top 94%", once: true },
        }));
      });
    }

    // Bloc de titre d'un surtitre : son parent, ou le bloc « …-heading » qui l'entoure (titre et texte d'introduction
    // côte à côte). Quand le parent est une section entière, seuls le surtitre et les textes qui le suivent apparaissent.
    function headingOf(eyebrow: HTMLElement): Element[] {
      const parent = eyebrow.parentElement;
      if (!parent || parent === main) return [];
      const block = parent.parentElement && /heading/.test(parent.parentElement.className) ? parent.parentElement : parent;
      if (block.tagName !== "SECTION" && block.getBoundingClientRect().height < innerHeight * .6) return [block];
      const texts: Element[] = [eyebrow];
      for (let next = eyebrow.nextElementSibling; next?.matches("h1, h2, h3, p"); next = next.nextElementSibling) texts.push(next);
      return texts;
    }

    // Une page chargée à la demande est d'abord insérée masquée : sans mise en page, sa position ne veut rien dire. On
    // attend qu'elle s'affiche (au plus deux secondes) avant de décider quoi animer.
    const frames = new WeakMap<Element, number>();
    function bind(element: Element) {
      if (!(element instanceof HTMLElement) || bound.has(element)) return;
      if (!element.getClientRects().length) {
        const tries = (frames.get(element) ?? 0) + 1;
        frames.set(element, tries);
        if (tries < 120) requestAnimationFrame(() => context.add(() => bind(element)));
        return;
      }
      bound.add(element);
      if (element.matches(collages)) return animateCollage(element);
      if (element.matches(imageGroups)) {
        // Déplacer la grille entière garde les photos d'une même rangée alignées.
        followScroll(element, "top 96%", "top 52%").fromTo(element, { y: () => compact.matches ? 64 : 96, scale: .95 }, { y: 0, scale: 1 });
        return;
      }
      if (element.closest(fadeIns) !== element && element.closest(fadeIns)) return;
      if (element.matches(cardGroups)) return revealCards(element);
      if (element.matches(fadeIns)) return reveal(element, [element]);
      if (element.closest(excluded) || element.closest(cardGroups)) return;
      const items = headingOf(element).filter((item) => !bound.has(item));
      items.forEach((item) => bound.add(item));
      if (items[0] instanceof HTMLElement) reveal(items[0], items);
    }

    const targets = [collages, imageGroups, cardGroups, fadeIns, ".eyebrow"].join(", ");
    // Les groupes de cartes passent avant les surtitres qu'ils contiennent (cartes d'équipement).
    const scan = (root: ParentNode) => {
      const found = [...root.querySelectorAll(targets)];
      found.filter((node) => !node.matches(".eyebrow")).forEach(bind);
      found.filter((node) => node.matches(".eyebrow")).forEach(bind);
    };
    const context = gsap.context(() => scan(main), main);
    const mutations = new MutationObserver(records => {
      context.add(() => {
        for (const { addedNodes } of records) {
          for (const node of addedNodes) {
            if (!(node instanceof Element)) continue;
            if (node.matches(targets)) bind(node);
            scan(node);
          }
        }
      });
    });
    mutations.observe(main, { childList: true, subtree: true });

    // Les positions de départ sont mesurées une fois. Sur l'accueil, le film du haut change de longueur après coup
    // (bouton « Lecture simple », retour au film animé, rotation de l'écran) : sans nouvelle mesure, les cartes
    // apparaissaient des milliers de pixels trop tard, et celles de l'équipe restaient invisibles. On remesure donc
    // dès que la hauteur de la page change.
    let lastHeight = document.documentElement.scrollHeight;
    let refreshTimer = 0;
    const resized = new ResizeObserver(() => {
      const height = document.documentElement.scrollHeight;
      if (Math.abs(height - lastHeight) < 2) return;
      lastHeight = height;
      clearTimeout(refreshTimer);
      refreshTimer = window.setTimeout(() => ScrollTrigger.refresh(), 150);
    });
    resized.observe(main);

    return () => {
      resized.disconnect();
      clearTimeout(refreshTimer);
      mutations.disconnect();
      context.revert();
    };
  }, [pathname, reduced]);

  return null;
}
