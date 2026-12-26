import { Component, lazy, Suspense, useCallback, useEffect, useRef, useState } from 'react';
import type { PropsWithChildren } from 'react';
import { ArrowUpRight, ChevronUp, MoveDown } from 'lucide-react';
import { useMediaQuery } from '../../hooks/useMediaQuery';
import { scrollImmediately } from '../../lib/lenis';
import { arrivalReveal, at, backdrop, captionRange, captions, cards, chapterAt, clamp, cratesShot, crossingMap, deckLane, dispatchShot, exitShot, filmChapters, filmMark, filmScreens, hero, laboratoryShots, loadingCut, milestones, mix, packingShot, prelude, progressAt, roadChapter, roadShot, sceneMark, sceneShown, schoolChapters, schoolPace, schoolReveal, schoolScroll, schoolStart, seg, setExitPace, steps, stepStarts, stripWidth } from './filmTimeline';
import { useFilm, useFilmScroll } from './useFilm';
import CrossingMap from './CrossingMap';
import SchoolFilm, { StaticSchoolFilm } from './SchoolFilm';
import './film.css';

const FilmCanvas = lazy(() => import('./FilmCanvas'));
// Délais avant chaque nouvel essai de la scène 3D après un échec, en millisecondes.
const retries = [4000, 10000, 25000, 60000];
class CanvasBoundary extends Component<PropsWithChildren<{ onFailure: () => void }>, { failed: boolean }> {
  state = { failed: false };
  static getDerivedStateFromError() { return { failed: true }; }
  componentDidCatch(error: unknown) {
    console.warn('Film : scène 3D indisponible, le film continue sans elle.', error);
    this.props.onFailure();
  }
  render() { return this.state.failed ? null : this.props.children; }
}

const media = { hero: '/media/parcours/hero-v2', deck: '/media/parcours/navire-pont', sea: '/media/parcours/navire-mer' };
const heroMediaVersion = '?v=20261216';
const packingMediaVersion = '?v=20261217';
const ghosts = [
  { word: 'Acheminer', from: 4, to: 5.62, tone: 'dark' },
] as const;

// Message d'accueil : qui est LabCongo, ce qu'elle fait, et comment la soutenir.
function HeroCopy() {
  return <>
    <p className="film-kicker">Initiative éducative basée en RDC</p>
    <h1 className="film-brand-title">LabCongo</h1>
    <p className="film-brand-promise">La science s’apprend <em>en la pratiquant.</em></p>
    <p className="film-hero-text">LabCongo équipe des laboratoires dans les écoles de RDC, forme les enseignants et suit l’usage du matériel dans la durée.</p>
    <div className="film-hero-actions">
      <a href="#agir" className="film-hero-secondary"><span>Soutenir LabCongo</span><ArrowUpRight size={18} aria-hidden="true" /></a>
    </div>
  </>;
}

function ChapterCopy({ card }: { card: (typeof cards)[number] }) {
  return <>
    <p className="film-kicker">{card.kicker}</p>
    <h2>{card.title.slice(0, -card.accent.length)}<em>{card.accent}</em></h2>
    {card.text && <p className="film-text">{card.text}</p>}
    {card.id === 'arrivee' && <>
      <p className="film-origin-route">
        <span><span aria-hidden="true">🇪🇺</span> Collecté en Europe</span>
        <ArrowUpRight size={20} aria-hidden="true" />
        <span><span aria-hidden="true">🇨🇩</span> Destination RDC</span>
      </p>
      <a href="#decouvrir" className="film-link">Découvrir le projet <ArrowUpRight size={18} aria-hidden="true" /></a>
    </>}
  </>;
}

