import { pillars } from "../../data/editorialContent";
import { activityIllustrations } from "../../data/activityIllustrations";
import { sciencePhotos } from "../../data/sciencePhotos";
import "./approach-cards.css";
const photos = [activityIllustrations[0], sciencePhotos.experimentation, sciencePhotos.metiers];
export default function ApproachCards() {
  return <div className="shared-approach-cards">{pillars.map((item, index) => <article key={item.id}><img src={photos[index].src} alt="" width={1536} height={1024} loading="lazy" /><div><span>{item.number}</span><h3>{item.label}</h3><p>{item.summary}</p></div></article>)}</div>;
}
