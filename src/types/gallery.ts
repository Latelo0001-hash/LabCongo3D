export interface GalleryImage {
  id: string;
  src: string;
  detailSrc?: string;
  alt: string;
  caption?: string;
  credit?: string;
}
export interface ImageComparison {
  id: string;
  title: string;
  before: GalleryImage;
  intermediate?: GalleryImage;
  after: GalleryImage;
}

export interface PhotoComparison extends ImageComparison {
  schoolId: string;
  publicationStatus: "draft" | "published";
}
