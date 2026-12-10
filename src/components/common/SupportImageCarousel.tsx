import { useEffect, useState } from "react";
import { ArrowLeft, ArrowRight, Pause, Play, PackageCheck, Building2, HeartHandshake, ArrowUpRight } from "lucide-react";
import { Swiper, SwiperSlide } from "swiper/react";
import { A11y, Autoplay, Pagination } from "swiper/modules";
import type { Swiper as SwiperInstance } from "swiper";
import { Link } from "react-router-dom";
import { supportOptions } from "../../data/editorialContent";
import { activityIllustrations } from "../../data/activityIllustrations";
import { sciencePhotos } from "../../data/sciencePhotos";
import { useMediaQuery } from "../../hooks/useMediaQuery";
import "swiper/css";
import "swiper/css/pagination";
import "./support-image-carousel.css";

const photos = [activityIllustrations[0], activityIllustrations[1], sciencePhotos.metiers];
const icons = [PackageCheck, Building2, HeartHandshake];
const slides = supportOptions.map((option, index) => ({ ...option, photo: photos[index], Icon: icons[index] }));

export default function SupportImageCarousel() {
  const [instance, setInstance] = useState<SwiperInstance | null>(null);
  const [paused, setPaused] = useState(false);
  const [focused, setFocused] = useState(false);
  const reducedMotion = useMediaQuery("(prefers-reduced-motion: reduce)");
  useEffect(() => {
    if (!instance || instance.destroyed) return;
    if (paused || focused || reducedMotion) instance.autoplay.stop();
    else instance.autoplay.start();
    return () => { if (!instance.destroyed) instance.autoplay.stop(); };
  }, [instance, paused, focused, reducedMotion]);

  return <div className="support-image-carousel" role="region" aria-roledescription="carrousel" aria-label="Contribuer à LabCongo en images"
    onFocusCapture={() => setFocused(true)}
    onBlurCapture={event => { if (!event.currentTarget.contains(event.relatedTarget)) setFocused(false); }}>
    <Swiper id="support-image-slider" className="support-image-slider" modules={[A11y, Autoplay, Pagination]} onSwiper={setInstance}
      slidesPerView={1.08} slidesPerGroup={1} spaceBetween={0} speed={reducedMotion ? 0 : 650} rewind
      autoplay={reducedMotion ? false : { delay: 5000, disableOnInteraction: false, pauseOnMouseEnter: true }}
      pagination={{ clickable: true }}
      breakpoints={{ 640: { slidesPerView: 2.1, slidesPerGroup: 1 }, 1000: { slidesPerView: 2.7, slidesPerGroup: 1 } }}
      a11y={{ enabled: true, containerMessage: "Contribuer à LabCongo en images", itemRoleDescriptionMessage: "Image", slideLabelMessage: "Image {{index}} sur {{slidesLength}}", paginationBulletMessage: "Afficher le groupe d’images {{index}}" }}>
      {slides.map(({photo, title, text, label, to, Icon}, index) => <SwiperSlide key={title}><article className="support-image-slide" aria-labelledby={`support-slide-${index}`}>
        <img src={photo.src} alt={photo.alt} width={1536} height={1024} loading="lazy" decoding="async" />
        <div className="support-image-caption"><div className="support-image-heading"><span className="support-image-icon"><Icon size={27} strokeWidth={1.5} aria-hidden="true" /></span><h3 id={`support-slide-${index}`}>{title}</h3></div><p>{text}</p><Link className="support-image-link" to={to}>{label} <ArrowUpRight size={17} aria-hidden="true" /></Link></div>
      </article></SwiperSlide>)}
    </Swiper>
    <div className="support-image-controls">
      {!reducedMotion && <button type="button" onClick={() => setPaused(value => !value)} aria-label={paused ? "Relancer les images" : "Mettre les images en pause"} aria-pressed={paused}>{paused ? <Play size={16} aria-hidden="true" /> : <Pause size={16} aria-hidden="true" />}</button>}
      <button type="button" onClick={() => instance?.slidePrev()} aria-label="Image précédente" aria-controls="support-image-slider"><ArrowLeft size={18} aria-hidden="true" /></button>
      <button type="button" onClick={() => instance?.slideNext()} aria-label="Image suivante" aria-controls="support-image-slider"><ArrowRight size={18} aria-hidden="true" /></button>
    </div>
  </div>;
}
