import { narrativePhotos } from "./photos";
export default function PhotoCredits() {
  return (
    <section
      id="credits-photos"
      className="photo-credits container"
      aria-labelledby="photo-credits-title"
    >
      <p className="eyebrow">Les images du récit</p>
      <h2 id="photo-credits-title">Photographies & crédits</h2>
      <p>
        Ces photos illustrent la démarche. Elles ne montrent ni les équipes ni
        les écoles de LabCongo. Seul le cadrage s’adapte à l’écran : les images
        ne sont pas retouchées.
      </p>
      <ul>
        {Object.entries(narrativePhotos).map(([key, photo]) => (
          <li key={key}>
            <strong>{photo.caption}</strong>
            <span>{photo.author}</span>
            {photo.source ? (
              <a href={photo.source} target="_blank" rel="noreferrer">
                Voir la photographie d’origine ↗
              </a>
            ) : (
              <span>
                Fichier fourni avec le projet · provenance à confirmer
              </span>
            )}
            {photo.licenseUrl ? (
              <a href={photo.licenseUrl} target="_blank" rel="noreferrer">
                {photo.license} · format adapté au web
              </a>
            ) : (
              <span>
                {photo.license ??
                  "Crédit et droits à confirmer avant publication"}
              </span>
            )}
          </li>
        ))}
      </ul>
    </section>
  );
}
