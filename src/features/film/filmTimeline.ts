export const clamp = (value: number, min = 0, max = 1) => Math.max(min, Math.min(max, value));
export const mix = (from: number, to: number, t: number) => from + (to - from) * t;
const ease = (t: number) => t * t * (3 - 2 * t);

// Le film se mesure en écrans de défilement (voir `at`). Le premier chapitre commence à 0, après le prélude.
export const prelude = .5;
// Avancement adouci de 0 à 1 entre deux repères, en écrans.
export const seg = (x: number, from: number, to: number) => ease(clamp((x - from) / (to - from)));

export const departAt = 5.06;
export const roadChapter = 5.25;
export const crossingMap = {
  start: 7.46, visible: 7.62, depart: 8.08, arrival: 8.78, arrivalVisible: 8.93,
  zoomStart: 8.91, fadeStart: 9.42, end: 9.72,
} as const;
export const arrivalReveal = (scene: number) => seg(scene, crossingMap.arrival, crossingMap.arrivalVisible);
export const schoolReveal = (scene: number) => seg(scene, crossingMap.fadeStart, crossingMap.end);

export const schoolStart = 9.62;
export const schoolScreens = 3.5;
export const schoolInstallation = { play: [1.32, 2.4], narrowPace: 1.8 } as const;
export const schoolChapters = [
  { label: 'École', from: .1 },
  { label: 'Installation', from: 1.38 },
  { label: 'Leçon', from: 2.52 },
] as const;
// L'installation prend plus de temps sur écran étroit, en suivant le matériel d'une paillasse à l'autre.
export function schoolTime(scrolled: number, pace: number) {
  const [from, to] = schoolInstallation.play;
  return scrolled - clamp(scrolled - from, 0, (to - from) * pace) * (1 - 1 / pace);
}
export function schoolScroll(time: number, pace: number) {
  const [from, to] = schoolInstallation.play;
  return time + clamp(time - from, 0, to - from) * (pace - 1);
}

const journeyChapters = [
  { label: 'Collecte', start: 0 },
  { label: 'Conteneur', start: 2.9 },
  { label: 'Route', start: roadChapter },
  { label: 'Navire', start: 6.57 },
  { label: 'Traversée', start: 7.47 },
  { label: 'Arrivée', start: crossingMap.arrival },
] as const;
export const filmChapters = () => [
  ...journeyChapters,
  ...schoolChapters.map(({ label, from }) => ({ label, start: schoolStart + schoolScroll(from, schoolPace()) })),
];
export const chapterAt = (x: number, chapters: ReturnType<typeof filmChapters>) => chapters.reduce((current, chapter, i) => {
  const cue = i >= journeyChapters.length - 1 ? chapter.start : chapter.start - .05;
  return x >= cue ? i : current;
}, 0);

// Message d'accueil, au-dessus du film : il s'efface à `to`, au début de la traversée filmée.
// Jusqu'à `cue`, la barre des chapitres laisse la place à l'invitation à défiler.
export const hero = { to: -prelude + .34, cue: -prelude + .12 } as const;
export const cards = [
  { id: 'collecte', from: -.05, to: 1.05, place: 'top-left', tone: 'light', kicker: '01 / Europe · La collecte', title: 'Tout commence en Europe.', accent: 'en Europe.', text: 'En Europe, du matériel scientifique en état de marche est repéré, vérifié, puis mis en caisses pour une seconde vie.' },
  { id: 'conteneur', from: 2.95, to: 4.1, place: 'top-left', tone: 'light', kicker: '02 / Le chargement · Le départ', title: 'Préparer le chargement.', accent: 'le chargement.', text: 'Les caisses sont rangées dans le conteneur avant son transfert sur la remorque.' },
  { id: 'route', from: roadChapter, to: 5.95, place: 'top-left', tone: 'light', kicker: '03 / La route · Le transfert', title: 'Prendre la route du port.', accent: 'du port.', text: 'Une fois le conteneur posé sur la remorque, le camion prend la route du port d’embarquement.' },
  { id: 'navire', from: 6.52, to: 7.25, place: 'center', tone: 'light', kicker: '04 / La traversée · Le navire', title: 'Acheminer le matériel là où il servira.', accent: 'là où il servira.', text: '' },
  { id: 'ocean', from: 7.37, to: 8.67, place: 'bottom-left', tone: 'light', kicker: '05 / Europe → Afrique → RDC', title: 'Traverser pour transmettre.', accent: 'pour transmettre.', text: 'Le conteneur embarque pour un long voyage, jusqu’à la République démocratique du Congo.' },
  { id: 'arrivee', from: crossingMap.arrival, to: crossingMap.end, place: 'left', tone: 'light', kicker: '06 / Europe → RDC · L’arrivée', title: 'Une nouvelle étape commence.', accent: 'commence.', text: 'Préparé en Europe, le matériel arrive en RDC et rejoint les écoles.' },
] as const;

