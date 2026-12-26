import { useEffect, useRef } from 'react';
import type { RefObject } from 'react';
import { arrivalReveal, at, clamp, crossingMap, mix, sceneMark, schoolReveal, seg } from './filmTimeline';
import { useFilm } from './useFilm';
import './crossingMap.css';

type Point = { x: number; y: number };
type View = Point & { scale: number };

// Même projection équirectangulaire que le fond Natural Earth.
const project = (longitude: number, latitude: number): Point => ({ x: longitude + 180, y: 90 - latitude });
const coords = ({ x, y }: Point) => `${x} ${y}`;
const europe = project(5, 50);
const matadi = project(13.452, -5.82);
const congo = project(23.5, -3);
const atlanticLabelPoint = project(-34, 14);
const africaLabelPoint = project(20, 12);
const originLabelWidth = 92;
const labelHeight = 46;
const labelWidth = 166;
const stackedLayout = (width: number, height: number) => width < 1000 || height >= width;
// Le départ désigne une région. Le tracé atlantique illustre le trajet jusqu'à Matadi.
const route = `M${coords(europe)} C${coords(project(-5, 49))} ${coords(project(-19, 35))} ${coords(project(-22, 22))}
  S${coords(project(-17, -5))} ${coords(project(10.5, -6.2))} Q${coords(project(12.5, -6.5))} ${coords(matadi)}`;

function center(point: Point, scale: number, x: number, y: number): View {
  return { x: x - point.x * scale, y: y - point.y * scale, scale };
}

function blend(a: View, b: View, progress: number): View {
  return { x: mix(a.x, b.x, progress), y: mix(a.y, b.y, progress), scale: mix(a.scale, b.scale, progress) };
}

function mapView(width: number, height: number, scene: number, still: boolean, arrivalTop: number) {
  const compact = width < 740 || height > width;
  const worldScale = Math.min(width * .94 / 360, height * (still ? .89 : .78) / 180);
  const world = center(project(0, 0), worldScale, width / 2, height * (still ? .5 : compact ? .35 : .44));
  if (still) return world;

  const europeScale = Math.min(width * (compact ? .93 / 69 : .72 / 77), height * .83 / 50);
  const close = center(project(7, 48), europeScale, width * (compact ? .5 : .62), height * (compact ? .26 : .31));
  const stacked = stackedLayout(width, height);
  const focus = project(-3, 21);
  const mapTop = 52;
  const mapBottom = arrivalTop - labelHeight - 27;
  const scaleByHeight = stacked ? Math.max(20, mapBottom - mapTop) / (matadi.y - europe.y) : height * .68 / 72;
  const crossingScale = Math.min(width * (stacked ? .89 : .63) / 80, scaleByHeight);
  const centerY = stacked
    ? clamp(height * .30, mapTop + (focus.y - europe.y) * crossingScale, mapBottom - (matadi.y - focus.y) * crossingScale)
    : height * .44;
  const atlantic = center(focus, crossingScale, width * (stacked ? .5 : .63), centerY);
  const congoScale = Math.min(width * (stacked ? .86 : .46) / 22, (stacked ? Math.max(105, arrivalTop - 86) * .87 : height * .70) / 21);
  const congoY = stacked ? clamp(height * .32, 100, Math.max(100, (arrivalTop + 34) / 2)) : height * .46;
  const closeCongo = center(congo, congoScale, width * (stacked ? .5 : .73), congoY);

  const zoom = blend(world, close, seg(scene, 7.65, 8.04));
  const crossing = blend(zoom, atlantic, seg(scene, 8.07, 8.60));
  return blend(crossing, closeCongo, seg(scene, crossingMap.zoomStart, crossingMap.fadeStart));
}

