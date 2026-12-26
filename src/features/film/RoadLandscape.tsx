import { useEffect, useMemo, useRef } from 'react';
import { useFrame, useThree } from '@react-three/fiber';
import {
  BackSide, BoxGeometry, BufferGeometry, CanvasTexture, Color, CylinderGeometry, DataTexture,
  DoubleSide, Float32BufferAttribute, Group, InstancedMesh, LinearFilter, LinearMipmapLinearFilter, MirroredRepeatWrapping,
  Mesh, MeshBasicMaterial, MeshStandardMaterial, Object3D, PlaneGeometry, RepeatWrapping,
  Shape, ShapeGeometry, SphereGeometry, SRGBColorSpace, TextureLoader,
} from 'three';
import type { Material, Texture } from 'three';
import { at, collect, road, roadLength, roadPoint, sceneMark, seg, yard } from './filmTimeline';
import { useFilm } from './useFilm';

const start = yard.gateX - road.startX;
const end = roadLength + 40;
const halfRoad = road.width / 2;

function roadside(distance: number, offset: number) {
  const point = roadPoint(distance);
  const ahead = roadPoint(distance + .25);
  const angle = Math.atan2(ahead.z - point.z, ahead.x - point.x);
  return { x: point.x - Math.sin(angle) * offset, z: point.z + Math.cos(angle) * offset, yaw: -angle };
}

// Les talus s'aplanissent à l'approche de la chaussée, y compris dans le virage.
const roadSegments = Array.from({ length: Math.ceil((end - start) / 4) }, (_, i) => {
  const point = roadPoint(start + i * 4);
  const next = roadPoint(start + (i + 1) * 4);
  const dx = next.x - point.x, dz = next.z - point.z;
  return { ...point, dx, dz, lengthSq: dx * dx + dz * dz };
});

function groundHeight(x: number, z: number) {
  let closest = Infinity;
  for (const segment of roadSegments) {
    const dx = x - segment.x, dz = z - segment.z;
    const along = Math.max(0, Math.min(1, (dx * segment.dx + dz * segment.dz) / segment.lengthSq));
    closest = Math.min(closest, (dx - segment.dx * along) ** 2 + (dz - segment.dz * along) ** 2);
  }
  const bank = seg(Math.sqrt(closest), halfRoad + 1.8, 33);
  const rise = 2.3 + 1.4 * Math.sin(x * .042 - z * .036) + Math.cos(x * .061 + z * .084);
  const hillside = 3.3 * Math.exp(-(((x - 33) / 88) ** 2 + ((z + 50) / 37) ** 2));
  const distanceToYard = Math.hypot(Math.max(yard.westX - x, x - yard.gateX, 0), Math.max(yard.backZ - z, z - yard.frontZ, 0));
  return -.12 + bank * (rise + hillside) * seg(distanceToYard, 0, 10);
}

function ribbon(left: number, right: number, height: number) {
  const positions: number[] = [], uv: number[] = [], indices: number[] = [];
  const steps = Math.ceil(end - start);
  for (let i = 0; i <= steps; i += 1) {
    const distance = start + (end - start) * i / steps;
    for (const offset of [left, right]) {
      const { x, z } = roadside(distance, offset);
      positions.push(x, height, z);
      uv.push(distance / 3, offset / 3);
    }
    if (i < steps) {
      const vertex = i * 2;
      indices.push(vertex, vertex + 1, vertex + 2, vertex + 1, vertex + 3, vertex + 2);
    }
  }
  const geometry = new BufferGeometry();
  geometry.setAttribute('position', new Float32BufferAttribute(positions, 3));
  geometry.setAttribute('uv', new Float32BufferAttribute(uv, 2));
  geometry.setIndex(indices);
  geometry.computeVertexNormals();
  return geometry;
}

function grain(random: () => number) {
  const size = 128;
  const data = new Uint8Array(size * size * 4);
  for (let i = 0; i < data.length; i += 4) {
    const value = 178 + 77 * random() ** .55;
    data[i] = data[i + 1] = data[i + 2] = value;
    data[i + 3] = 255;
  }
  const texture = new DataTexture(data, size, size);
  texture.colorSpace = SRGBColorSpace;
  texture.wrapS = texture.wrapT = RepeatWrapping;
  texture.magFilter = LinearFilter;
  texture.minFilter = LinearMipmapLinearFilter;
  texture.generateMipmaps = true;
  texture.needsUpdate = true;
  return texture;
}