// Ouverture : la salle de laboratoire de la photo (image générée de 1672 × 941), avec son matériel sur la paillasse
// du premier plan, puis la même photo, paillasse vidée. La caméra 3D reprend sa perspective : champ vertical, ligne
// d'horizon (le point de fuite de la salle) et hauteur d'œil, en mètres ; le plan de la paillasse est à `bench`.
export const lab = { width: 1672, height: 941, fov: 50, horizon: 385, eye: 1.25, bench: .9 } as const;
export const labFocal = lab.height / 2 / Math.tan(lab.fov / 2 * Math.PI / 180);
export const labPitch = Math.atan((lab.height / 2 - lab.horizon) / labFocal);

// Repères de la collecte, en écrans : le matériel 3D prend la place de celui de la photo (`swap`), les caisses se posent
// dans l'allée, chaque objet s'envole dans sa caisse, les couvercles se ferment, puis la photo s'efface et la caméra
// recule vers le conteneur (`leave`).
export const collect = { swap: [.28, .42], crates: [.36, .82], close: [1.92, 2.3], fade: [2.35, 2.65], leave: [2.42, 3.05] } as const;

// Les vidéos prolongent le plan des instruments et celui des caisses.
// Pendant chaque plan ajouté, le mouvement 3D attend au point de raccord.
const instrumentsInsert = { at: .18, length: .52 };
const cratesInsert = { at: collect.close[1], length: .54 };
const inserts = [instrumentsInsert, cratesInsert];

export function filmMark(scene: number) {
  return inserts.reduce((mark, insert) => scene >= insert.at ? mark + insert.length : mark, scene);
}

export function sceneMark(film: number) {
  let elapsed = 0;
  for (const insert of inserts) elapsed += clamp(film - insert.at - elapsed, 0, insert.length);
  return film - elapsed;
}

