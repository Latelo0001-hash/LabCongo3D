import type { GalleryImage, ImageComparison } from "./gallery";
export interface Project {
  id: string;
  slug: string;
  name: string;
  summary: string;
  location: string;
  status: "planned" | "in_progress" | "completed";
  publicationStatus: "draft" | "published";
  sections: { title: string; text: string }[];
  schoolIds: string[];
  image?: Pick<GalleryImage, "src" | "detailSrc" | "alt" | "credit">;
  gallery?: GalleryImage[];
  archive?: {
    period: string;
    attribution: string;
    sources: string[];
    comparisons?: readonly ImageComparison[];
  };
  updatedAt: string;
}
