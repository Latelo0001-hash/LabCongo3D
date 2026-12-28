import type { PropsWithChildren } from "react";
// Bloc qui apparaît d'un seul tenant à son entrée à l'écran (fondu et petite montée) : l'animation est posée par
// ReferenceMotion, la même que pour les titres et les cartes du reste du site.
export default function FadeIn({ children }: PropsWithChildren) {
  return <div data-scroll-reveal>{children}</div>;
}
