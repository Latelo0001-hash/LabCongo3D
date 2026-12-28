import { sciencePhotos } from "../../../data/sciencePhotos";
import ApproachContent from "../../Process/ApproachContent";

const background = sciencePhotos.clubs;

export default function ProcessSection() {
  return (
    <div id="approche" className="home-approach-film">
      <div className="home-still-backdrop" aria-hidden="true">
        <img
          src={background.src}
          srcSet={`${background.small} 640w, ${background.src} ${background.width}w`}
          sizes="100vw"
          width={background.width}
          height={background.height}
          alt=""
          loading="lazy"
          decoding="async"
        />
      </div>
      <ApproachContent eyebrow="03 — Notre approche" short />
    </div>
  );
}