function cloudySky() {
  const height = 128;
  const data = new Uint8Array(height * 4);
  for (let y = 0; y < height; y += 1) {
    const t = seg(y / (height - 1), .48, .9);
    data.set([182 - 44 * t, 183 - 42 * t, 181 - 32 * t, 255], y * 4);
  }
  const texture = new DataTexture(data, 1, height);
  texture.colorSpace = SRGBColorSpace;
  texture.magFilter = texture.minFilter = LinearFilter;
  texture.needsUpdate = true;
  const sky = new Mesh(new SphereGeometry(440, 24, 16), new MeshBasicMaterial({
    map: texture, side: BackSide, toneMapped: false,
  }));
  sky.position.set(35, 0, 50);
  return sky;
}

type Placement = {
  position: [number, number, number];
  scale?: [number, number, number];
  yaw?: number;
  color?: Color;
};

function instances(geometry: BufferGeometry, material: Material, placements: Placement[]) {
  const mesh = new InstancedMesh(geometry, material, placements.length);
  const pose = new Object3D();
  placements.forEach(({ position, scale = [1, 1, 1], yaw = 0, color }, i) => {
    pose.position.set(...position);
    pose.scale.set(...scale);
    pose.rotation.y = yaw;
    pose.updateMatrix();
    mesh.setMatrixAt(i, pose.matrix);
    if (color) mesh.setColorAt(i, color);
  });
  mesh.instanceMatrix.needsUpdate = true;
  return mesh;
}

function pavedCourt(width: number, depth: number, random: () => number) {
  const image = document.createElement('canvas');
  image.width = image.height = 512;
  const ink = image.getContext('2d')!;
  ink.fillStyle = '#83817b';
  ink.fillRect(0, 0, 512, 512);
  for (let row = 0; row < 16; row++) {
    for (let col = -1; col < 8; col++) {
      const x = col * 64 + (row % 2) * 32;
      const y = row * 32;
      const tone = 148 + Math.floor(random() * 17);
      ink.fillStyle = `rgb(${tone + 7}, ${tone + 4}, ${tone})`;
      ink.fillRect(x + 1, y + 1, 62, 30);
      ink.fillStyle = '#ffffff24';
      ink.fillRect(x + 2, y + 1, 60, 1);
      ink.fillStyle = '#342d2619';
      ink.fillRect(x + 2, y + 29, 60, 2);
    }
  }
  for (let i = 0; i < 14500; i++) {
    ink.fillStyle = i % 2 ? '#2f29251b' : '#fff9e920';
    ink.fillRect(random() * 512, random() * 512, 1 + random(), 1);
  }
  const texture = new CanvasTexture(image);
  texture.colorSpace = SRGBColorSpace;
  texture.wrapS = texture.wrapT = RepeatWrapping;
  texture.repeat.set(width / 2.4, depth / 2.4);
  texture.anisotropy = 4;
  const floor = new Mesh(new PlaneGeometry(width, depth), new MeshStandardMaterial({
    map: texture, bumpMap: texture, bumpScale: .009, roughness: .98,
  }));
  floor.rotation.x = -Math.PI / 2;
  floor.position.set((yard.westX + yard.gateX) / 2, -.008, (yard.backZ + yard.frontZ) / 2);
  floor.receiveShadow = true;
  return floor;
}