function StaticFilm({ onAnimate }: { onAnimate?: () => void }) {
  const images: Record<string, [string, string]> = {
    collecte: [`${media.hero}/conditionnement.jpg${packingMediaVersion}`, 'l’équipe prépare la mise en caisse d’un microscope dans un laboratoire scolaire.'],
    conteneur: [`${media.hero}/quai.jpg${heroMediaVersion}`, 'des caisses et une équipe qui prépare leur départ près du quai.'],
    route: [`${media.hero}/route.jpg${heroMediaVersion}`, 'un camion transportant un conteneur marqué Europe vers RDC.'],
    navire: [`${media.deck}.jpg${heroMediaVersion}`, 'le pont d’un porte-conteneurs vu du ciel.'],
  };
  const arrival = cards[cards.length - 1];
  return <section className="film-simple" aria-label="Le voyage du matériel scientifique, de l’Europe à la RDC">
    <header className="film-simple-hero">
      <img className="film-simple-hero-image" src={`${media.hero}/laboratoire.jpg${heroMediaVersion}`} alt="Un laboratoire scolaire avec des microscopes, des tabourets verts et un drapeau européen." width={1920} height={1080} fetchPriority="high" />
      <div className="film-simple-hero-copy"><HeroCopy /></div>
      <p className="film-simple-hero-credit">Image d’illustration générée</p>
    </header>
    <div className="film-simple-tools">
      <p>Le voyage du matériel · Europe → RDC</p>
      {onAnimate && <button type="button" onClick={onAnimate}>Activer la scène au défilement</button>}
    </div>
    {cards.slice(0, -1).map((card, i) => {
      const picture = images[card.id];
      return <article key={card.id} className="film-simple-chapter">
        {card.id === 'ocean' ? <CrossingMap still /> : picture && (
          <img src={picture[0]} alt={`Image d’illustration : ${picture[1]}`} loading={i === 0 ? 'eager' : 'lazy'} width="1600" height="900" />
        )}
        <div>
          <ChapterCopy card={card} />
          {card.id === 'ocean' && <div className="film-simple-arrival"><ChapterCopy card={arrival} /></div>}
        </div>
      </article>;
    })}
  </section>;
}

const openingClips = [...laboratoryShots, packingShot, cratesShot, exitShot, dispatchShot];
const filmClips = [...openingClips, roadShot];
type VideoTarget = { progress: number } | { seconds: number };

function HeroClip({ name }: { name: (typeof filmClips)[number]['name'] }) {
  const source = `${media.hero}/${name}`;
  const version = name === packingShot.name ? packingMediaVersion : heroMediaVersion;
  return <video className="film-clip" data-film-clip={name} src={`${source}.mp4${version}`} poster={`${source}.jpg${version}`}
    muted playsInline preload={name === 'laboratoire' ? 'auto' : 'none'} />;
}

