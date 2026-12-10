import { useEffect, useMemo } from 'react';
import { useLoader } from '@react-three/fiber';
import { useGLTF } from '@react-three/drei';
import { Box3, CanvasTexture, PlaneGeometry, Vector3, DataTexture, Mesh, MeshStandardMaterial, RepeatWrapping, RGBAFormat, SRGBColorSpace, TextureLoader, Vector2 } from 'three';
import type { Material, Object3D, Texture } from 'three';

// Modèles et textures de la scène 3D du film.
export const sceneFiles = {
  truck: '/models/immersive/scania-truck.glb',
  chassis: '/models/immersive/container-chassis-v2.glb',
  container: '/models/immersive/container-v2.glb',
  bench: '/models/immersive/bench-equipment-v1.glb',
  crate: '/models/immersive/crate-v2.glb',
} as const;
const woodTextures = [
  '/textures/immersive/wood-color.webp',
  '/textures/immersive/wood-normal.webp',
  '/textures/immersive/wood-roughness.webp',
];
// Groupes de modèles chargés ensemble : le cache des chargements est rangé par groupe exact.
export const sceneLoads = {
  bench: [sceneFiles.bench],
  convoy: [sceneFiles.truck, sceneFiles.chassis, sceneFiles.container],
  crates: [sceneFiles.crate, sceneFiles.container],
};
// Après un échec (mémoire ou réseau, sur téléphone surtout), vide le cache des chargements, groupe par groupe : un nouvel
// essai de la scène les refait au lieu de retrouver l'erreur.
export function clearSceneCache() {
  Object.values(sceneLoads).forEach((group) => useGLTF.clear(group));
  useLoader.clear(TextureLoader, woodTextures);
}

// Fine relief for paint, rubber and foam. Deterministic, created once per mounting.
function microSurface() {
  const size = 128;
  const bytes = new Uint8Array(size * size * 4);
  let seed = 173;
  for (let i = 0; i < size * size; i++) {
    seed = (1664525 * seed + 1013904223) >>> 0;
    const value = 100 + Math.round(seed / 0xffffffff * 100);
    bytes.set([value, value, value, 255], i * 4);
  }
  const texture = new DataTexture(bytes, size, size, RGBAFormat);
  texture.wrapS = texture.wrapT = RepeatWrapping;
  texture.repeat.set(4, 4);
  texture.needsUpdate = true;
  return texture;
}

