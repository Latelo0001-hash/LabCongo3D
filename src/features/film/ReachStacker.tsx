import { useEffect, useMemo } from 'react';
import { useFrame } from '@react-three/fiber';
import { BoxGeometry, CylinderGeometry, ExtrudeGeometry, Group, InstancedMesh, LatheGeometry, Mesh, MeshStandardMaterial, Object3D, Shape, Vector2, Vector3 } from 'three';
import type { BufferGeometry } from 'three';
import { RoundedBoxGeometry } from 'three/addons/geometries/RoundedBoxGeometry.js';
import { at, sceneMark } from './filmTimeline';
import { useFilm } from './useFilm';

export type ReachStackerPose = {
  x: number;
  z: number;
  reach: number;
  roof: number;
  yaw: number;
  travel: number;
};

function createStacker() {
  const root = new Group();
  root.name = 'ReachStacker';
  root.visible = false;

  const paint = new MeshStandardMaterial({ color: '#cf9329', roughness: .55, metalness: .24 });
  const steel = new MeshStandardMaterial({ color: '#262f36', roughness: .64, metalness: .32 });
  const chrome = new MeshStandardMaterial({ color: '#aab0b3', roughness: .42, metalness: .78 });
  const glass = new MeshStandardMaterial({ color: '#375667', roughness: .19, metalness: .4 });
  const rubber = new MeshStandardMaterial({ color: '#181c20', roughness: .94 });
  const amber = new MeshStandardMaterial({ color: '#f1b036', roughness: .35, emissive: '#592900' });
  const lamp = new MeshStandardMaterial({ color: '#e4e5d7', roughness: .34, emissive: '#333029' });
  const red = new MeshStandardMaterial({ color: '#912526', roughness: .4 });

  const boxGeometry = new BoxGeometry(1, 1, 1);
  const panelGeometry = new RoundedBoxGeometry(1, 1, 1, 2, .065);
  const cylinderGeometry = new CylinderGeometry(1, 1, 1, 24);
  const tyreGeometry = new LatheGeometry([
    new Vector2(.6, -.5), new Vector2(.86, -.5), new Vector2(.96, -.42),
    new Vector2(1, -.32), new Vector2(1, .32), new Vector2(.96, .42),
    new Vector2(.86, .5), new Vector2(.6, .5),
  ], 32);
  const fender = new Shape();
  fender.absarc(0, 0, 1.15, .24, Math.PI - .24, false);
  fender.absarc(0, 0, 1.07, Math.PI - .24, .24, true);
  fender.closePath();
  const fenderGeometry = new ExtrudeGeometry(fender, { depth: 1, curveSegments: 14, bevelEnabled: false });
  fenderGeometry.translate(0, 0, -.5);

  function part(parent: Group, geometry: BufferGeometry, material: MeshStandardMaterial, position: [number, number, number], scale: [number, number, number]) {
    const mesh = new Mesh(geometry, material);
    mesh.position.set(...position);
    mesh.scale.set(...scale);
    mesh.castShadow = true;
    mesh.receiveShadow = true;
    parent.add(mesh);
    return mesh;
  }

  const box = (parent: Group, material: MeshStandardMaterial, size: [number, number, number], position: [number, number, number], rounded = true) =>
    part(parent, rounded ? panelGeometry : boxGeometry, material, position, size);
  const ring = (parent: Group, material: MeshStandardMaterial, radius: number, width: number, position: [number, number, number]) => {
    const mesh = part(parent, cylinderGeometry, material, position, [radius, width, radius]);
    mesh.rotation.x = Math.PI / 2;
    return mesh;
  };

  box(root, steel, [6.1, .62, 2.8], [-.29, .8, 0]);
  box(root, paint, [5.95, .54, 2.68], [-.25, 1.22, 0]);
  box(root, paint, [2.34, 1.22, 3.04], [-2.42, 1.6, 0]);
  box(root, steel, [1.55, .12, 2.62], [-2.56, 2.18, 0]);
  box(root, steel, [.16, .31, 2.96], [-3.56, 1.04, 0]);
  box(root, paint, [1.07, .91, 1.29], [-1.82, 2.17, 0]);
  ring(root, chrome, .25, 1.42, [-1.88, 2.64, 0]);
  const exhaust = part(root, cylinderGeometry, steel, [-2.85, 2.58, -.92], [.1, .79, .1]);
  exhaust.rotation.z = -.1;

  const wheels: { group: Group; radius: number; treads: InstancedMesh }[] = [];
  const treadPose = new Object3D();
  const treadCount = 24;
  for (const side of [-1, 1]) {
    for (const [x, radius, width] of [[-2.35, .71, .55], [2.08, .88, .77]]) {
      const wheel = new Group();
      wheel.position.set(x, radius, side * 1.49);
      const tyre = part(wheel, tyreGeometry, rubber, [0, 0, 0], [radius, width, radius]);
      tyre.rotation.x = Math.PI / 2;
      const treads = new InstancedMesh(boxGeometry, rubber, treadCount * 2);
      treads.castShadow = true;
      treads.receiveShadow = true;
      treadPose.scale.set(radius * .035, radius * .12, width * .33);
      for (let i = 0; i < treadCount; i++) {
        for (const row of [0, 1]) {
          const angle = (i + row * .5) / treadCount * Math.PI * 2;
          treadPose.position.set(.989 * radius * Math.cos(angle), .989 * radius * Math.sin(angle), (row - .5) * .35 * width);
          treadPose.rotation.set(row === 0 ? -.29 : .29, 0, angle, 'ZYX');
          treadPose.updateMatrix();
          treads.setMatrixAt(i * 2 + row, treadPose.matrix);
        }
      }
      treads.instanceMatrix.needsUpdate = true;
      wheel.add(treads);
      ring(wheel, steel, radius * .62, width + .035, [0, 0, 0]);
      ring(wheel, chrome, radius * .45, .055, [0, 0, side * (width / 2 + .035)]);
      ring(wheel, steel, radius * .21, .14, [0, 0, side * (width / 2 + .09)]);
      for (let i = 0; i < 6; i++) {
        const angle = i * Math.PI / 3;
        ring(wheel, chrome, .033, .03, [.28 * radius * Math.cos(angle), .28 * radius * Math.sin(angle), side * (width / 2 + .075)]);
      }
      root.add(wheel);
      wheels.push({ group: wheel, radius, treads });
      part(root, fenderGeometry, steel, [x, radius, side * 1.43], [radius, radius, width + .25]);
    }
    for (let i = 0; i < 5; i++) box(root, steel, [.085, .43, .035], [-3.12 + i * .19, 1.75, side * 1.522], false);
    box(root, red, [.08, .18, .29], [-3.63, 1.46, side * 1.17]);
    box(root, lamp, [.12, .17, .3], [2.83, 1.47, side * 1.17]);
  }

  // La cabine est décalée sur le côté pour dégager le bras et la vue sur la charge.
  box(root, paint, [1.55, .33, 1.17], [.36, 1.73, 1.03]);
  box(root, steel, [1.48, 1.25, 1.13], [.37, 2.38, 1.03]);
  box(root, glass, [1.23, .92, .03], [.35, 2.45, 1.602]);
  box(root, glass, [.035, .94, .91], [1.117, 2.46, 1.03]);
  box(root, steel, [.07, .97, .046], [.66, 2.46, 1.622], false);
  box(root, paint, [1.6, .13, 1.23], [.35, 3.06, 1.03]);
  box(root, steel, [.3, .085, .09], [.49, 2.04, 1.635]);
  box(root, steel, [.48, .11, .31], [.45, 1.06, 1.56]);
  box(root, steel, [.43, .1, .26], [.46, .76, 1.66]);
  part(root, cylinderGeometry, amber, [.04, 3.22, 1.27], [.118, .18, .118]);

  const boom = new Group();
  boom.name = 'TelescopicBoom';
  boom.position.set(-1.88, 2.64, 0);
  box(boom, steel, [5.48, .64, .77], [2.48, 0, 0]);
  box(boom, steel, [.36, .71, .84], [5.03, 0, 0]);
  box(boom, paint, [1.14, .17, .025], [1.04, .03, .394]);
  const extension = new Group();
  box(extension, steel, [4.32, .46, .52], [-2.12, 0, 0]);
  box(extension, chrome, [3.89, .061, .031], [-2.1, -.08, .265]);
  ring(extension, chrome, .17, .65, [0, 0, 0]);
  boom.add(extension);

  const hydraulic = new Group();
  hydraulic.position.set(-.73, 1.48, 0);
  const jackLength = 1.12;
  part(hydraulic, cylinderGeometry, steel, [0, jackLength / 2, 0], [.18, jackLength, .18]);
  const rod = part(hydraulic, cylinderGeometry, chrome, [0, 0, 0], [.115, 1, .115]);

  // Les quatre verrous du palonnier se posent sur les angles du conteneur.
  const spreader = new Group();
  spreader.name = 'ContainerSpreader';
  const jointHeight = .66;
  part(spreader, cylinderGeometry, steel, [0, .46, 0], [.26, .42, .26]);
  box(spreader, steel, [1.66, .27, 1.18], [0, .27, 0]);
  for (const side of [-1, 1]) {
    box(spreader, paint, [.25, .23, 4.9], [side * .73, .22, 0]);
    box(spreader, paint, [2.88, .25, .45], [0, .22, side * 2.44]);
    for (const corner of [-1, 1]) box(spreader, steel, [.22, .15, .22], [corner * 1.35, .075, side * 2.44]);
  }
  root.add(boom, hydraulic, spreader);

  const axis = new Vector3(0, 1, 0);
  const boomAxis = new Vector3(0, 0, 1);
  const jackDirection = new Vector3();
  function setPose(pose: ReachStackerPose | null) {
    root.visible = pose !== null;
    if (!pose) return;
    root.position.set(pose.x, 0, pose.z);
    spreader.position.set(pose.reach, pose.roof, 0);
    spreader.rotation.y = pose.yaw;
    const dx = spreader.position.x - boom.position.x;
    const dy = spreader.position.y + jointHeight - boom.position.y;
    const angle = Math.atan2(dy, dx);
    boom.rotation.z = angle;
    extension.position.x = Math.hypot(dx, dy);

    jackDirection.set(2.08, -.24, 0).applyAxisAngle(boomAxis, angle);
    jackDirection.add(boom.position).sub(hydraulic.position);
    const stroke = jackDirection.length();
    hydraulic.quaternion.setFromUnitVectors(axis, jackDirection.normalize());
    rod.scale.y = stroke - jackLength + .17;
    rod.position.y = stroke - rod.scale.y / 2;
    for (const { group, radius } of wheels) group.rotation.z = -pose.travel / radius;
  }

  function dispose() {
    for (const { treads } of wheels) treads.dispose();
    for (const geometry of [boxGeometry, panelGeometry, cylinderGeometry, tyreGeometry, fenderGeometry]) geometry.dispose();
    for (const material of [paint, steel, chrome, glass, rubber, amber, lamp, red]) material.dispose();
  }

  return { root, setPose, dispose };
}

export default function ReachStacker({ poseAt }: { poseAt: (scene: number) => ReachStackerPose | null }) {
  const stacker = useMemo(() => createStacker(), []);
  useEffect(() => stacker.dispose, [stacker]);
  useFrame(() => stacker.setPose(poseAt(sceneMark(at(useFilm.getState().progress)))));
  return <primitive object={stacker.root} dispose={null} />;
}
