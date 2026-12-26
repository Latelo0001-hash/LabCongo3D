import { useRef, useState } from "react";
import type { PointerEvent } from "react";
import { Minus, Plus } from "lucide-react";
import type { GalleryImage } from "../../types/gallery";
import Photo from "./Photo";

type Point = { x: number; y: number };
const initial = { x: 0, y: 0, scale: 1 };
const maxZoom = 4;

function position(event: PointerEvent<HTMLDivElement>) {
  const rect = event.currentTarget.getBoundingClientRect();
  return {
    x: event.clientX - rect.left - rect.width / 2,
    y: event.clientY - rect.top - rect.height / 2,
  };
}

function gesture(points: Point[]) {
  const [first, second = first] = points;
  return {
    x: (first.x + second.x) / 2,
    y: (first.y + second.y) / 2,
    distance: Math.hypot(second.x - first.x, second.y - first.y),
  };
}

export default function ZoomablePhoto({ image }: { image: GalleryImage }) {
  const viewport = useRef<HTMLDivElement>(null);
  const pointers = useRef(new Map<number, Point>());
  const [view, setView] = useState(initial);
  const [loaded, setLoaded] = useState(false);

  function zoom(factor: number, from: Point = initial, to: Point = from) {
    const frame = viewport.current;
    const photo = frame?.querySelector("img");
    if (!frame || !photo?.naturalWidth) return;
    const width = frame.clientWidth;
    const height = frame.clientHeight;
    const fit = Math.min(width / photo.naturalWidth, height / photo.naturalHeight);
    setView((previous) => {
      const scale = Math.max(1, Math.min(maxZoom, previous.scale * factor));
      if (scale === 1) return initial;
      const ratio = scale / previous.scale;
      const limitX = Math.max(0, (photo.naturalWidth * fit * scale - width) / 2);
      const limitY = Math.max(0, (photo.naturalHeight * fit * scale - height) / 2);
      const x = to.x + (previous.x - from.x) * ratio;
      const y = to.y + (previous.y - from.y) * ratio;
      return {
        scale,
        x: Math.max(-limitX, Math.min(limitX, x)),
        y: Math.max(-limitY, Math.min(limitY, y)),
      };
    });
  }

  function move(event: PointerEvent<HTMLDivElement>) {
    const active = pointers.current;
    if (!active.has(event.pointerId)) return;
    const before = gesture([...active.values()]);
    active.set(event.pointerId, position(event));
    const after = gesture([...active.values()]);
    zoom(before.distance ? after.distance / before.distance : 1, before, after);
  }

  return (
    <>
      <div className="lightbox-zoom" role="group" aria-label="Zoom de la photo">
        <button type="button" aria-label="Réduire la photo" disabled={!loaded || view.scale === 1}
          onClick={() => zoom((view.scale - 1) / view.scale)}>
          <Minus size={20} aria-hidden="true" />
        </button>
        <button type="button" aria-label="Rétablir la taille initiale" disabled={!loaded} onClick={() => setView(initial)}>
          {Math.round(view.scale * 100)} %
        </button>
        <button type="button" aria-label="Agrandir la photo" disabled={!loaded || view.scale === maxZoom}
          onClick={() => zoom((view.scale + 1) / view.scale)}>
          <Plus size={20} aria-hidden="true" />
        </button>
      </div>
      <div
        ref={viewport}
        className="lightbox-image lightbox-zoomable"
        onLoad={() => setLoaded(true)}
        onPointerDown={(event) => {
          if (pointers.current.size >= 2) return;
          event.currentTarget.setPointerCapture(event.pointerId);
          pointers.current.set(event.pointerId, position(event));
        }}
        onPointerMove={move}
        onLostPointerCapture={(event) => pointers.current.delete(event.pointerId)}
      >
        <div style={{ transform: `translate(${view.x}px, ${view.y}px) scale(${view.scale})` }}>
          <Photo image={image} eager />
        </div>
      </div>
    </>
  );
}
