import { useEffect, useRef, useState } from 'react';
import { at, clamp, crossingMap, mix, sceneMark, schoolChapters, schoolInstallation, schoolPace, schoolScreens, schoolStart, schoolTime, seg } from './filmTimeline';
import { useFilm } from './useFilm';
import './film.css';
import './schoolFilm.css';

// Parcours en RDC, suite du film d'ouverture et même grammaire : scène fixe pilotée par le défilement, vidéos suivies
// image par image, fond assombri derrière chaque texte. L'équipe de l'école ouvre le conteneur, le laboratoire s'équipe,
// puis la leçon.
const media = '/media/parcours/ecole';
const arrival = `${media}-arrivee-v2`;
// Chaque vidéo apparaît en fondu sur la précédente, à partir de `from` (choix de l'utilisateur, qui préfère le fondu à
// l'ouverture depuis une fente centrale) ; une image reste toujours à l'écran. `play` : plage où une vidéo avance
// (l'installation finit avant que la leçon n'apparaisse). L'utilisateur a retiré du film les photos du laboratoire
// équipé et de la classe, qui suivaient l'installation : elles ne servent plus qu'à la version fixe.
// L'installation, refaite le 28 décembre 2026 dans la salle jaune de la leçon (à la demande de l'utilisateur) : les
// caisses posées dans l'allée s'ouvrent et le matériel 3D se pose sur les tables, comme la collecte du film d'ouverture à
// l'envers (rendue à l'avance par scripts/installation : une seconde scène 3D en direct ferait décrocher les téléphones). La salle s'équipe de gauche à droite ; sur un écran étroit, qui n'en montre qu'un quart, le
// cadre suit le matériel (`pan` : repères [avancement de la vidéo, position horizontale en %]) et l'installation dure
// plus longtemps, pour que ce glissement reste lent.
type Shot = { name: string; small?: boolean; src: string; poster: string; from: number; play: readonly [number, number]; pan?: readonly (readonly [number, number])[]; position: string };
const shots: Shot[] = [
  { name: 'portes', small: true, src: `${arrival}.mp4`, poster: `${arrival}.jpg`, from: 0, play: [.02, 1.4], position: '49% 50%' },
  { name: 'installation', small: true, src: `${media}-installation-v3.mp4`, poster: `${media}-installation-v3.jpg`, from: 1.2, play: schoolInstallation.play, pan: [[0, 50], [.14, 50], [.36, 6], [.42, 6], [.92, 93]], position: '50% 50%' },
  { name: 'lecon', small: true, src: `${media}-lecon-v2.mp4`, poster: `${media}-lecon-v2.jpg`, from: 2.45, play: [2.5, 3.2], position: '50% 50%' },
];
const reveal = .22;
const along = (keys: readonly (readonly [number, number])[], t: number) => {
  const next = keys.findIndex(([at]) => t <= at);
  if (next <= 0) return keys[next < 0 ? keys.length - 1 : 0][1];
  return mix(keys[next - 1][1], keys[next][1], seg(t, keys[next - 1][0], keys[next][0]));
};
type Text = { from: number; to: number; kicker: string; title: string; accent?: string; text: string };
// Les textes reprennent le parcours décrit sur le site (`journeySteps`, `process`).
const chapters: Text[] = [
  { from: schoolChapters[0].from, to: .75, kicker: '07 / L’arrivée · L’école', title: 'Réceptionner et vérifier.', accent: 'et vérifier.', text: 'À l’arrivée, le matériel est contrôlé, comparé à l’inventaire, puis envoyé à l’école.' },
  { from: schoolChapters[1].from, to: 1.9, kicker: '08 / L’installation · Le laboratoire', title: 'Donner vie au laboratoire.', accent: 'au laboratoire.', text: 'On installe et on teste avant les premiers cours.' },
  { from: schoolChapters[2].from, to: schoolScreens + 1, kicker: '09 / L’utilisation · Les élèves', title: 'Observer, manipuler et apprendre ensemble.', accent: 'apprendre ensemble.', text: 'Enseignants et élèves apprennent à utiliser le matériel en sécurité.' },
];
const captions: Text[] = [
  { from: .8, to: 1.2, kicker: 'Contrôler', title: 'Chaque caisse est vérifiée.', text: 'Son contenu est comparé à l’inventaire fait avant le départ.' },
  { from: 1.95, to: 2.45, kicker: 'Installer et tester', title: 'Chaque appareil trouve sa place.', text: 'Les équipements sont installés et testés dans une salle adaptée.' },
];
// Version fixe (mouvements réduits, petit écran en paysage) : un plan par chapitre.
const stills = [
  { src: `${arrival}.jpg`, alt: 'Image d’illustration générée : un camion portant un conteneur bleu est accueilli dans la cour d’une école, sous le drapeau de la RDC.' },
  { src: `${media}-labo-equipe-v2.jpg`, alt: 'Image d’illustration générée : le laboratoire d’une école secondaire, sous le drapeau de la RDC, tables équipées de microscopes, de tubes à essai et de verrerie.' },
  { src: `${media}-eleves-v2.jpg`, alt: 'Image d’illustration générée : des élèves en blouse blanche travaillent aux microscopes et prennent des notes, sous le drapeau de la RDC, avec leur enseignante.' },
];