// La façade et la cour pavée reprennent les volumes du plan filmé à la sortie du laboratoire.
function loadingYard(grain: DataTexture, random: () => number) {
  const group = new Group();
  group.name = 'EstablishmentYard';
  const masonry = new MeshStandardMaterial({ color: '#c7c9c4', roughness: .94, bumpMap: grain, bumpScale: .01 });
  const trim = new MeshStandardMaterial({ color: '#a2aaa9', roughness: .78 });
  const steel = new MeshStandardMaterial({ color: '#46535b', roughness: .62, metalness: .26 });
  const glass = new MeshStandardMaterial({ color: '#627580', roughness: .26, metalness: .25, envMapIntensity: .42 });
  const door = new MeshStandardMaterial({ color: '#6f7d82', roughness: .78, metalness: .22 });
  const marking = new MeshStandardMaterial({ color: '#baa562', roughness: .94 });
  const batches = new Map<MeshStandardMaterial, Placement[]>();
  const block = (material: MeshStandardMaterial, size: [number, number, number], position: [number, number, number]) => {
    const placement = { position, scale: size };
    const batch = batches.get(material);
    if (batch) batch.push(placement);
    else batches.set(material, [placement]);
  };

  const depth = yard.frontZ - yard.backZ;
  const width = yard.gateX - yard.westX;
  group.add(pavedCourt(width, depth, random));
  const buildingWidth = width - 1.6;
  const buildingX = yard.westX + buildingWidth / 2;
  const facade = yard.backZ;
  block(masonry, [buildingWidth, 8.2, 2.8], [buildingX, 4.1, facade - 1.4]);
  block(trim, [buildingWidth + .16, .22, 3.04], [buildingX, 8.19, facade - 1.4]);
  block(trim, [buildingWidth, .2, .17], [buildingX, 3.98, facade + .035]);
  block(trim, [buildingWidth, .26, .18], [buildingX, .16, facade + .09]);
  block(masonry, [1.5, 6.9, 6.8], [yard.westX + .75, 3.45, facade + 3.2]);
  block(trim, [1.65, .18, 6.95], [yard.westX + .75, 6.89, facade + 3.2]);

  const dock = yard.x - 1.5;
  for (let x = yard.westX + 2.3; x < yard.gateX - 2.6; x += 3.8) {
    block(masonry, [.24, 8.05, .18], [x + 1.83, 4.08, facade + .026]);
    for (const y of [2.15, 5.94]) {
      if (y < 3 && Math.abs(x - dock) < 1) continue;
      block(trim, [3.05, 2.02, .16], [x, y, facade + .045]);
      block(glass, [2.84, 1.81, .05], [x, y, facade + .126]);
      block(trim, [2.96, .075, .077], [x, y + .38, facade + .15]);
      for (const offset of [-.48, .48]) block(trim, [.075, 1.93, .085], [x + offset, y, facade + .15]);
      block(trim, [3.14, .08, .28], [x, y - 1, facade + .112]);
    }
  }
  for (const z of [facade + 1.74, facade + 4.17]) {
    block(trim, [.16, 2, 1.88], [yard.westX + 1.53, 4.28, z]);
    block(glass, [.045, 1.81, 1.69], [yard.westX + 1.625, 4.28, z]);
    block(trim, [.083, 1.93, .075], [yard.westX + 1.647, 4.28, z]);
  }
  block(steel, [3.49, 3.56, .19], [dock, 1.78, facade + .09]);
  block(door, [3.16, 3.29, .06], [dock, 1.69, facade + .206]);
  for (let row = 1; row <= 16; row++) block(steel, [3.13, .035, .028], [dock, .085 + row * .19, facade + .237]);
  block(trim, [3.89, .16, 1.19], [dock, 3.79, facade + .46]);
  for (const side of [-1, 1]) {
    const x = dock + side * 1.92;
    block(steel, [.15, .88, .15], [x, .44, facade + 1.06]);
    block(marking, [.16, .15, .16], [x, .69, facade + 1.06]);
  }

  // Le portail est ouvert sur la chaussée, dans l'axe de la remorque.
  for (const side of [-1, 1]) {
    const pillarZ = side * (halfRoad + .76);
    const fenceEnd = side < 0 ? yard.backZ + .35 : yard.frontZ - 2;
    const fenceLength = Math.abs(fenceEnd - pillarZ);
    const fenceMid = (pillarZ + fenceEnd) / 2;
    block(masonry, [.92, 2.44, .92], [yard.gateX - .34, 1.22, pillarZ]);
    block(trim, [1.03, .17, 1.03], [yard.gateX - .34, 2.44, pillarZ]);
    block(masonry, [.34, .39, fenceLength], [yard.gateX - .34, .195, fenceMid]);
    for (const y of [.56, 1.93]) block(steel, [.085, .07, fenceLength], [yard.gateX - .34, y, fenceMid]);
    for (let distance = .4; distance < fenceLength; distance += .47) {
      block(steel, [.067, 1.7, .065], [yard.gateX - .34, 1.24, pillarZ + distance * side]);
    }
    for (let x = yard.x + 2.9; x < yard.truckX + 7; x += 3.6) {
      block(marking, [2.6, .008, .09], [x, .002, side * 2.03]);
    }
  }

  const geometry = new BoxGeometry(1, 1, 1);
  batches.forEach((placements, material) => {
    const mesh = instances(geometry, material, placements);
    mesh.castShadow = material === masonry || material === steel;
    mesh.receiveShadow = true;
    group.add(mesh);
  });
  return group;
}