export function useSceneAssets() {
  const [crateFile, containerFile] = useGLTF(sceneLoads.crates, false, true);
  const woodFiles = useLoader(TextureLoader, woodTextures);
  const assets = useMemo(() => {
    const wood = woodFiles.map((source, i) => {
      const texture = source.clone();
      texture.wrapS = texture.wrapT = RepeatWrapping;
      texture.anisotropy = 4;
      if (i === 0) texture.colorSpace = SRGBColorSpace;
      texture.needsUpdate = true;
      return texture;
    });
    const micro = microSurface();
    const materials = new Map<Material, MeshStandardMaterial>();
    function prepare(source: Object3D) {
      const scene = source.clone(true);
      scene.traverse((object) => {
        if (!(object instanceof Mesh)) return;
        const original = object.material as MeshStandardMaterial;
        let material = materials.get(original);
        if (!material) {
          material = original.clone();
          material.envMapIntensity = .48;
          if (material.name === 'Plywood face' || material.name === 'Pine framing') {
            material.map = wood[0];
            material.normalMap = wood[1];
            material.normalScale = new Vector2(.08, .08);
            material.roughnessMap = wood[2];
            material.roughness = .95;
            material.color.set(material.name === 'Plywood face' ? '#ebe0ce' : '#d6c4a5');
          } else if (['Packing foam', 'Rubber', 'Container enamel'].includes(material.name)) {
            material.bumpMap = micro;
            material.bumpScale = material.name === 'Packing foam' ? .014 : material.name === 'Rubber' ? .002 : .00045;
          }
          if (material.transparent) material.depthWrite = false;
          materials.set(original, material);
        }
        object.material = material;
        object.castShadow = !material.transparent;
        object.receiveShadow = !material.transparent;
      });
      return scene;
    }
    const crate = prepare(crateFile.scene);
    const canvas = document.createElement('canvas');
    canvas.width = 1024;
    canvas.height = 640;
    const context = canvas.getContext('2d')!;
    context.fillStyle = '#f5efdf';
    context.fillRect(0, 0, 1024, 640);
    context.strokeStyle = '#031b4e';
    context.lineWidth = 12;
    context.strokeRect(20, 20, 984, 600);
    context.textAlign = 'center';
    context.fillStyle = '#b71920';
    context.font = 'bold 116px Arial';
    context.fillText('FRAGILE', 512, 156);
    context.fillStyle = '#031b4e';
    context.font = 'bold 84px Arial';
    context.fillText('DESTINATION RDC', 512, 296);
    context.font = 'bold 68px Arial';
    context.fillText('VERRERIE SCIENTIFIQUE', 512, 418);
    context.font = 'bold 50px Arial';
    context.fillText('↑ HAUT ↑  ·  MANIPULER AVEC SOIN', 512, 546);
    const labelTexture = new CanvasTexture(canvas);
    labelTexture.colorSpace = SRGBColorSpace;
    labelTexture.anisotropy = 8;
    const labelMaterial = new MeshStandardMaterial({ map: labelTexture, roughness: 1, polygonOffset: true, polygonOffsetFactor: -2, polygonOffsetUnits: -2 });
    materials.set(labelMaterial, labelMaterial);
    const bounds = new Box3().setFromObject(crate);
    const size = bounds.getSize(new Vector3());
    const center = bounds.getCenter(new Vector3());
    const geometry = new PlaneGeometry(size.x * .57, size.x * .57 * .625);
    // Deux faces opposées : l’étiquette accompagne la caisse pendant son transport.
    for (const direction of [1, -1]) {
      const label = new Mesh(geometry, labelMaterial);
      label.name = 'LabCongoShippingLabel';
      label.position.set(center.x, center.y - size.y * .08, direction > 0 ? bounds.max.z + .008 : bounds.min.z - .008);
      label.rotation.y = direction > 0 ? 0 : Math.PI;
      crate.add(label);
    }
    const container = prepare(containerFile.scene);
    const routeCanvas = document.createElement('canvas');
    routeCanvas.width = 1536;
    routeCanvas.height = 640;
    const ink = routeCanvas.getContext('2d')!;
    ink.fillStyle = '#f5f2e9';
    ink.fillRect(0, 0, 1536, 640);
    function star(x: number, y: number, radius: number) {
      ink.beginPath();
      for (let i = 0; i < 10; i++) {
        const angle = -Math.PI / 2 + i * Math.PI / 5;
        const r = i % 2 ? radius * .382 : radius;
        const px = x + Math.cos(angle) * r, py = y + Math.sin(angle) * r;
        if (i === 0) ink.moveTo(px, py); else ink.lineTo(px, py);
      }
      ink.closePath();
      ink.fill();
    }
    // UE : douze étoiles dorées, dressées en cercle sur fond bleu.
    ink.fillStyle = '#003399';
    ink.fillRect(80, 65, 510, 340);
    ink.fillStyle = '#ffcc00';
    for (let i = 0; i < 12; i++) {
      const angle = -Math.PI / 2 + i * Math.PI / 6;
      star(335 + Math.cos(angle) * 105, 235 + Math.sin(angle) * 105, 20);
    }
    // RDC : étoile jaune et bande rouge ascendante bordée de jaune.
    ink.save();
    ink.beginPath(); ink.rect(946, 65, 510, 340); ink.clip();
    ink.fillStyle = '#007fff'; ink.fillRect(946, 65, 510, 340);
    ink.beginPath(); ink.moveTo(946, 405); ink.lineTo(1456, 65);
    ink.strokeStyle = '#f7d618'; ink.lineWidth = 102; ink.stroke();
    ink.strokeStyle = '#ce1021'; ink.lineWidth = 72; ink.stroke();
    ink.fillStyle = '#f7d618'; star(1030, 145, 52);
    ink.restore();
    ink.strokeStyle = '#0054a6'; ink.lineWidth = 18;
    ink.beginPath(); ink.moveTo(668, 235); ink.lineTo(868, 235); ink.lineTo(822, 191); ink.moveTo(868, 235); ink.lineTo(822, 279); ink.stroke();
    ink.fillStyle = '#031b4e'; ink.textAlign = 'center';
    ink.font = 'bold 70px Arial'; ink.fillText('EUROPE → RDC', 768, 520);
    ink.font = 'bold 34px Arial'; ink.fillText('LABCONGO · MATÉRIEL SCIENTIFIQUE', 768, 588);
    const routeTexture = new CanvasTexture(routeCanvas);
    routeTexture.colorSpace = SRGBColorSpace; routeTexture.anisotropy = 8;
    const routeMaterial = new MeshStandardMaterial({ map: routeTexture, roughness: .85, polygonOffset: true, polygonOffsetFactor: -2, polygonOffsetUnits: -2 });
    materials.set(routeMaterial, routeMaterial);
    const containerBounds = new Box3().setFromObject(container);
    const containerSize = containerBounds.getSize(new Vector3());
    const containerCenter = containerBounds.getCenter(new Vector3());
    const longX = containerSize.x > containerSize.z;
    const panelWidth = Math.min((longX ? containerSize.x : containerSize.z) * .52, containerSize.y * 1.9);
    const routeGeometry = new PlaneGeometry(panelWidth, panelWidth * 640 / 1536);
    for (const direction of [1, -1]) {
      const panel = new Mesh(routeGeometry, routeMaterial);
      panel.name = 'LabCongoEuropeRdcRoute';
      panel.position.copy(containerCenter);
      if (longX) {
        panel.position.z = direction > 0 ? containerBounds.max.z + .025 : containerBounds.min.z - .025;
        panel.rotation.y = direction > 0 ? 0 : Math.PI;
      } else {
        panel.position.x = direction > 0 ? containerBounds.max.x + .025 : containerBounds.min.x - .025;
        panel.rotation.y = direction * Math.PI / 2;
      }
      container.add(panel);
    }
    return { crate, container, materials, geometries: [geometry, routeGeometry], textures: [...wood, micro, labelTexture, routeTexture] as Texture[] };
  }, [crateFile.scene, containerFile.scene, woodFiles]);
  useEffect(() => () => {
    assets.materials.forEach((material) => material.dispose());
    assets.textures.forEach((texture) => texture.dispose());
    assets.geometries.forEach((geometry) => geometry.dispose());
  }, [assets]);
  return assets;
}
