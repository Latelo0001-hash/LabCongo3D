import { Suspense, useEffect, useMemo, useRef } from 'react';
import { addAfterEffect, Canvas, useFrame, useThree } from '@react-three/fiber';
import { useGLTF } from '@react-three/drei';
import { Box3, BufferGeometry, CanvasTexture, DoubleSide, LineBasicMaterial, LineLoop, Mesh, MeshBasicMaterial, PlaneGeometry, Vector3 } from 'three';
import type { DirectionalLight, Object3D, ShadowMaterial } from 'three';
import { photoCamera, prepareBenchMaterials } from '../../src/features/film/photoScene';
import type { PhotoCalibration } from '../../src/features/film/photoScene';
import { sceneLoads, useSceneAssets } from '../../src/features/film/sceneAssets';
import { useRoomEnvironment } from '../../src/features/film/useRoomEnvironment';
import room from './salle-jaune.jpg';

// Installation du matériel dans le laboratoire de l'école (photo de la salle jaune générée par l'utilisateur, la même
// salle que la vidéo de la leçon, ramenée à 1920 × 1080) : trois caisses posées dans l'allée s'ouvrent, le matériel
// s'élève et se pose sur les tables. La collecte du film d'ouverture, à l'envers. Rendu image par image (render.mjs),
// puis intégré au film de l'école comme vidéo pilotée par le défilement.

const clamp = (value: number, min = 0, max = 1) => Math.max(min, Math.min(max, value));

// Calage (28 décembre 2026) : point de fuite au milieu de l'image (x 960, horizon 471), relevé sur les bords des
// paillasses murales ; œil à 1,75 m d'après le plateau des tables (0,9 m) et le pied du mur du fond (y 655). Champ 48°
// (vertical), comme la photo précédente, vérifié à l'œil.
const photo: PhotoCalibration = { width: 1920, height: 1080, fov: 48, horizon: 471, eye: 1.75, bench: .9, origin: new Vector3() };
const vanishing = { u: 960, v: 471 };
const camera = photoCamera(photo);
// Axe de la salle : la direction du point de fuite, à l'horizontale (ici droit devant).
const axis = new Vector3((vanishing.u - photo.width / 2) / camera.focal, 0, -1 / Math.cos(camera.pitch)).normalize();
const yaw = Math.atan2(-axis.x, -axis.z);

// Caisses : la photo n'en montre pas ; trois caisses 3D sont posées dans l'allée, entre les rangées de tables (distance
// de leur face avant en mètres, décalage latéral, largeur, hauteur, longueur). L'allée fait environ 1,7 m de large.
const aisleCrates = [
  { depth: 4.3, x: -.05, width: .95, height: .66, length: .72 },
  { depth: 6.1, x: .12, width: .85, height: .6, length: .66 },
  { depth: 7.8, x: -.08, width: .8, height: .56, length: .62 },
] as const;