function terrain(material: MeshStandardMaterial) {
  const geometry = new PlaneGeometry(420, 370, 128, 112);
  geometry.rotateX(-Math.PI / 2);
  geometry.translate(32, 0, 70);
  const { position, uv } = geometry.attributes;
  const colors: number[] = [];
  const olive = new Color('#879074'), straw = new Color('#aaa084'), tint = new Color();
  for (let i = 0; i < position.count; i += 1) {
    const x = position.getX(i), z = position.getZ(i);
    position.setY(i, groundHeight(x, z));
    uv.setXY(i, x / 1.08 + .55 * Math.sin(z * .3), z / .84 + .62 * Math.sin(x * .28));
    const variation = .45 + .24 * Math.sin(.27 * x + .23 * z) * Math.cos(.14 * z) + .22 * Math.cos(.1 * x - .27 * z);
    tint.copy(olive).lerp(straw, variation);
    colors.push(tint.r, tint.g, tint.b);
  }
  geometry.setAttribute('color', new Float32BufferAttribute(colors, 3));
  geometry.computeVertexNormals();
  const mesh = new Mesh(geometry, material);
  mesh.receiveShadow = true;
  return mesh;
}

function roadFurniture() {
  const metal = new MeshStandardMaterial({ color: '#777c7c', roughness: .68, metalness: .37 });
  const posts: Placement[] = [], rails: Placement[] = [], lamps: Placement[] = [], arms: Placement[] = [];
  for (const side of [-1, 1]) {
    const offset = side * (halfRoad + .73);
    for (let distance = start + 2.4; distance < roadLength + 6; distance += 2.4) {
      const a = roadside(distance, offset), b = roadside(distance + 2.4, offset);
      const length = Math.hypot(b.x - a.x, b.z - a.z);
      const yaw = -Math.atan2(b.z - a.z, b.x - a.x);
      rails.push({ position: [(a.x + b.x) / 2, .69, (a.z + b.z) / 2], scale: [length + .04, .16, .13], yaw });
      posts.push({ position: [a.x, .34, a.z], scale: [.075, .9, .11], yaw });
    }
  }
  for (const distance of [11, 34, 58, 82, 108, 138, 166]) {
    const pole = roadside(distance, -6.4), arm = roadside(distance, -5.43);
    lamps.push({ position: [pole.x, 4.1, pole.z], scale: [1, 8.4, 1] });
    arms.push({ position: [arm.x, 8.16, arm.z], scale: [1.95, .07, .09], yaw: pole.yaw + Math.PI / 2 });
    const head = roadside(distance, -4.48);
    arms.push({ position: [head.x, 8.12, head.z], scale: [.39, .12, .25], yaw: pole.yaw + Math.PI / 2 });
  }
  const group = new Group();
  group.add(
    instances(new BoxGeometry(1, 1, 1), metal, [...posts, ...rails, ...arms]),
    instances(new CylinderGeometry(.035, .073, 1, 6), metal, lamps),
  );

  const signs = document.createElement('canvas');
  signs.width = signs.height = 96;
  const ink = signs.getContext('2d');
  if (ink) {
    ink.fillStyle = '#1b6099';
    ink.fillRect(0, 0, signs.width, signs.height);
    ink.strokeStyle = '#f3f4ef';
    ink.lineWidth = 4;
    ink.strokeRect(4, 4, 88, 88);
    ink.font = 'bold 63px sans-serif';
    ink.textAlign = 'center';
    ink.textBaseline = 'middle';
    ink.fillStyle = '#fff';
    ink.fillText('P', 48, 50);
    const map = new CanvasTexture(signs);
    map.colorSpace = SRGBColorSpace;
    const point = roadside(37, -6.3);
    const marker = new Mesh(new PlaneGeometry(.74, .74), new MeshBasicMaterial({ map, side: DoubleSide }));
    marker.position.set(point.x, 2.58, point.z + .065);
    const support = new Mesh(new CylinderGeometry(.035, .047, 2.7, 6), metal);
    support.position.set(point.x, 1.35, point.z);
    group.add(marker, support);
  }
  return group;
}