export default function FilmSequence() {
  const track = useRef<HTMLElement>(null);
  const stage = useRef<HTMLDivElement>(null);
  const arrivalCopy = useRef<HTMLDivElement>(null);
  const deck = useRef<HTMLVideoElement>(null);
  const sea = useRef<HTMLVideoElement>(null);
  const reduced = useMediaQuery('(prefers-reduced-motion: reduce)');
  // Le mode se décide au chargement, puis seul le bouton le change : un écran qui passait sous 500 px de haut en cours de
  // route (rotation, barres ou outils du navigateur) remplaçait le film par la lecture simple et la page sautait
  // (« cassure » en fin de parcours sur téléphone, remarque de l'utilisateur du 21 octobre 2026). Un écran trop bas au
  // chargement ouvre la lecture simple, d'où le bouton reste disponible.
  const [shortScreen] = useState(() => matchMedia('(max-height: 500px) and (max-width: 950px)').matches);
  // Les plans du navire ont une version plus légère pour les petits écrans.
  const narrow = useMediaQuery('(max-width: 999px)');
  const videoSize = narrow ? '-900' : '';
  // Rythme de la sortie filmée : plus lent au doigt, sur un petit écran (voir `exitPaces`).
  setExitPace(narrow ? 'narrow' : 'wide');
  const chapters = filmChapters();
  const [supported] = useState(() => {
    try {
      const context = document.createElement('canvas').getContext('webgl2');
      const available = Boolean(context);
      context?.getExtension('WEBGL_lose_context')?.loseContext();
      return available;
    } catch { return false; }
  });
  const [simple, setSimple] = useState(shortScreen);
  const [near, setNear] = useState(false);
  const [ready, setReady] = useState(false);
  // Échecs de la scène 3D (mémoire ou réseau, sur téléphone surtout) : le film continue sans elle et la retente.
  const [failures, setFailures] = useState(0);
  const [broken, setBroken] = useState(false);
  // Sur téléphone, la liste des chapitres s'ouvre depuis une ligne compacte.
  const [menu, setMenu] = useState(false);
  const [lost, setLost] = useState(false);
  const onReady = useCallback(() => setReady(true), []);
  const onLost = useCallback((value: boolean) => setLost(value), []);
  // Un échec de la scène 3D ne change jamais de mode : jusqu'au 21 octobre 2026, il remplaçait le film par la lecture
  // simple et la page sautait (« cassure » en fin de parcours sur téléphone, remarque de l'utilisateur). Désormais la 3D
  // se masque, le reste du film (photos, vidéos, textes) continue, et la scène est retentée, cache vidé, à intervalles
  // croissants (`retries`), pour laisser à une coupure passagère le temps de se rétablir. La
  // lecture simple ne s'ouvre plus que par son bouton (ou d'emblée : mouvements réduits, pas de WebGL, écran trop bas).
  const onFailure = useCallback(() => {
    setReady(false);
    setLost(false);
    setFailures((count) => count + 1);
    setBroken(true);
  }, []);
  useEffect(() => {
    if (!broken || failures > retries.length) return;
    const retry = window.setTimeout(() => {
      import('./sceneAssets').then(({ clearSceneCache }) => clearSceneCache()).finally(() => setBroken(false));
    }, retries[failures - 1]);
    return () => window.clearTimeout(retry);
  }, [broken, failures]);
  const possible = supported && !reduced;
  const live = possible && !simple;
  const active = useFilm((state) => chapterAt(sceneMark(at(state.progress)), chapters));
  useFilmScroll(track, live);

  // Quand la hauteur de l'écran change en cours de lecture (rotation, fenêtre, outils du navigateur), le film change de
  // longueur : le lecteur est replacé au même endroit du récit au lieu de sauter plus loin.
  useEffect(() => {
    const element = track.current;
    if (!live || !element) return;
    let height = element.offsetHeight;
    let progress = useFilm.getState().progress;
    const unsubscribe = useFilm.subscribe((state) => { if (element.offsetHeight === height) progress = state.progress; });
    const observer = new ResizeObserver(() => {
      const next = element.offsetHeight;
      if (next === height) return;
      height = next;
      if (progress <= 0 || progress >= 1) return;
      const stageHeight = stage.current?.offsetHeight ?? window.innerHeight;
      scrollImmediately(window.scrollY + element.getBoundingClientRect().top + progress * (next - stageHeight));
    });
    observer.observe(element);
    return () => {
      observer.disconnect();
      unsubscribe();
    };
  }, [live]);

  // Les modèles et vidéos ne se téléchargent qu'à l'approche de la séquence.
  useEffect(() => {
    const element = track.current;
    if (!live || !element) return;
    const observer = new IntersectionObserver((entries) => {
      if (entries.some((entry) => entry.isIntersecting)) {
        setNear(true);
        observer.disconnect();
      }
    }, { rootMargin: '300% 0px' });
    observer.observe(element);
    return () => observer.disconnect();
  }, [live]);

  useEffect(() => {
    if (!live || !near || !stage.current) return;
    const element = stage.current;
    const clips = filmClips.flatMap((shot) => {
      const video = element.querySelector<HTMLVideoElement>(`[data-film-clip="${shot.name}"]`);
      return video ? [{ ...shot, video }] : [];
    });
    const deckVideo = deck.current;
    const seaVideo = sea.current;
    const videos = [...clips.map(({ video }) => video), deckVideo, seaVideo];
    const targets = new Map<HTMLVideoElement, VideoTarget>();
    const canvas = element.querySelector('.film-canvas');
    const canShowCanvas = ready && !lost && !broken;
    const seek = (video: HTMLVideoElement, target: VideoTarget) => {
      if (video.readyState === 0 || video.seeking || video.error || !Number.isFinite(video.duration)) return;
      const end = Math.max(0, video.duration - .04);
      const time = 'progress' in target ? target.progress * end : clamp(target.seconds, 0, end);
      if (Math.abs(video.currentTime - time) > .03) video.currentTime = time;
    };
    const follow = (event: Event) => {
      const video = event.currentTarget as HTMLVideoElement;
      const target = targets.get(video);
      if (target !== undefined) seek(video, target);
    };
    const scrub = (video: HTMLVideoElement, target: VideoTarget) => {
      targets.set(video, target);
      if (video.preload === 'none') {
        video.preload = 'auto';
        video.load();
      }
      seek(video, target);
    };
    const paint = () => {
      const p = useFilm.getState().progress;
      const x = at(p);
      const scene = sceneMark(x);
      const width = element.clientWidth;
      const height = Math.max(1, element.clientHeight);
      const aspect = width / height;
      const set = (name: string, value: number | string) => element.style.setProperty(name, String(value));
      element.style.backgroundColor = `rgb(${backdrop(scene)})`;
      set('--film-progress', p);
      const canvasInView = sceneShown(x);
      const yardVisible = canShowCanvas && x >= loadingCut;
      set('--opening-opacity', yardVisible ? 0 : 1);
      element.toggleAttribute('data-light-scene', yardVisible && scene < roadChapter);

      // Les vidéos suivent le défilement dans les deux sens et se chargent avant leur entrée à l'écran.
      let packingFocus = 0;
      for (const clip of clips) {
        if (canShowCanvas && (clip.name === dispatchShot.name || clip.name === roadShot.name)) {
          clip.video.style.opacity = '0';
          continue;
        }
        clip.video.style.opacity = String(clip.dissolve ? seg(x, clip.from, clip.from + clip.dissolve) : 1);
        if (x >= clip.from - .48 && x <= clip.to + .2) {
          const progress = clamp((x - clip.from) / (clip.to - clip.from));
          if (clip.name === packingShot.name && aspect <= 1) {
            const placementEnd = .4;
            const closingStart = .69;
            const towardTechnician = seg(progress, .28, .43);
            const towardCrate = seg(progress, closingStart, .86);
            packingFocus = towardTechnician * (1 - towardCrate);
            const focus = mix(44, 82, packingFocus);
            clip.video.style.setProperty('--packing-focus', `${focus.toFixed(2)}%`);

            // Laisse le temps de voir la technicienne ranger les accessoires avant le retour sur la caisse.
            const accessories = clamp((progress - placementEnd) / (closingStart - placementEnd));
            const closing = clamp((progress - closingStart) / (1 - closingStart));
            const videoProgress = Math.min(progress, placementEnd) + .18 * accessories + .42 * closing;
            scrub(clip.video, { progress: videoProgress });
            continue;
          }
          const exitTime = clamp((x - exitShot.from) / (loadingCut - exitShot.from)) * exitShot.yardCutSeconds;
          scrub(clip.video, clip.name === exitShot.name ? { seconds: exitTime } : { progress });
        }
      }
      set('--packing-caption-offset', `${(height * .4 * packingFocus).toFixed(1)}px`);
      const intro = element.querySelector<HTMLElement>('.film-hero');
      if (intro) {
        const shown = clamp((hero.to - x) / .2);
        set('--intro-opacity', shown);
        intro.style.transform = `translateY(${(shown - 1) * 16}px)`;
        intro.inert = shown < .05;
      }
      element.toggleAttribute('data-intro', x < hero.cue);
      set('--canvas-opacity', yardVisible ? 1 - seg(scene, 6.52, 6.87) : 0);
      set('--loading-visibility', canvasInView && x >= loadingCut ? 'visible' : 'hidden');
      canvas?.toggleAttribute('data-off', !canShowCanvas || !canvasInView);
      element.querySelectorAll<HTMLElement>('.film-ghost').forEach((ghost, i) => {
        const { from, to } = ghosts[i];
        ghost.style.opacity = String(seg(scene, from, from + .4) * (1 - seg(scene, to - .4, to)));
        ghost.style.transform = `translateX(${mix(10, -40, seg(scene, from, to))}%)`;
      });
      // Les étapes de la collecte avancent avec le matériel, jusqu'à la fermeture des caisses.
      set('--steps-opacity', seg(scene, .6, .85) * (1 - seg(scene, 2.2, 2.45)));
      element.querySelectorAll<HTMLElement>('.film-steps li').forEach((item, i) => item.classList.toggle('is-active', scene >= stepStarts[i]));
      // Les sous-titres occupent le haut de l'écran et laissent le matériel visible.
      element.querySelectorAll<HTMLElement>(':scope > .film-captions .film-caption').forEach((caption, i) => {
        const [from, to] = captionRange(captions[i].step);
        const visible = clamp(Math.min((scene - from) / .1, (to - scene) / .1));
        caption.style.opacity = String(visible);
        caption.style.transform = `translateY(${(1 - visible) * 12}px)`;
        caption.setAttribute('aria-hidden', String(visible < .05));
      });
      set('--band-shift', `${mix(0, -55, seg(scene, roadChapter, 5.72))}%`);
      const band = seg(scene, roadChapter, 5.45) * (1 - seg(scene, 5.58, 5.85));
      set('--band-opacity', band);
      // Vue du ciel, la route s'ouvre sur le pont du navire : d'abord dans son couloir, puis plein écran.
      const open = seg(scene, 6.42, 6.77), half = stripWidth(aspect) * 50;
      set('--reveal-clip', `inset(${mix(100, 0, seg(scene, 6.17, 6.42))}% ${mix(100 - deckLane * 100 - half, 0, open)}% 0 ${mix(deckLane * 100 - half, 0, open)}%)`);
      // Le fondu vers la mer attend que la proue soit entrée dans l'image.
      // Du port à la mer, deux plans d'angles et de navires différents. Superposés en fondu, ils faisaient cassure ; un passage
      // par le bleu nuit laissait le texte seul à l'écran, sans vidéo (remarques de l'utilisateur, 22 octobre 2026). La mer
      // s'ouvre donc depuis une fente verticale au centre, comme la route s'ouvre sur le navire, pendant que la caméra
      // avance encore sur le port : il y a toujours une image, sans surimpression.
      const sea = seg(scene, 7.2, 7.62);
      set('--deck-scale', mix(1, 1.06, seg(scene, 7.05, 7.62)));
      set('--sea-opacity', scene > 7.2 && scene < crossingMap.visible ? 1 : 0);
      set('--sea-clip', `inset(0 ${mix(50, 0, sea).toFixed(2)}% 0 ${mix(50, 0, sea).toFixed(2)}%)`);
      set('--sea-scale', mix(1.08, 1, seg(scene, 7.07, 8.87)));
      // Le plan va des grues à la proue sur la même plage de défilement, selon la durée du fichier chargé.
      if (deckVideo && scene >= 5.55 && scene < crossingMap.visible) scrub(deckVideo, { progress: mix(.04, 1, seg(scene, 6.17, 7.47)) });
      if (seaVideo && scene >= 6.45 && scene < crossingMap.visible) scrub(seaVideo, { seconds: 19.5 * seg(scene, 7.07, 9.17) });
      element.querySelectorAll<HTMLElement>(':scope > .film-cards .film-card').forEach((card, i) => {
        const { id, from, to } = cards[i];
        const visible = id === 'arrivee' ? arrivalReveal(scene) * (1 - schoolReveal(scene)) : clamp(Math.min((scene - from) / .2, (to - scene) / .2));
        card.style.opacity = String(visible);
        card.style.transform = `translateY(${(1 - visible) * 16}px)`;
        card.setAttribute('aria-hidden', String(visible < .05));
        card.inert = visible < .05;
      });
    };
    videos.forEach((video) => {
      video?.addEventListener('loadedmetadata', follow);
      video?.addEventListener('seeked', follow);
    });
    paint();
    window.addEventListener('resize', paint);
    const unsubscribe = useFilm.subscribe(paint);
    return () => {
      unsubscribe();
      window.removeEventListener('resize', paint);
      videos.forEach((video) => {
        video?.removeEventListener('loadedmetadata', follow);
        video?.removeEventListener('seeked', follow);
      });
    };
  }, [live, near, ready, lost, broken]);

  const chapterDestination = (index: number) => {
    if (index === 0) return -prelude;
    const chapter = chapters[index];
    if (index < cards.length) return Math.max(chapter.start, cards[index].from + .2);
    return schoolStart + schoolScroll(schoolChapters[index - cards.length].from + .13, schoolPace());
  };
  const seekChapter = (index: number) => {
    const element = track.current;
    const stageHeight = stage.current?.offsetHeight ?? window.innerHeight;
    if (!element) return;
    // Atteindre le texte pleinement visible, après son fondu d’entrée ; le premier chapitre ramène au message d'accueil.
    scrollImmediately(window.scrollY + element.getBoundingClientRect().top + progressAt(filmMark(chapterDestination(index))) * (element.offsetHeight - stageHeight));
    setMenu(false);
  };
  const changeMode = () => {
    setReady(false);
    setLost(false);
    setSimple((value) => !value);
    requestAnimationFrame(() => document.getElementById('le-voyage')?.scrollIntoView());
  };

  if (!live) return <div id="le-voyage"><StaticFilm onAnimate={possible ? changeMode : undefined} /><StaticSchoolFilm /></div>;
  return <section id="le-voyage" ref={track} className="film" style={{ height: `${(filmScreens() + 1) * 100}svh` }} aria-label="Le voyage du matériel scientifique, de l’Europe à la RDC">
    <span id="ecole" className="film-school-anchor" style={{ top: `${progressAt(filmMark(chapterDestination(cards.length))) * filmScreens() * 100}svh` }} aria-hidden="true" />
    <div ref={stage} className="film-stage" data-intro="">
      <div className="film-progress" aria-hidden="true" />
      <div className="film-video film-opening" aria-hidden="true">
        {openingClips.map((shot) => <HeroClip key={shot.name} name={shot.name} />)}
      </div>
      {ghosts.map((ghost) => <p key={ghost.word} className={`film-ghost is-${ghost.tone}`} aria-hidden="true">{ghost.word}</p>)}
      <div className="film-canvas" aria-hidden="true" data-lost={lost || broken ? '' : undefined}>
        {near && !broken && <CanvasBoundary key={failures} onFailure={onFailure}><Suspense fallback={null}><FilmCanvas onReady={onReady} onLost={onLost} /></Suspense></CanvasBoundary>}
      </div>
      {near && !ready && !failures && <p className="film-loading" role="status">Le matériel se prépare…</p>}
      <ol className="film-steps" aria-hidden="true">
        {steps.map((step, i) => <li key={step}><span>0{i + 1}</span>{step}</li>)}
      </ol>
      <ol className="film-band" aria-hidden="true">
        {milestones.map((milestone, i) => <li key={milestone}><span>0{i + 1}</span>{milestone}</li>)}
      </ol>
      <div className="film-video film-road" aria-hidden="true"><HeroClip name={roadShot.name} /></div>
      {/* Les affiches restent visibles pendant le chargement progressif des séquences du navire. */}
      <div className="film-video film-deck" aria-hidden="true">
        <video ref={deck} src={`${media.deck}${videoSize}.mp4${heroMediaVersion}`} poster={`${media.deck}.jpg${heroMediaVersion}`} muted playsInline preload="none" />
      </div>
      <div className="film-video film-sea" aria-hidden="true">
        <video ref={sea} src={`${media.sea}${videoSize}.mp4`} poster={`${media.sea}.jpg`} muted playsInline preload="none" />
      </div>
      <SchoolFilm narrow={narrow} />
      <CrossingMap arrivalCopy={arrivalCopy} />
      <div className="film-hero"><HeroCopy /><p className="film-scroll-cue" aria-hidden="true"><MoveDown size={16} />Faites défiler</p></div>
      <div className="film-cards">
        {cards.map((card) => {
          const isArrival = card.id === 'arrivee';
          return <div key={card.id} ref={isArrival ? arrivalCopy : undefined} className={`film-card is-${card.place} is-${card.tone}${isArrival ? ' is-arrival' : ''}${card.title.length > 40 ? ' is-long' : ''}`} aria-hidden="true">
            <ChapterCopy card={card} />
          </div>;
        })}
      </div>
      <div className="film-captions">
        {captions.map((caption) => <div key={caption.step} className="film-caption" aria-hidden="true">
          <p className="film-kicker">0{caption.step + 1} · {steps[caption.step]}</p>
          <h3>{caption.title}</h3>
          <p className="film-text">{caption.text}</p>
        </div>)}
      </div>
      <div className="film-footer">
        <div className="film-bottom">
          <a href="#decouvrir" className="film-skip" aria-label="Passer le film"><MoveDown size={18} aria-hidden="true" /><span>Passer le film</span></a>
          <p className="film-scroll-cue" aria-hidden="true"><MoveDown size={16} />Faites défiler</p>
          <button type="button" className="film-chapters-toggle" aria-expanded={menu} aria-controls="film-chapters" onClick={() => setMenu((open) => !open)}>
            <span>0{active + 1} / 0{chapters.length}</span>{chapters[active].label}<ChevronUp size={16} aria-hidden="true" />
          </button>
          <nav id="film-chapters" className={`film-chapters${menu ? ' is-open' : ''}`} aria-label="Étapes du voyage">
            {chapters.map((chapter, i) => <button key={chapter.label} type="button" aria-label={`Étape ${i + 1} : ${chapter.label}`} aria-current={i === active ? 'step' : undefined} onClick={() => seekChapter(i)}>
              <span>0{i + 1}</span><span className="film-chapter-label">{chapter.label}</span>
            </button>)}
          </nav>
          <button type="button" className="film-mode" onClick={changeMode}>Lecture simple</button>
        </div>
      </div>
    </div>
  </section>;
}