// Destinations du matériel : bas de la silhouette sur le plateau (pixels), hauteur réelle (m), caisse de départ, place
// dans la caisse (repère de la caisse), orientation propre. Tables de la photo (plateau, en pixels) : à gauche y 735–805
// (x 0–560), 638–662 (x 220–700), 592–606 (x 430–790), 565–574 (x 560–830) ; à droite y 735–805 (x 1340–1880), 638–662
// (x 1200–1700), 590–606 (x 1130–1490), 563–574 (x 1090–1370). Rien sous x 130 ni au-delà de x 1790 : un écran 16:10 rogne
// ces bords. La salle s'équipe de gauche à droite : chaque objet se pose quand le cadre du téléphone (un quart de la
// largeur), qui glisse à vitesse constante, arrive sur lui (`pan` de l'installation dans SchoolFilm).
type Spot = { name: string; model: string; u: number; v: number; size: number; crate: number; slot: readonly [number, number]; yaw: number };
const places: Spot[] = [
  // Gauche, premier rang.
  { name: 'L-scope', model: 'Microscope', u: 190, v: 795, size: .35, crate: 0, slot: [-.45, 0], yaw: 0 },
  { name: 'L-flask', model: 'LeftFlask', u: 300, v: 792, size: .27, crate: 0, slot: [.4, -.3], yaw: 0 },
  { name: 'L-goggles', model: 'Goggles', u: 380, v: 798, size: .09, crate: 0, slot: [.3, .3], yaw: .3 },
  { name: 'L-rack', model: 'BlueRack', u: 430, v: 765, size: .18, crate: 0, slot: [.4, .3], yaw: 0 },
  { name: 'L-amber', model: 'AmberFlask', u: 505, v: 790, size: .17, crate: 0, slot: [-.1, -.3], yaw: 0 },
  // Gauche, rangs du fond.
  { name: 'L2-scope', model: 'Microscope', u: 330, v: 659, size: .35, crate: 1, slot: [.3, -.3], yaw: 0 },
  { name: 'L2-red', model: 'RedFlask', u: 450, v: 658, size: .18, crate: 1, slot: [-.3, 0], yaw: 0 },
  { name: 'L2-yellow', model: 'YellowBeaker', u: 555, v: 658, size: .13, crate: 1, slot: [.3, 0], yaw: 0 },
  { name: 'L3-scope', model: 'Microscope', u: 525, v: 604, size: .35, crate: 2, slot: [0, .3], yaw: 0 },
  { name: 'L2-rack', model: 'AmberRack', u: 640, v: 652, size: .18, crate: 1, slot: [-.3, .25], yaw: 0 },
  { name: 'L3-clear', model: 'ClearFlask', u: 620, v: 603, size: .22, crate: 2, slot: [.3, -.25], yaw: 0 },
  { name: 'L4-scope', model: 'Microscope', u: 650, v: 573, size: .35, crate: 2, slot: [.3, .3], yaw: 0 },
  { name: 'L3-beaker', model: 'BlueBeaker', u: 710, v: 603, size: .15, crate: 2, slot: [-.3, -.2], yaw: 0 },
  { name: 'L4-rack', model: 'TubeRack', u: 760, v: 572, size: .18, crate: 2, slot: [-.3, 0], yaw: 0 },
  // Droite, rangs du fond.
  { name: 'R4-scope', model: 'Microscope', u: 1180, v: 573, size: .35, crate: 2, slot: [0, -.3], yaw: Math.PI },
  { name: 'R3-scope', model: 'Microscope', u: 1240, v: 604, size: .35, crate: 2, slot: [.3, -.2], yaw: Math.PI },
  { name: 'R4-beaker', model: 'BlueBeaker', u: 1290, v: 572, size: .15, crate: 2, slot: [-.3, .3], yaw: 0 },
  { name: 'R2-scope', model: 'Microscope', u: 1330, v: 659, size: .35, crate: 1, slot: [0, .3], yaw: Math.PI },
  { name: 'R3-rack', model: 'TubeRack', u: 1360, v: 603, size: .18, crate: 1, slot: [-.3, .3], yaw: 0 },
  { name: 'R3-flask', model: 'RedFlask', u: 1440, v: 603, size: .18, crate: 2, slot: [.3, 0], yaw: 0 },
  { name: 'R2-blue', model: 'BlueFlask', u: 1470, v: 657, size: .2, crate: 1, slot: [.3, -.3], yaw: 0 },
  { name: 'R2-rack', model: 'SmallRack', u: 1600, v: 655, size: .13, crate: 1, slot: [0, -.3], yaw: 0 },
  // Droite, premier rang.
  { name: 'R-scope', model: 'Microscope', u: 1450, v: 795, size: .35, crate: 0, slot: [0, .35], yaw: Math.PI },
  { name: 'R-bottle', model: 'WashBottle', u: 1590, v: 790, size: .22, crate: 0, slot: [-.4, .35], yaw: 0 },
  { name: 'R-tubes', model: 'TubeRack', u: 1720, v: 788, size: .18, crate: 0, slot: [0, -.4], yaw: 0 },
];
// Hauteur à l'écran d'après la hauteur réelle, et moment où l'objet se pose : quand le cadre du téléphone, qui va de
// x 335 (avancement .42) à x 1570 (.92) à vitesse constante, est centré sur lui.
const panKeys = { from: [.42, 335], to: [.92, 1570] } as const;
// Le matériel à sa taille réelle paraît menu sur ces grandes tables : agrandi d'un tiers pour rester lisible.
const enlarge = 1.3;
const spots = places.map((spot) => ({
  ...spot,
  h: spot.size * enlarge * (spot.v - photo.horizon) / (photo.eye - photo.bench),
  land: panKeys.from[0] + clamp((spot.u - panKeys.from[1]) / (panKeys.to[1] - panKeys.from[1])) * (panKeys.to[0] - panKeys.from[0]),
}));