function bridge(roughness: DataTexture) {
  const concrete = new MeshStandardMaterial({ color: '#8e8980', map: roughness, roughness: 1 });
  const deck = new MeshStandardMaterial({ color: '#696b68', roughness: .96 });
  const build = new Group();
  build.add(instances(new BoxGeometry(1, 1, 1), concrete, [
    { position: [56, 6.5, -31], scale: [48, 1.05, 7.3] },
    { position: [38, 2.8, -31], scale: [1.35, 6.0, 4.9] },
    { position: [57, 2.8, -31], scale: [1.35, 6.0, 4.9] },
    { position: [76, 2.8, -31], scale: [1.35, 6.0, 4.9] },
  ]));
  build.add(instances(new BoxGeometry(1, 1, 1), deck, [
    { position: [56, 7.05, -31], scale: [48, .09, 6.8] },
    { position: [56, 7.28, -27.5], scale: [48, .38, .18] },
    { position: [56, 7.28, -34.5], scale: [48, .38, .18] },
  ]));
  return build;
}

function vegetation(random: () => number, texture: DataTexture) {
  const crowns: Placement[] = [], trunks: Placement[] = [], scrub: Placement[] = [], grass: Placement[] = [];
  const palette = ['#4c5734', '#657046', '#7e7e4b', '#8f7739', '#a28140', '#996438', '#70623c'].map((color) => new Color(color));
  const colorAt = () => palette[Math.floor(random() * palette.length)].clone();
  const tree = (x: number, z: number, height: number) => {
    const y = groundHeight(x, z);
    const radius = height * (.21 + .08 * random());
    const color = colorAt();
    trunks.push({ position: [x, y + height * .36, z], scale: [height * .036, height * .73, height * .036] });
    for (let i = 0; i < 12; i += 1) {
      const angle = i * 2.4 + random() * .34;
      const ring = i < 7 ? .77 : .26;
      const width = radius * (.35 + .43 * random());
      crowns.push({
        position: [x + Math.cos(angle) * radius * ring, y + height * (.58 + i * .032 + .07 * random()), z + Math.sin(angle) * radius * ring],
        scale: [width, width * (1.13 + random() * .4), width * (.78 + random() * .35)],
        yaw: angle,
        color: color.clone().multiplyScalar(.67 + .54 * random()),
      });
    }
  };
  for (let row = 0; row < 4; row += 1) {
    for (let x = -68; x < 113; x += 4.8 + random() * 2.4) {
      if (row < 2 && x > 14 && x < 49) continue;
      tree(x, -12 - row * 8.3 - 5.6 * random(), 5.2 + 7.6 * random());
    }
  }
  for (let z = 4; z < 132; z += 4.8) {
    tree(73 + random() * 15, z, 5 + random() * 6.8);
  }
  for (let distance = start + 2.4; distance < roadLength + 8; distance += .38) {
    for (const side of [-1, 1]) {
      const offset = side * (halfRoad + 1.25 + 7 * random());
      const point = roadside(distance, offset);
      const floor = groundHeight(point.x, point.z);
      const scale = .18 + random() * .42;
      grass.push({ position: [point.x, floor, point.z], scale: [scale, scale, scale], yaw: random() * Math.PI, color: colorAt().multiplyScalar(.83) });
      if (random() < .085 && Math.abs(offset) > halfRoad + 3) {
        const radius = .35 + random() * .75;
        const color = colorAt().lerp(palette[0], .55);
        for (let i = 0; i < 5; i += 1) {
          const turn = i * 2.4;
          const size = radius * (.32 + .28 * random());
          scrub.push({
            position: [point.x + radius * .5 * Math.cos(turn), floor + size * .55, point.z + radius * .5 * Math.sin(turn)],
            scale: [size, size * .75, size],
            yaw: turn,
            color: color.clone().multiplyScalar(.76 + .32 * random()),
          });
        }
      }
    }
  }
  const leaves = new SphereGeometry(1, 12, 9);
  const position = leaves.attributes.position;
  const lightness: number[] = [];
  for (let i = 0; i < position.count; i += 1) {
    const x = position.getX(i), y = position.getY(i), z = position.getZ(i);
    const detail = Math.sin(x * 23 + z * 14) * Math.cos(y * 25 + z * 12);
    const radius = 1 + detail * .17;
    position.setXYZ(i, x * radius, y * radius, z * radius);
    const tone = .56 + .28 * (y + 1) / 2 + .15 * detail;
    lightness.push(tone, tone, tone);
  }
  leaves.setAttribute('color', new Float32BufferAttribute(lightness, 3));
  leaves.computeVertexNormals();
  const blades = new BufferGeometry();
  blades.setAttribute('position', new Float32BufferAttribute([
    -.15, 0, .01, .1, 0, .05, .39, .8, -.05,
    -.04, 0, -.13, .14, 0, -.13, .01, .95, .21,
    .14, 0, .15, .14, 0, -.1, -.48, .6, .07,
  ], 3));
  blades.computeVertexNormals();
  const canopy = new MeshStandardMaterial({ map: texture, roughness: 1, vertexColors: true });
  const forest = new Group();
  forest.add(
    instances(new CylinderGeometry(.5, 1, 1, 6), new MeshStandardMaterial({ color: '#565141', roughness: 1 }), trunks),
    instances(leaves, canopy, crowns),
  );
  return {
    forest,
    bushes: instances(leaves, canopy, scrub),
    grass: instances(blades, new MeshStandardMaterial({ side: DoubleSide, roughness: 1 }), grass),
  };
}

