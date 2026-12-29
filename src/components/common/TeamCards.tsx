import HoverRevealCards from "../ui/cards";
import type { TeamMemberProfile } from "../../data/presentation";

const portraitCrops: Record<string, { position: string; zoom: number }> = {
  "kethia-bakaato": { position: "50% 6%", zoom: 1.15 },
  "benjamin-itamba": { position: "50% 43%", zoom: 1 },
  "lombi-evy": { position: "50% 47%", zoom: 1 },
};

// « Prénom NOM » : le premier mot (le prénom) sur la première ligne, le reste (le nom) sur la seconde.
const nameLines = (name: string) => {
  const [first, ...rest] = name.trim().split(/\s+/);
  return rest.length ? [first, rest.join(" ")] : [first];
};

export default function TeamCards({ members }: { members: readonly TeamMemberProfile[] }) {
  return <HoverRevealCards label="L’équipe LabCongo" items={members.map(member => ({
    id: member.slug, title: member.name, titleLines: nameLines(member.name), subtitle: member.role ?? "Équipe LabCongo", href: `/equipe/${member.slug}`,
    imageUrl: member.photo.src, imageSmall: member.photo.small, imageAlt: `Portrait de ${member.name}`,
    imageWidth: member.photo.width, imageHeight: member.photo.height,
    imagePosition: portraitCrops[member.slug]?.position ?? member.photo.position,
    imageZoom: portraitCrops[member.slug]?.zoom ?? member.photo.zoom ?? 1,
  }))} />;
}