// Avancement de l'animation, de 0 à 1 : réglé par render.mjs (window.installation.set), qui attend que l'image soit
// réellement calculée (rendu logiciel : une image avec beaucoup de verre prend plusieurs centaines de millisecondes).
const progress = { value: 0 };
let rendered = 0;
addAfterEffect(() => { rendered += 1; });
const nextFrame = () => new Promise((resolve) => requestAnimationFrame(resolve));
declare global { interface Window { installation?: { ready: boolean; set: (t: number) => Promise<void>; state?: () => unknown } } }

// Contrôle (`?empreintes` dans l'adresse) : l'empreinte au sol de chaque objet, en rouge, pour vérifier qu'il tient sur
// son plateau sans déborder.
const outlines = new URLSearchParams(location.search).has('empreintes');

const ease = (t: number) => t * t * (3 - 2 * t);
const seg = (t: number, a: number, b: number) => ease(clamp((t - a) / (b - a)));
const mix = (a: number, b: number, t: number) => a + (b - a) * t;

// Ombre de contact d'un objet posé : un disque flou, plus sombre au centre.
function contactTexture() {
  const canvas = document.createElement('canvas');
  canvas.width = canvas.height = 128;
  const context = canvas.getContext('2d') as CanvasRenderingContext2D;
  const gradient = context.createRadialGradient(64, 64, 4, 64, 64, 62);
  gradient.addColorStop(0, 'rgba(0,0,0,1)');
  gradient.addColorStop(.55, 'rgba(0,0,0,.45)');
  gradient.addColorStop(1, 'rgba(0,0,0,0)');
  context.fillStyle = gradient;
  context.fillRect(0, 0, 128, 128);
  return new CanvasTexture(canvas);
}

function Rig() {
  const { camera: lens } = useThree();
  useEffect(() => {
    lens.position.set(0, photo.eye, 0);
    lens.rotation.set(-camera.pitch, 0, 0);
    lens.updateMatrixWorld();
  }, [lens]);
  return null;
}

// Verre posé sur la photo : le fond du rendu de transmission reste transparent (voir ClearTransmission du film).
function ClearTransmission() {
  const getState = useThree((state) => state.get);
  useEffect(() => {
    const { gl } = getState();
    const setClearColor = gl.setClearColor;
    gl.setClearColor = (color, alpha) => color === 0xffffff && alpha === .5 ? setClearColor.call(gl, 0x000000, 0) : setClearColor.call(gl, color, alpha);
    return () => { gl.setClearColor = setClearColor; };
  }, [getState]);
  return null;
}

function Lights() {
  useRoomEnvironment();
  const key = useRef<DirectionalLight>(null);
  useEffect(() => {
    // Jour par les fenêtres de gauche, haut : les ombres partent vers la droite, comme celles des pieds des tables.
    key.current?.position.set(-6, 9, -3);
    key.current?.target.position.set(0, 0, -5);
    key.current?.target.updateMatrixWorld();
  }, []);
  return <>
    <ambientLight intensity={.3} />
    <hemisphereLight args={['#f4efe6', '#8a7d6c', .7]} />
    <directionalLight ref={key} intensity={2.2} color="#fff3e2" castShadow shadow-mapSize={[2048, 2048]}
      shadow-camera-left={-6} shadow-camera-right={6} shadow-camera-top={6} shadow-camera-bottom={-6} shadow-camera-near={.5} shadow-camera-far={40}
      shadow-bias={-.0003} shadow-normalBias={.02} />
  </>;
}