function forestEdge(random: () => number) {
  const forest = new Group();
  const material = new MeshBasicMaterial({ color: '#eeeee7', side: DoubleSide, alphaTest: .44, alphaToCoverage: true, toneMapped: false });
  const cells = [[0, 72, 508, 465], [514, 64, 1023, 468], [0, 575, 510, 971], [514, 532, 1015, 976]] as const;
  const stands: Placement[][] = cells.map(() => []);
  for (let row = 0; row < 4; row += 1) {
    for (let x = -65 + row * 3.2; x < 107; x += 7.6 + 2.3 * random()) {
      const z = -10.8 - row * 12 - 4 * random() - (x < yard.gateX + 4 ? 4.5 : 0);
      const nearBridge = z > -31 && x > 32 && x < 80;
      const height = nearBridge ? 3 + 1.8 * random() : 7 + 3.8 * random() + row * .55;
      const index = Math.floor(random() * cells.length);
      const [left, top, right, bottom] = cells[index];
      stands[index].push({
        position: [x, groundHeight(x, z) + height / 2 - .35, z],
        scale: [height * (right - left) / (bottom - top), height, 1],
        yaw: (random() - .5) * .43,
      });
    }
  }
  cells.forEach(([left, top, right, bottom], index) => {
    const geometry = new PlaneGeometry(1, 1);
    const uv = geometry.attributes.uv;
    for (let i = 0; i < uv.count; i += 1) {
      uv.setXY(i, (left + uv.getX(i) * (right - left)) / 1024, 1 - (bottom - uv.getY(i) * (bottom - top)) / 1024);
    }
    forest.add(instances(geometry, material, stands[index]));
  });
  return { forest, material };
}

function directionArrows(material: MeshStandardMaterial) {
  const shape = new Shape();
  shape.moveTo(-1.45, -.12);
  shape.lineTo(.37, -.12);
  shape.lineTo(.37, -.43);
  shape.lineTo(1.5, 0);
  shape.lineTo(.37, .43);
  shape.lineTo(.37, .12);
  shape.lineTo(-1.45, .12);
  shape.closePath();
  const geometry = new ShapeGeometry(shape);
  geometry.rotateX(-Math.PI / 2);
  const marks = [33, 57].map((distance): Placement => {
    const { x, z, yaw } = roadside(distance, 1.95);
    return { position: [x, .016, z], yaw };
  });
  return instances(geometry, material, marks);
}

