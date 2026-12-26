import { ArrowUpRight, MapPin, School } from "lucide-react";
import { Link } from "react-router-dom";
import {
  getPublishedSchools,
  schoolPath,
} from "../../features/schools/services/catalog";
import type { Province } from "../../data/provinces";
import {
  isMiningProvince,
  nationalSecondaryStats,
  secondaryStatsByProvince,
} from "../../data/educationStatistics";
import ProvinceStatistics from "./ProvinceStatistics";
interface Props {
  province?: Province;
  collapsibleStats?: boolean;
}
export default function ProvinceDetails({ province, collapsibleStats = false }: Props) {
  const schools = getPublishedSchools({ province: province?.code });
  const stats = province
    ? secondaryStatsByProvince[province.code]
    : nationalSecondaryStats;
  return (
    <aside
      className="province-details"
      id="province-details"
      aria-labelledby="province-title"
    >
      <div className="province-detail-top">
        <MapPin size={20} strokeWidth={1.4} aria-hidden="true" />
        <span className="eyebrow">
          {province ? "Province sélectionnée" : "Le projet en RDC"}
        </span>
      </div>
      <div className="province-heading">
        <h3 id="province-title">
          {province?.name ?? "Un territoire, des possibilités."}
        </h3>
        {isMiningProvince(province?.code) && (
          <p className="province-badge">Province minière</p>
        )}
        <p>
          {province
            ? "République démocratique du Congo"
            : "Sélectionnez une province sur la carte ou dans la liste."}
        </p>
      </div>
      {stats && (collapsibleStats ? <details open className="province-statistics-disclosure"><summary>Contexte scolaire · 2023–2024</summary><ProvinceStatistics stats={stats} national={!province} /></details> : <ProvinceStatistics stats={stats} national={!province} />)}
      <div className="province-school-state">
        <School size={27} strokeWidth={1.2} aria-hidden="true" />
        <h4>Les écoles, au cœur du projet</h4>
        {schools.length ? (
          <>
            <p>
              {schools.length}{" "}
              {schools.length > 1
                ? "fiches d’écoles publiées"
                : "fiche d’école publiée"}
              {province ? " dans cette province" : " en RDC"}.
            </p>
            <ul className="province-school-links">
              {schools.slice(0, 3).map((school) => (
                <li key={school.id}>
                  <Link to={schoolPath(school)}>{school.name} ↗</Link>
                </li>
              ))}
            </ul>
          </>
        ) : (
          <>
            <p>
              {province
                ? "Les fiches des écoles de cette province seront ajoutées une fois leurs informations vérifiées."
                : "LabCongo veut équiper des écoles, en priorité dans les provinces minières."}
            </p>
            <span className="province-data-status">
              Informations sur les écoles à venir
            </span>
          </>
        )}
        {/* Pas de lien vers la liste tant qu'aucune fiche d'école n'est publiée : il mènerait à une zone vide. */}
        {schools.length > 0 && (
          <Link
            className="province-directory-link"
            to={
              province
                ? `/labcongo-dans-les-ecoles?province=${encodeURIComponent(province.code)}`
                : "/labcongo-dans-les-ecoles"
            }
          >
            {province
              ? "Voir les écoles de cette province"
              : "Consulter les écoles"}{" "}
            ↗
          </Link>
        )}
      </div>
      <Link to="/contact?objet=ecole" className="province-contact">
        Présenter une école <ArrowUpRight size={18} aria-hidden="true" />
      </Link>
      <p className="province-context">
        Une école à proposer ou un partenaire local à présenter ? Parlons de
        ses besoins.
      </p>
    </aside>
  );
}