export const laboratoryShots = [
  { name: 'laboratoire', from: -prelude, to: .16, dissolve: 0 },
  { name: 'instruments', from: .06, to: filmMark(.24), dissolve: .1 },
] as const;
const cratesEnd = filmMark(cratesInsert.at);
export const cratesShot = { name: 'caisses', from: cratesEnd - cratesInsert.length, to: cratesEnd + .1, dissolve: .12 } as const;
export const packingShot = { name: 'conditionnement', from: laboratoryShots[1].to - .09, to: cratesShot.from + cratesShot.dissolve, dissolve: .11 } as const;
// Couper au seuil, avant que le camion soit entièrement visible dans la vidéo.
export const exitShot = { name: 'sortie', from: cratesEnd, to: filmMark(2.95), dissolve: .1, yardCutSeconds: 5.17 } as const;
export const loadingCut = exitShot.to - .03;
// Ces plans prennent le relais si les modèles 3D sont encore en cours de chargement ou indisponibles.
export const roadShot = { name: 'route', from: filmMark(roadChapter - .08), to: filmMark(6.17), dissolve: .12 } as const;
export const dispatchShot = { name: 'quai', from: exitShot.to - .04, to: roadShot.from + roadShot.dissolve, dissolve: .1 } as const;
// Ralenti de la sortie : sur la plage de `exitShot`, le défilement avance `exitSlow` fois moins vite dans le film (la
// marche vers la porte paraissait trop rapide, remarque de l'utilisateur du 21 octobre 2026) ; la suite est repoussée
// d'autant. `at` donne le repère du film (en écrans) pour un progrès de 0 à 1, `progressAt` fait l'inverse.
// Sous 1000 px, le défilement au doigt traverse la marche par lancers : le ralenti y est plus fort (remarques de
// l'utilisateur, même jour : 1,55 trop rapide, 2,5 trop lent), et le dernier sous-titre reste plus longtemps (`caption`, voir `captionsEnd`) pour que la
// sortie ne reste pas trop longtemps sans texte. FilmSequence choisit le rythme selon la largeur de l'écran.
export const exitPaces = { wide: { slow: 1.55, caption: .22 }, narrow: { slow: 2, caption: .34 } } as const;
let exitPace: { slow: number; caption: number } = exitPaces.wide;
export const setExitPace = (pace: keyof typeof exitPaces) => { exitPace = exitPaces[pace]; };
export const schoolPace = () => exitPace === exitPaces.narrow ? schoolInstallation.narrowPace : 1;
const exitLength = exitShot.to - exitShot.from;
const exitExtra = () => exitLength * (exitPace.slow - 1);
// Longueur du film en écrans de défilement.
export const filmScreens = () => filmMark(schoolStart + schoolScroll(schoolScreens, schoolPace())) + prelude + exitExtra();
export function at(p: number) {
  const r = p * filmScreens() - prelude;
  if (r <= exitShot.from) return r;
  if (r < exitShot.from + exitLength * exitPace.slow) return exitShot.from + (r - exitShot.from) / exitPace.slow;
  return r - exitExtra();
}
export function progressAt(x: number) {
  const r = x <= exitShot.from ? x : x < exitShot.to ? exitShot.from + (x - exitShot.from) * exitPace.slow : x + exitExtra();
  return (r + prelude) / filmScreens();
}
// Préparer les premières images de la cour sous la vidéo, puis rendre la 3D jusqu'au navire.
export const sceneShown = (x: number) => x >= loadingCut - .14 && x < filmMark(6.9);

// Cadrage de la photo : « cover », puis des mouvements de caméra qui ne sont que des recadrages de l'image (zoom et
// point visé) ; la caméra 3D reprend exactement le même cadre, le matériel reste donc collé à la photo.
// Après la traversée filmée : lente avancée, gros plan sur la paillasse quand le matériel 3D prend le relais, recul pour
// suivre l'envol vers les caisses, puis avancée sur les caisses qui se ferment. Un écran en hauteur, déjà serré sur
// l'image, zoome moins et glisse de la paillasse vers les caisses pendant l'envol.
type Frame = { zoom: number; x: number; y: number };
const labMoves: { wide: [number, number, Frame][]; tall: [number, number, Frame][] } = {
  wide: [
    [0, .34, { zoom: 1.05, x: .17, y: .55 }],
    [.34, .72, { zoom: 1.15, x: .2, y: .68 }],
    [.78, 1.3, { zoom: 1, x: .3, y: .55 }],
    // Le cadre glisse vers les tables de droite, dont le matériel part après celui de la paillasse du premier plan.
    [1.3, 1.7, { zoom: 1, x: .62, y: .55 }],
    [1.85, 2.3, { zoom: 1.15, x: .6, y: .74 }],
  ],
  tall: [
    [0, .34, { zoom: 1.03, x: .17, y: .55 }],
    [.34, .72, { zoom: 1.08, x: .2, y: .66 }],
    [.78, 1.25, { zoom: 1, x: .56, y: .55 }],
    [1.3, 1.65, { zoom: 1, x: .78, y: .55 }],
    [1.85, 2.3, { zoom: 1.1, x: .6, y: .74 }],
  ],
};
export function labFrame(width: number, height: number, x: number) {
  const frame = { zoom: 1, x: .17, y: .5 };
  for (const [from, to, target] of labMoves[width > height ? 'wide' : 'tall']) {
    const t = seg(x, from, to);
    frame.zoom = mix(frame.zoom, target.zoom, t);
    frame.x = mix(frame.x, target.x, t);
    frame.y = mix(frame.y, target.y, t);
  }
  const scale = Math.max(width / lab.width, height / lab.height) * frame.zoom;
  const w = lab.width * scale, h = lab.height * scale;
  // Le point visé se place au centre de l'écran, sans jamais découvrir le bord de l'image.
  const place = (screen: number, size: number, focus: number) => size > screen + 1 ? (screen - size) * clamp((screen / 2 - focus * size) / (screen - size)) : (screen - size) / 2;
  return { w, h, left: place(width, w, frame.x), top: place(height, h, frame.y) };
}