const Title = ({ title, accent }: { title: string; accent?: string }) => accent && title.endsWith(accent)
  ? <>{title.slice(0, -accent.length)}<em>{accent}</em></>
  : <>{title}</>;

const filmLabel = 'En RDC : l’arrivée du matériel à l’école, l’installation et l’utilisation';
const heroScene = () => sceneMark(at(useFilm.getState().progress));

export function StaticSchoolFilm() {
  return (
    <section id="ecole" className="school-film-static" aria-labelledby="school-film-title">
      <div className="container">
        <p className="eyebrow" id="school-film-title">En RDC · De l’arrivée à la première expérience</p>
        {chapters.map((chapter, i) => <article key={chapter.kicker} className="school-film-chapter">
          <img src={stills[i].src} alt={stills[i].alt} width="1920" height="1072" loading="lazy" />
          <div>
            <p className="film-kicker">{chapter.kicker}</p>
            <h2><Title title={chapter.title} accent={chapter.accent} /></h2>
            <p className="film-text">{chapter.text}</p>
          </div>
        </article>)}
      </div>
    </section>
  );
}

export default function SchoolFilm({ narrow }: { narrow: boolean }) {
  const stage = useRef<HTMLDivElement>(null);
  const [near, setNear] = useState(false);

  useEffect(() => {
    if (near) return;
    const prepare = () => {
      if (heroScene() >= crossingMap.depart - .4) setNear(true);
    };
    prepare();
    return useFilm.subscribe(prepare);
  }, [near]);

  useEffect(() => {
    const scene = stage.current;
    if (!near || !scene) return;
    const layers = [...scene.querySelectorAll<HTMLElement>('.school-film-shot')];
    const videos = layers.map((layer) => layer.querySelector('video'));
    const targets = shots.map(() => 0);
    // Les vidéos suivent le défilement image par image, dans les deux sens.
    const seek = () => videos.forEach((video, i) => {
      if (video && video.readyState > 0 && Number.isFinite(video.duration) && !video.seeking &&
          Math.abs(video.currentTime - targets[i]) > .03) video.currentTime = targets[i];
    });
    const paint = () => {
      const heroPosition = heroScene();
      const x = schoolTime(heroPosition - schoolStart, schoolPace());
      scene.style.opacity = heroPosition >= crossingMap.fadeStart ? '1' : '0';
      scene.setAttribute('aria-hidden', String(heroPosition < crossingMap.end));
      shots.forEach((shot, i) => {
        const layer = layers[i];
        if (!layer) return;
        const next = shots[i + 1];
        const entered = i === 0 ? 1 : seg(x, shot.from, shot.from + reveal);
        // Un plan entièrement recouvert par le suivant n'est plus dessiné.
        const covered = next ? seg(x, next.from, next.from + reveal) >= 1 : false;
        layer.style.visibility = entered > 0 && !covered ? 'visible' : 'hidden';
        layer.style.opacity = String(entered);
        const video = videos[i];
        if (!video) return;
        if (video.preload === 'none' && x >= shot.from - .68) {
          video.preload = 'auto';
          video.load();
        }
        const played = clamp((x - shot.play[0]) / (shot.play[1] - shot.play[0]));
        targets[i] = Math.max(0, (video.duration || 8) - .05) * played;
        if (shot.pan) video.style.objectPosition = narrow
          ? `${along(shot.pan, played).toFixed(2)}% 50%` : shot.position;
      });
      seek();
      // Textes et voiles : chapitres, puis sous-titres, chacun avec son voile du côté du texte.
      const scrims = scene.querySelectorAll<HTMLElement>('.film-scrim');
      const show = (items: NodeListOf<HTMLElement>, texts: Text[], offset: number) => items.forEach((item, i) => {
        const { from, to } = texts[i];
        const visible = clamp(Math.min((x - from) / .12, (to - x) / .12));
        item.style.opacity = String(visible);
        item.style.transform = `translateY(${(1 - visible) * 14}px)`;
        item.setAttribute('aria-hidden', String(visible < .05));
        const scrim = scrims[offset + i];
        if (scrim) {
          scrim.style.opacity = String(visible);
          scrim.style.visibility = visible > 0 ? 'visible' : 'hidden';
        }
      });
      show(scene.querySelectorAll<HTMLElement>('.film-card'), chapters, 0);
      show(scene.querySelectorAll<HTMLElement>('.film-caption'), captions, chapters.length);
    };
    paint();
    const unsubscribe = useFilm.subscribe(paint);
    videos.forEach((video) => {
      video?.addEventListener('seeked', seek);
      video?.addEventListener('loadedmetadata', paint);
    });
    return () => {
      unsubscribe();
      videos.forEach((video) => {
        video?.removeEventListener('seeked', seek);
        video?.removeEventListener('loadedmetadata', paint);
      });
    };
  }, [near, narrow]);

  return (
    <div ref={stage} className="school-film-stage" role="region" aria-label={filmLabel} aria-hidden="true">
      {shots.map((shot) => <div key={shot.name} className="school-film-shot" aria-hidden="true">
        {near && <video src={shot.small && narrow ? shot.src.replace('.mp4', '-900.mp4') : shot.src} poster={shot.poster}
          muted playsInline preload={shot.name === 'portes' ? 'auto' : 'none'} style={{ objectPosition: shot.position }} />}
      </div>)}
      <div className="film-scrims" aria-hidden="true">
        {chapters.map((chapter) => <div key={chapter.kicker} className="film-scrim is-top-left" />)}
        {captions.map((caption) => <div key={caption.kicker} className="film-scrim is-caption" />)}
      </div>
      <div className="film-cards">
        {chapters.map((chapter) => <div key={chapter.kicker} className={`film-card is-top-left is-light${chapter.title.length > 40 ? ' is-long' : ''}`} aria-hidden="true">
          <p className="film-kicker">{chapter.kicker}</p>
          <h2><Title title={chapter.title} accent={chapter.accent} /></h2>
          <p className="film-text">{chapter.text}</p>
        </div>)}
      </div>
      <div className="film-captions">
        {captions.map((caption) => <div key={caption.kicker} className="film-caption" aria-hidden="true">
          <p className="film-kicker">{caption.kicker}</p>
          <h3>{caption.title}</h3>
          <p className="film-text">{caption.text}</p>
        </div>)}
      </div>
    </div>
  );
}