function createLandscape() {
  // Même implantation d'un passage à l'autre et dans les deux sens du défilement.
  let seed = 614;
  const random = () => {
    seed = (Math.imul(seed, 1664525) + 1013904223) >>> 0;
    return seed / 4294967296;
  };
  const texture = grain(random);
  const asphalt = new MeshStandardMaterial({ color: '#52575d', map: texture, roughness: .96 });
  const shoulder = new MeshStandardMaterial({ color: '#827f73', map: texture, roughness: 1 });
  const paint = new MeshStandardMaterial({ color: '#e2e2d9', roughness: .92 });
  const ground = new MeshStandardMaterial({ vertexColors: true, map: texture, roughness: 1 });
  const surface = new Mesh(ribbon(-halfRoad, halfRoad, 0), asphalt);
  surface.receiveShadow = true;
  const dashes: Placement[] = [];
  for (let distance = start + 4; distance < end - 3; distance += 7) {
    const mid = roadside(distance, 0);
    dashes.push({ position: [mid.x, .016, mid.z], yaw: mid.yaw });
  }
  const group = new Group();
  const plants = vegetation(random, texture);
  const edge = forestEdge(random);
  group.add(
    cloudySky(),
    terrain(ground),
    loadingYard(texture, random),
    new Mesh(ribbon(-halfRoad - .65, halfRoad + .65, -.045), shoulder),
    surface,
    new Mesh(ribbon(-halfRoad + .18, -halfRoad + .3, .013), paint),
    new Mesh(ribbon(halfRoad - .3, halfRoad - .18, .013), paint),
    instances(new BoxGeometry(3.35, .014, .16), paint, dashes),
    directionArrows(paint),
    plants.bushes, plants.grass,
    roadFurniture(),
    bridge(texture),
  );
  return { group, trees: plants.forest, edge, ground };
}

export default function RoadLandscape() {
  const group = useRef<Group>(null);
  const trees = useRef<Group>(null);
  const forestEdgeView = useRef<Group>(null);
  const landscape = useMemo(() => createLandscape(), []);
  const invalidate = useThree((state) => state.invalidate);
  useFrame(() => {
    if (!group.current || !trees.current || !forestEdgeView.current) return;
    const scene = sceneMark(at(useFilm.getState().progress));
    group.current.visible = scene >= collect.leave[0];
    // Les arbres en volume prennent le relais lorsque la caméra regarde vers le sol.
    const useForestEdge = landscape.edge.material.map !== null && scene < 5.83;
    forestEdgeView.current.visible = useForestEdge;
    trees.current.visible = !useForestEdge;
  });
  useEffect(() => {
    let mounted = true;
    const loader = new TextureLoader();
    const originalGround = landscape.ground.map;
    const atlas = loader.load('/textures/immersive/route-lisiere.webp', (texture) => {
      if (!mounted) return;
      texture.colorSpace = SRGBColorSpace;
      texture.anisotropy = 4;
      landscape.edge.material.map = texture;
      landscape.edge.material.needsUpdate = true;
      invalidate();
    });
    const turf = loader.load('/textures/immersive/route-talus.webp', (texture) => {
      if (!mounted) return;
      texture.colorSpace = SRGBColorSpace;
      texture.wrapS = texture.wrapT = MirroredRepeatWrapping;
      texture.anisotropy = 4;
      landscape.ground.map = texture;
      landscape.ground.needsUpdate = true;
      invalidate();
    });
    return () => {
      mounted = false;
      landscape.edge.material.map = null;
      landscape.ground.map = originalGround;
      atlas.dispose();
      turf.dispose();
      const geometries = new Set<BufferGeometry>(), materials = new Set<MeshStandardMaterial | MeshBasicMaterial>();
      const textures = new Set<Texture>();
      [landscape.group, landscape.trees, landscape.edge.forest].forEach((root) => {
        root.traverse((object) => {
          if (!(object instanceof Mesh)) return;
          geometries.add(object.geometry);
          const material = object.material as MeshStandardMaterial | MeshBasicMaterial;
          materials.add(material);
          if (material.map) textures.add(material.map);
          if (object instanceof InstancedMesh) object.dispose();
        });
      });
      geometries.forEach((geometry) => geometry.dispose());
      materials.forEach((material) => material.dispose());
      textures.forEach((texture) => texture.dispose());
    };
  }, [invalidate, landscape]);
  return <group ref={group} visible={false}>
    <primitive object={landscape.group} />
    <group ref={trees}><primitive object={landscape.trees} /></group>
    <group ref={forestEdgeView} visible={false}><primitive object={landscape.edge.forest} /></group>
  </group>;
}
