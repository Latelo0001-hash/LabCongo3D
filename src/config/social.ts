export type SocialLink = {
  network: "facebook" | "instagram" | "linkedin" | "youtube" | "x";
  label: string;
  url: string;
};

// Ajouter uniquement les adresses officielles confirmées par l’équipe.
export const socialLinks: readonly SocialLink[] = [];
