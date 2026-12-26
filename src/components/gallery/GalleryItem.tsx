import { Expand } from "lucide-react";
import type { GalleryImage } from "../../types/gallery";
import Photo from "./Photo";
export default function GalleryItem({
  image,
  label,
  onOpen,
}: {
  image: GalleryImage;
  label?: string;
  onOpen: () => void;
}) {
  return (
    <button
      type="button"
      className="gallery-item"
      onClick={onOpen}
      aria-label={`Agrandir : ${label ? `${label} — ` : ""}${image.alt}`}
    >
      <span className="gallery-thumbnail">
        <Photo key={image.src} image={image} />
        {label && <span className="gallery-label">{label}</span>}
        <span className="gallery-expand">
          <Expand size={18} aria-hidden="true" />
        </span>
      </span>
      <span className="gallery-caption">{image.caption ?? image.alt}</span>
    </button>
  );
}
