import { useSearchParams } from "react-router-dom";
import { provinces } from "../../../data/provinces";
import SchoolCard from "../../../features/schools/components/SchoolCard";
import SchoolEmptyState from "../../../features/schools/components/SchoolEmptyState";
import SchoolFilters from "../../../features/schools/components/SchoolFilters";
import { getPublishedSchools, schoolStatusLabels } from "../../../features/schools/services/catalog";
export default function SchoolDirectory() {
  const [params, setParams] = useSearchParams();
  const search = params.get("recherche") ?? "";
  const rawProvince = params.get("province") ?? "";
  const province = provinces.some((item) => item.code === rawProvince)
    ? rawProvince
    : "";
  const rawStatus = params.get("statut") ?? "";
  const status = Object.hasOwn(schoolStatusLabels, rawStatus) ? rawStatus : "";
  const all = getPublishedSchools();
  const schools = getPublishedSchools({ search, province, status });
  const filtered = Boolean(search || province || status);
  function updateFilter(
    key: "recherche" | "province" | "statut",
    value: string,
  ) {
    setParams(
      (previous) => {
        const next = new URLSearchParams(previous);
        if (value) next.set(key, value);
        else next.delete(key);
        return next;
      },
      { replace: true, preventScrollReset: true },
    );
  }
  function resetFilters() {
    setParams({}, { replace: true, preventScrollReset: true });
  }
  return (
      <section id="etablissements" className="activities-section" aria-labelledby="establishments-title">
        <p className="eyebrow">04 — Écoles partenaires</p>
        <h2 id="establishments-title">Les actions, établissement par établissement.</h2>
        <p className="activities-lead">Les fiches validées présentent le contexte, les besoins et l’avancement de chaque établissement. Elles permettent de suivre les interventions et leurs résultats documentés.</p>
      <SchoolFilters
        search={search}
        province={province}
        status={status}
        onChange={updateFilter}
        onReset={resetFilters}
      />
      <p
        className="school-results-count"
        role="status"
        aria-live="polite"
        aria-atomic="true"
      >
        {all.length
          ? `${schools.length} ${schools.length > 1 ? "écoles correspondent" : "école correspond"} à votre recherche`
          : "Les informations des écoles seront publiées après validation."}
      </p>
      <div id="school-results">
        {schools.length ? (
          <div className="school-grid">
            {schools.map((school) => (
              <SchoolCard key={school.id} school={school} />
            ))}
          </div>
        ) : (
          <SchoolEmptyState
            filtered={Boolean(all.length && filtered)}
            onReset={resetFilters}
          />
        )}
      </div>
      </section>
  );
}
