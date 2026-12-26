import { useId, useState } from "react";
import type { ImageComparison } from "../../types/gallery";
import BeforeAfterSlider from "./BeforeAfterSlider";
import Gallery from "./Gallery";
export default function ComparisonGallery({
  comparisons,
  layout = "slider",
}: {
  comparisons: readonly ImageComparison[];
  layout?: "slider" | "side-by-side";
}) {
  const [selected, setSelected] = useState<string | null>(null);
  const selectId = useId();
  const current =
    comparisons.find((item) => item.id === selected) ?? comparisons[0];
  if (!current) return null;
  return (
    <div className="comparison-gallery">
      {comparisons.length > 1 && layout === "side-by-side" && (
        <div className="comparison-categories" role="group" aria-label="Choisir une comparaison">
          {comparisons.map((item) => (
            <button
              key={item.id}
              type="button"
              aria-pressed={item.id === current.id}
              onClick={() => setSelected(item.id)}
            >
              {item.title}
            </button>
          ))}
        </div>
      )}
      {comparisons.length > 1 && layout === "slider" && (
        <div className="comparison-select">
          <label htmlFor={selectId}>Choisir une comparaison</label>
          <select
            id={selectId}
            value={current.id}
            onChange={(event) => setSelected(event.target.value)}
          >
            {comparisons.map((item) => (
              <option value={item.id} key={item.id}>
                {item.title}
              </option>
            ))}
          </select>
        </div>
      )}
      {layout === "slider" && <BeforeAfterSlider key={current.id} comparison={current} />}
      <Gallery
        key={`photos-${current.id}`}
        images={[current.before, current.after]}
        labels={layout === "side-by-side" ? ["Avant", "Après"] : undefined}
      />
    </div>
  );
}