function Scene() {
  const assets = useSceneAssets();
  const benchFile = useGLTF(sceneLoads.bench[0], false, true);
  const { invalidate, gl, scene, camera: lens } = useThree();

  // Caisses : notre modèle, couvercle fermé, mis aux dimensions voulues et posé au sol dans l'allée.
  const crates = useMemo(() => aisleCrates.map((box) => {
    const root = assets.crate.clone(true);
    const lid = root.getObjectByName('CrateLid');
    lid?.position.set(0, .79, 0);
    lid?.rotation.set(0, 0, 0);
    root.updateMatrixWorld(true);
    const size = new Box3().setFromObject(root).getSize(new Vector3());
    const base = -new Box3().setFromObject(root).min.y;
    const scale = new Vector3(box.width / size.x, box.height / size.y, box.length / size.z);
    const at = new Vector3(box.x, 0, 0).addScaledVector(axis, box.depth + box.length / 2).setY(base * scale.y);
    root.scale.copy(scale);
    root.position.copy(at);
    root.rotation.set(0, yaw, 0);
    return { root, lid, scale, at };
  }), [assets.crate]);

  const items = useMemo(() => {
    const root = prepareBenchMaterials(benchFile.scene.clone(true));
    const texture = contactTexture();
    return spots.map((spot) => {
      const object = (root.getObjectByName(spot.model) as Object3D).clone(true);
      object.position.set(0, 0, 0);
      if (outlines) {
        object.rotation.set(0, 0, 0);
        object.updateMatrixWorld(true);
        const { min, max } = new Box3().setFromObject(object);
        const outline = new LineLoop(new BufferGeometry().setFromPoints([[min.x, min.z], [max.x, min.z], [max.x, max.z], [min.x, max.z]].map(([x, z]) => new Vector3(x, min.y, z))),
          new LineBasicMaterial({ color: 0xff0000, depthTest: false }));
        outline.renderOrder = 9;
        object.add(outline);
      }
      object.rotation.set(0, yaw + spot.yaw, 0);
      object.scale.setScalar(1);
      object.updateMatrixWorld(true);
      const footprint = new Box3().setFromObject(object).getSize(new Vector3());
      const { start, scale } = camera.fitOnPhoto(object, spot.u, spot.v, spot.h);
      // Les objets posés ne portent pas d'ombre au sol (les paillasses ne sont pas modélisées) : ombre de contact sur le plateau.
      const casters: Mesh[] = [];
      object.traverse((part) => { if (part instanceof Mesh && part.castShadow) casters.push(part); });
      const contact = new Mesh(new PlaneGeometry(1, 1), new MeshBasicMaterial({ map: texture, transparent: true, depthWrite: false, opacity: 0 }));
      const middle = new Box3().setFromObject(object).getCenter(new Vector3());
      contact.position.set(start.x + middle.x * scale, photo.bench + .003, start.z + middle.z * scale);
      contact.rotation.set(-Math.PI / 2, 0, -(yaw + spot.yaw));
      contact.scale.set(footprint.x * scale * 1.35, footprint.z * scale * 1.35, 1);
      contact.renderOrder = 1;
      return { ...spot, object, end: start, scale, casters, contact };
    });
  }, [benchFile.scene]);

  // Ombres portées : plateaux des tables et sol de l'allée.
  const tops = useMemo(() => new BufferGeometry().setFromPoints(
    [[[0, 735], [560, 735], [560, 810], [0, 810]], [[1340, 735], [1920, 735], [1920, 810], [1340, 810]],
      [[220, 638], [700, 638], [700, 664], [220, 664]], [[1200, 638], [1700, 638], [1700, 664], [1200, 664]],
      [[430, 592], [790, 592], [790, 607], [430, 607]], [[1130, 590], [1490, 590], [1490, 607], [1130, 607]],
      [[560, 565], [830, 565], [830, 575], [560, 575]], [[1090, 563], [1370, 563], [1370, 575], [1090, 575]]]
      .flatMap((quad) => [quad[0], quad[1], quad[2], quad[0], quad[2], quad[3]])
      .map(([u, v]) => camera.onPhoto(u, v, photo.bench + .002).point),
  ), []);
  // Le sol ne reçoit d'ombres que dans l'allée : les tables ne sont pas modélisées, l'ombre des objets posés dessus
  // traverserait sinon leur plateau jusqu'au sol.
  const aisle = useMemo(() => new BufferGeometry().setFromPoints(
    [[640, 1080], [1300, 1080], [1010, 655], [910, 655]].flatMap((_, i, quad) => i < 2 ? [quad[0], quad[i + 1], quad[i + 2]] : [])
      .map(([u, v]) => camera.onPhoto(u, v, .002).point),
  ), []);
  const floor = useRef<ShadowMaterial>(null);
  const probe = useMemo(() => ({ from: new Vector3(), above: new Vector3(), over: new Vector3() }), []);

  useEffect(() => {
    window.installation = {
      ready: false,
      set: async (t: number) => {
        progress.value = t;
        const before = rendered;
        invalidate();
        while (rendered === before) await nextFrame();
        gl.getContext().finish();
        await nextFrame();
        await nextFrame();
      },
    };
    // Diagnostic : place, échelle et visibilité de chaque objet.
    window.installation.state = () => ({
      items: items.map((item) => ({ name: item.name, visible: item.object.visible, scale: item.scale, at: item.object.position.toArray().map((v) => +v.toFixed(2)) })),
      lids: crates.map((crate) => crate.lid?.position.toArray().map((v) => +v.toFixed(2))),
    });
    gl.compileAsync(scene, lens).finally(() => {
      if (window.installation) window.installation.ready = true;
      invalidate();
    });
  }, [gl, scene, lens, invalidate, items, crates]);

  useFrame(() => {
    const t = progress.value;
    // Couvercles : soulevés l'un après l'autre, puis posés contre leur caisse.
    crates.forEach((crate, k) => {
      const open = seg(t, .04 + k * .05, .2 + k * .05);
      const side = k % 2 ? -1 : 1;
      crate.lid?.position.set(mix(0, side * 1.36, open), mix(.79, -.2, open) + Math.sin(open * Math.PI) * .6, mix(0, .12, open));
      crate.lid?.rotation.set(0, 0, mix(0, side * -1.15, open));
      crate.root.updateMatrixWorld();
    });
    // Matériel : il sort de sa caisse, passe au-dessus des paillasses et s'y pose, un objet après l'autre.
    items.forEach((item) => {
      const flight = clamp((t - item.land + .26) / .26);
      const crate = crates[item.crate];
      item.object.visible = flight > 0;
      item.contact.visible = flight > .7;
      if (!item.object.visible) return;
      const from = crate.root.localToWorld(probe.from.set(item.slot[0], -.4, item.slot[1]));
      const above = crate.root.localToWorld(probe.above.set(item.slot[0], 1.4, item.slot[1]));
      const over = probe.over.copy(item.end).setY(item.end.y + .35);
      const rise = seg(flight, 0, .3), carry = seg(flight, .25, .8), land = seg(flight, .78, 1);
      const position = item.object.position.copy(from).lerp(above, rise);
      if (carry > 0) {
        position.lerp(over, carry);
        position.y += Math.sin(carry * Math.PI) * .25;
      }
      if (land > 0) position.copy(over).lerp(item.end, land);
      item.object.rotation.set(Math.sin(carry * Math.PI) * .2, yaw + item.yaw - (1 - carry) * 1.2, 0);
      item.object.scale.setScalar(item.scale);
      // Ombre au sol pendant la traversée de l'allée ; au-dessus de sa paillasse, ombre de contact sur le plateau.
      const overBench = carry > .7;
      item.casters.forEach((part) => { part.castShadow = !overBench; });
      (item.contact.material as MeshBasicMaterial).opacity = .5 * land;
    });
    if (floor.current) floor.current.opacity = .32;
  });

  return <>
    {crates.map((crate, k) => <primitive key={k} object={crate.root} dispose={null} />)}
    {items.map((item) => <primitive key={item.name} object={item.object} dispose={null} />)}
    {items.map((item) => <primitive key={`${item.name}-contact`} object={item.contact} />)}
    <mesh geometry={tops} receiveShadow renderOrder={1}>
      <shadowMaterial transparent opacity={.28} depthWrite={false} side={DoubleSide} />
    </mesh>
    <mesh geometry={aisle} receiveShadow>
      <shadowMaterial ref={floor} transparent opacity={.32} depthWrite={false} side={DoubleSide} />
    </mesh>
  </>;
}

export default function Installation() {
  return <div id="stage">
    <img src={room} alt="" />
    <Canvas dpr={1} frameloop="demand" shadows="soft" gl={{ alpha: true, antialias: true, preserveDrawingBuffer: true }}
      camera={{ fov: photo.fov, near: .05, far: 100, position: [0, photo.eye, 0] }}>
      <Rig />
      <ClearTransmission />
      <Lights />
      <Suspense fallback={null}><Scene /></Suspense>
    </Canvas>
  </div>;
}
