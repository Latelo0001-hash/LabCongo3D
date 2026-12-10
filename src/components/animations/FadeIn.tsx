import type { PropsWithChildren } from "react";
// L’apparition est pilotée par ReferenceMotion pour éviter les animations imbriquées.
export default function FadeIn({ children }: PropsWithChildren) {
  return <div data-scroll-reveal>{children}</div>;
}