export const steps = ['Identifier', 'Vérifier', 'Protéger', 'Conditionner'];
// Repères où les étapes et les sous-titres accompagnent les plans d'instruments et de caisses.
export const stepStarts = [.65, 1.1, 1.48, 1.86] as const;
export const captions = [
  { step: 1, title: 'Chaque appareil est vérifié.', text: 'Son fonctionnement est contrôlé et il est inventorié avant le départ.' },
  { step: 2, title: 'Protégé pour le voyage.', text: 'Chaque pièce trouve sa place dans une caisse préparée pour le transport.' },
  { step: 3, title: 'Prêt à partir.', text: 'Le matériel est mis en caisses pour le transport vers la RDC.' },
] as const;
// Plage d'un sous-titre : de son étape à la suivante. Le dernier (« Prêt à partir ») reste pendant le début de la marche
// vers la porte, pour que la sortie ne soit pas trop longue sans texte.
export const captionsEnd = () => collect.close[1] + exitPace.caption;
export const captionRange = (step: number) => [stepStarts[step], stepStarts[step + 1] ?? captionsEnd()] as const;
export const milestones = ['Collecte · Europe', 'Route · vers le port', 'Port · embarquement', 'Traversée · océan', 'Arrivée · RDC'];

// La voie de sortie traverse le portail de la cour dans l'axe de la route.
const pickupX = -67.9;
export const yard = { x: pickupX, truckX: pickupX + 9.4, gateX: pickupX + 22, westX: pickupX - 19, backZ: -12, frontZ: 34 } as const;

// Route : tout droit vers +X (la droite de l'écran), quart de tour, puis vers +Z (le bas de l'écran vu du ciel).
export const road = { width: 8, startX: -30, turnX: 40, radius: 14, exitLength: 90 } as const;
const straightLength = road.turnX - road.startX;
const arcLength = Math.PI / 2 * road.radius;
export const roadLength = straightLength + arcLength + road.exitLength;

export function roadPoint(s: number) {
  if (s <= straightLength) return { x: road.startX + s, z: 0 };
  if (s <= straightLength + arcLength) {
    const angle = -Math.PI / 2 + (s - straightLength) / road.radius;
    return { x: road.turnX + road.radius * Math.cos(angle), z: road.radius + road.radius * Math.sin(angle) };
  }
  return { x: road.turnX + road.radius, z: road.radius + s - straightLength - arcLength };
}

// Distance de la sellette sur l'axe continu de la cour, du portail et de la route.
const parkingDistance = yard.truckX - road.startX;
export const travel = (x: number) => mix(parkingDistance, 25, seg(x, departAt, 5.45))
  + 48 * seg(x, roadChapter, 5.76) + 47 * seg(x, 5.48, 6.17) + 12 * seg(x, 6.17, 6.77);

// Cadrages de la logistique, élargis sur les écrans étroits : chargement, vue de profil puis vue du ciel.
export const fov = 20;
const spread = 2 * Math.tan(fov / 2 * Math.PI / 180);
export function framing(aspect: number) {
  return {
    loading: 13 * Math.max(1, 1.75 / aspect) * 1.05,
    side: 30 * Math.max(1, 1.75 / aspect),
    top: 78 * Math.max(1, 1.25 / aspect),
  };
}

// Largeur de la route vue du ciel, en fraction de l'écran : la vidéo du navire s'ouvre dans ce couloir.
export function stripWidth(aspect: number) {
  return road.width / (framing(aspect).top * spread * aspect);
}

// Dans le plan du pont, le navire est centré à 48,5 % de la largeur : la route vue du ciel s'aligne sur ce couloir.
export const deckLane = .485;
export function laneOffset(aspect: number) {
  return (.5 - deckLane) * framing(aspect).top * spread * aspect;
}

// Fond de scène : sombre sous la photo du laboratoire, puis le jour de la logistique quand la photo s'efface.
const dark = [7, 20, 48], light = [233, 232, 228];
export const backdrop = (x: number) => dark.map((value, i) => Math.round(mix(value, light[i], seg(x, collect.fade[0] - .05, collect.fade[1])))).join(', ');