export default function CrossingMap({ still = false, arrivalCopy }: { still?: boolean; arrivalCopy?: RefObject<HTMLDivElement | null> }) {
  const layer = useRef<HTMLDivElement>(null);
  const map = useRef<SVGGElement>(null);
  const guide = useRef<SVGPathElement>(null);
  const trail = useRef<SVGGElement>(null);
  const arrowPath = useRef<SVGPathElement>(null);
  const arrowhead = useRef<SVGPathElement>(null);
  const start = useRef<SVGGElement>(null);
  const startLabel = useRef<SVGGElement>(null);
  const finish = useRef<SVGGElement>(null);
  const finishLabel = useRef<SVGGElement>(null);
  const arrivalRing = useRef<SVGCircleElement>(null);
  const geographyLabels = useRef<SVGGElement>(null);
  const overview = useRef<SVGSVGElement>(null);
  const viewport = useRef<SVGRectElement>(null);

  useEffect(() => {
    const element = layer.current, geometry = map.current, line = arrowPath.current, tip = arrowhead.current;
    const routeGuide = guide.current, routeTrail = trail.current, ring = arrivalRing.current;
    const origin = start.current, originLabel = startLabel.current, destination = finish.current, destinationLabel = finishLabel.current;
    const [oceanName, africaName, congoName] = geographyLabels.current?.querySelectorAll('text') ?? [];
    const locator = overview.current, locatorBounds = viewport.current;
    if (!element || !geometry || !line || !tip || !routeGuide || !routeTrail || !ring ||
        !origin || !originLabel || !destination || !destinationLabel || !oceanName || !africaName || !congoName) return;
    const length = line.getTotalLength();
    const copy = arrivalCopy?.current;
    let width = element.clientWidth;
    let height = element.clientHeight;
    let arrivalTop = copy?.offsetTop ?? height;

    const update = () => {
      const scene = sceneMark(at(useFilm.getState().progress));
      const opacity = still ? 1 : seg(scene, crossingMap.start, crossingMap.visible) * (1 - schoolReveal(scene));
      element.style.opacity = String(opacity);
      element.style.visibility = opacity > 0 ? 'visible' : 'hidden';
      if (!opacity || !width || !height) return;

      const view = mapView(width, height, scene, still, arrivalTop);
      const screen = (point: Point) => ({ x: view.x + point.x * view.scale, y: view.y + point.y * view.scale });
      geometry.setAttribute('transform', `translate(${coords(view)}) scale(${view.scale})`);

      const departure = screen(europe);
      const arrival = screen(matadi);
      origin.setAttribute('transform', `translate(${coords(departure)})`);
      destination.setAttribute('transform', `translate(${coords(arrival)})`);
      const compact = stackedLayout(width, height);
      const originX = compact || departure.x + originLabelWidth + 26 > width ? -originLabelWidth - 14 : 14;
      originLabel.setAttribute('transform', `translate(${originX} -34)`);
      const labelX = compact
        ? clamp(arrival.x - labelWidth / 2, 8, width - labelWidth - 8) - arrival.x
        : arrival.x + labelWidth + 24 < width ? 16 : -labelWidth - 16;
      destinationLabel.setAttribute('transform', `translate(${labelX} ${compact ? 15 : 8 - labelHeight})`);

      const placeName = (label: SVGTextElement, point: Point, margin: number) => {
        const { x, y } = screen(point);
        label.setAttribute('x', String(x));
        label.setAttribute('y', String(y));
        label.style.visibility = x > margin && x < width - margin && y > 22 && y < height - 54 ? 'visible' : 'hidden';
      };
      placeName(oceanName, atlanticLabelPoint, 86);
      placeName(africaName, africaLabelPoint, 45);
      placeName(congoName, congo, 23);
      const congoZoom = still ? 0 : seg(scene, crossingMap.zoomStart, crossingMap.fadeStart);
      const congoLabel = seg(congoZoom, .35, .85);
      congoName.style.opacity = String(congoLabel);
      oceanName.style.opacity = africaName.style.opacity = String(1 - congoLabel);
      origin.style.opacity = String(1 - congoLabel);

      if (locator && locatorBounds) {
        const left = clamp(-view.x / view.scale, 0, 360);
        const top = clamp(-view.y / view.scale, 0, 180);
        const right = clamp((width - view.x) / view.scale, 0, 360);
        const bottom = clamp((height - view.y) / view.scale, 0, 180);
        locatorBounds.setAttribute('x', String(left));
        locatorBounds.setAttribute('y', String(top));
        locatorBounds.setAttribute('width', String(right - left));
        locatorBounds.setAttribute('height', String(bottom - top));
        locator.style.opacity = String(seg(scene, 7.75, 8.04));
      }

      const progress = still ? 1 : seg(scene, crossingMap.depart, crossingMap.arrival);
      const arrived = still ? 1 : arrivalReveal(scene);
      const drawing = Math.min(1, progress * 50);
      routeGuide.style.opacity = String(still ? 0 : seg(scene, 7.90, crossingMap.depart) * (1 - arrived));
      routeTrail.style.setProperty('--route-pixel', String(1 / view.scale));
      routeTrail.style.setProperty('--route-offset', String(1 - progress));
      routeTrail.style.opacity = String(drawing);
      tip.style.opacity = String(drawing);
      destination.style.opacity = String(arrived);
      ring.setAttribute('r', String(13 + 12 * arrived));
      ring.style.opacity = String(still ? 0 : 1 - arrived);
      if (progress > 0) {
        const tipDistance = clamp(length * progress, 0, Math.max(0, length - 12 / view.scale));
        const head = line.getPointAtLength(tipDistance);
        const tail = line.getPointAtLength(Math.max(0, tipDistance - 1));
        const heading = Math.atan2(head.y - tail.y, head.x - tail.x) * 180 / Math.PI;
        tip.setAttribute('transform', `translate(${coords(screen(head))}) rotate(${heading})`);
      }
    };

    const resize = new ResizeObserver(() => {
      width = element.clientWidth;
      height = element.clientHeight;
      arrivalTop = copy?.offsetTop ?? height;
      update();
    });
    resize.observe(element);
    if (copy) resize.observe(copy);
    update();
    const unsubscribe = still ? undefined : useFilm.subscribe(update);
    return () => { resize.disconnect(); unsubscribe?.(); };
  }, [arrivalCopy, still]);

  return <div ref={layer} className={still ? 'film-crossing-map is-still' : 'film-crossing-map'}>
    <svg className="film-crossing-atlas" role="img" aria-label="Carte du monde. Trajet illustré depuis l’Europe, le long de la côte atlantique de l’Afrique, jusqu’au port de Matadi en République démocratique du Congo.">
      <g ref={map}>
        <image href="/maps/monde-parcours.svg" width="360" height="180" />
        <path ref={guide} className="film-crossing-guide" d={route} vectorEffect="non-scaling-stroke" />
        <g ref={trail} className="film-crossing-trail">
          <path className="film-crossing-casing" d={route} pathLength="1" />
          <path ref={arrowPath} className="film-crossing-line" d={route} pathLength="1" />
        </g>
      </g>
      <g ref={geographyLabels} className="film-crossing-geography">
        <text>Océan Atlantique</text>
        <text>Afrique</text>
        <text className="film-crossing-congo-name">RDC</text>
      </g>
      <path ref={arrowhead} className="film-crossing-arrow" d="M0 0L-15 -6L-11 0L-15 6Z" />
      <g ref={start} className="film-crossing-origin">
        <circle r="13" className="film-crossing-pin-halo" />
        <circle r="8" className="film-crossing-pin-ring" />
        <circle r="3.5" />
        <g ref={startLabel} className="film-crossing-label">
          <rect width={originLabelWidth} height="31" rx="8" />
          <circle cx="13" cy="15.5" r="3" />
          <text x="24" y="20">Europe</text>
        </g>
      </g>
      <g ref={finish} className="film-crossing-destination">
        <circle ref={arrivalRing} r="13" className="film-crossing-arrival-ring" />
        <circle r="13" className="film-crossing-pin-halo" />
        <circle r="8" className="film-crossing-pin-ring" />
        <circle r="3.5" />
        <g ref={finishLabel} className="film-crossing-label">
          <rect width={labelWidth} height={labelHeight} rx="8" />
          <text x="13" y="19">Port de Matadi</text>
          <text x="13" y="35" className="film-crossing-country">RDC · Arrivée du matériel</text>
        </g>
      </g>
    </svg>
    {!still && <svg ref={overview} className="film-crossing-overview" viewBox="0 0 360 180" aria-hidden="true">
      <image href="/maps/monde-parcours.svg" width="360" height="180" />
      <rect ref={viewport} className="film-crossing-overview-frame" rx="3" vectorEffect="non-scaling-stroke" />
      <circle cx={europe.x} cy={europe.y} r="5" className="film-crossing-overview-origin" />
      <circle cx={matadi.x} cy={matadi.y} r="5" className="film-crossing-overview-destination" />
    </svg>}
  </div>;
}
