import { Helmet } from "react-helmet-async";
import { Link } from "react-router-dom";
import PageIntro from "../../components/common/PageIntro";
import { site } from "../../config/site";
export default function Information({ privacy = false }: { privacy?: boolean }) {
  return <>
    <Helmet><meta name="robots" content="noindex" /></Helmet>
    <PageIntro eyebrow="Informations" title={privacy ? "Politique de confidentialité" : "Mentions légales"} description={privacy ? "Ce que deviennent les informations que vous confiez à LabCongo." : "Qui publie le site, qui l’héberge, et d’où viennent certains contenus."} />
    <div className="container editorial-page information-page">
      {/* Texte vérifié le 15 décembre 2026 sur le fonctionnement réel du site : aucun cookie, aucun stockage dans le
          navigateur, aucune mesure d'audience ; polices, images, vidéos et carte servies par le site ; formulaires qui
          préparent un e-mail sans rien envoyer ni enregistrer. À revoir si l'un de ces points change. */}
      {privacy ? <>
        <p className="information-updated">Mise à jour : 15 décembre 2026.</p>
        <section><h2>Pas de cookies, pas de suivi.</h2><p>Le site ne dépose aucun cookie et ne mesure pas votre navigation. Il n’utilise aucun service de statistiques ni de publicité. Les polices, les images, les vidéos et la carte sont fournies par le site lui-même.</p></section>
        <section><h2>Les formulaires préparent un e-mail.</h2><p>Quand vous remplissez un formulaire, le site n’envoie et n’enregistre rien. Il prépare un brouillon d’e-mail : vous le relisez, puis vous l’envoyez vous-même depuis votre messagerie. Si vous quittez la page, votre saisie disparaît.</p><p>Selon le formulaire, le message peut contenir votre nom, votre e-mail, votre téléphone, votre organisation, votre ville, et des informations sur le matériel, l’école ou le soutien que vous proposez. Vous choisissez ce que vous écrivez.</p></section>
        <section><h2>Ce que LabCongo fait de votre message.</h2><p>LabCongo utilise vos coordonnées uniquement pour vous répondre et suivre votre demande. Elles ne sont pas transmises à d’autres personnes sans votre accord.</p><p>Comme le message part de votre propre messagerie, les conditions de votre fournisseur s’appliquent aussi.</p></section>
        <section><h2>L’hébergement du site.</h2><p>Comme pour tout site, l’hébergeur peut enregistrer des données techniques de connexion, comme l’adresse IP, la date et les pages consultées, pour assurer la sécurité du service.</p></section>
        <section><h2>Les liens vers d’autres sites.</h2><p>Certaines pages renvoient vers d’autres sites, par exemple pour citer une source statistique ou l’auteur d’une photo. Ces sites ont leurs propres règles de confidentialité.</p></section>
        <section><h2>Vos droits.</h2><p>Vous pouvez demander à consulter, corriger ou supprimer les informations que vous avez envoyées à LabCongo. Écrivez à <a href={`mailto:${site.email}`}>{site.email}</a>.</p></section>
      </> : <>
        {/* Identité et siège : statuts de l'ASBL (« LAB CONGO Statuts.docx FINAL 5 », articles 1 et 2). Hébergeur : WHC,
            fichier INSTRUCTIONS-HEBERGEMENT-WHC.txt. Crédits : docs/film-du-parcours.md, public/maps/README.md. */}
        <section><h2>Qui publie ce site.</h2><p>LabCongo (sigle LC) est une association sans but lucratif de droit congolais, régie par la loi n° 004/2001 du 20 juillet 2001.</p><p>Siège : 07, avenue Kauka, quartier Royal, commune de la Gombe, Kinshasa, République démocratique du Congo.</p><p>Contact : <a href={`mailto:${site.email}`}>{site.email}</a>.</p><p>Le numéro d’enregistrement et le nom du responsable de la publication seront ajoutés prochainement.</p></section>
        <section><h2>Qui héberge le site.</h2><p>Web Hosting Canada (WHC), Montréal, Québec, Canada : <a href="https://whc.ca" target="_blank" rel="noreferrer">whc.ca</a>.</p></section>
        <section><h2>Crédits.</h2><ul className="information-credits">
          <li><strong>Camion en 3D :</strong> « Scania truck » de PAndras, sur <a href="https://sketchfab.com/3d-models/scania-truck-59889032d0ad457c81d7e058c79eedf8" target="_blank" rel="noreferrer">Sketchfab</a>, licence <a href="https://creativecommons.org/licenses/by/4.0/deed.fr" target="_blank" rel="noreferrer">CC BY 4.0</a>. Modèle allégé, logo retiré.</li>
          <li><strong>Carte des provinces :</strong> geoBoundaries, © les contributeurs d’<a href="https://www.openstreetmap.org/copyright" target="_blank" rel="noreferrer">OpenStreetMap</a>, licence <a href="https://opendatacommons.org/licenses/odbl/1-0/" target="_blank" rel="noreferrer">ODbL 1.0</a>.</li>
          <li><strong>Vidéos du navire :</strong> Alexander Bobrov, sur <a href="https://www.pexels.com/video/aerial-footage-of-a-cargo-ship-at-sea-loaded-with-containers-2943126/" target="_blank" rel="noreferrer">Pexels</a>, et bellergy, sur <a href="https://pixabay.com/videos/container-ship-transport-logistics-23215/" target="_blank" rel="noreferrer">Pixabay</a>.</li>
          <li><strong>Photos de la page Expérience :</strong> auteurs et licences indiqués <Link to="/experience#credits-photos">en bas de cette page</Link>.</li>
        </ul></section>
      </>}
    </div>
  </>;
}
