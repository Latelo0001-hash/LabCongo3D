import "./impact-indicators.css";
import { getStatistics } from "../../services/publication";
import { impactMeasures } from "../../data/impact";
import { homeSchoolPhotos } from "../../data/homeSchoolPhotos";
import { activityIllustrations } from "../../data/activityIllustrations";
import { sciencePhotos } from "../../data/sciencePhotos";
import AnimatedCounter from "../animations/AnimatedCounter";
const photos = [homeSchoolPhotos.laboratory, activityIllustrations[0], sciencePhotos.clubs, sciencePhotos.experimentation];
function IndicatorPhoto({ index }: { index: number }) {
  const photo = photos[index % photos.length];
  return <img className="indicator-background" src={photo.src} alt="" width={1536} height={1024} loading="lazy" />;
}
export default function ImpactIndicators({ photoCards = true }: { photoCards?: boolean }) {
  const items = getStatistics();
  if (!items.length)
    return (
      <div className={`public-indicators indicator-grid${photoCards ? " is-photo" : ""}`}>
        {impactMeasures.map((item, index) => (
          <article key={item.title}>
            {photoCards && <IndicatorPhoto index={index} />}
            <div className="indicator-copy">
            {photoCards && <span className="indicator-step">{String(index + 1).padStart(2, "0")}</span>}
            <p className="indicator-status">À documenter</p>
            <h3>{item.title}</h3>
            <p>{item.detail}</p>
            </div>
          </article>
        ))}
      </div>
    );
  return (
    <div className={`public-indicators indicator-grid${photoCards ? " is-photo" : ""}`}>
      {items.map((item, index) => (
        <article key={item.id}>
          {photoCards && <IndicatorPhoto index={index} />}
          <div className="indicator-copy">
          <p className="indicator-value">
            <AnimatedCounter value={item.value} /> {item.unit}
          </p>
          <h3>{item.label}</h3>
          <p>{item.period}</p>
          <small>Source : {item.source}</small>
          </div>
        </article>
      ))}
    </div>
  );
}
