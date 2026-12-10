import { useSearchParams } from "react-router-dom";
import PageIntro from "../../components/common/PageIntro";
import ContactForm from "../../components/forms/ContactForm";
import { normalizeSubject } from "../../features/contact/message";
import { site } from "../../config/site";
export default function Contact() {
  const [params] = useSearchParams();
  const subject = normalizeSubject(params.get("objet"));
  return (
    <>
      <PageIntro
        eyebrow="Contact"
        title="Contactez l’équipe."
        description="Matériel, partenariat, expertise, école, information ou presse : choisissez l’objet de votre message."
      />
      <div className="container editorial-page">
        <section className="form-layout">
          <div>
            <p className="eyebrow">Commençons la conversation</p>
            <h2>Écrivez-nous.</h2>
            <p>
              Dites-nous qui vous êtes et ce que vous souhaitez : l’équipe
              pourra mieux vous répondre.
            </p>
            <a className="contact-email" href={`mailto:${site.email}`}>
              {site.email}
            </a>
            <div className="contact-note">
              <h3>Une école à présenter ?</h3>
              <p>
                Indiquez son nom, sa ville, ses niveaux d’enseignement et ses
                besoins. Présenter une école ouvre un échange, pas un engagement
                d’équipement.
              </p>
            </div>
          </div>
          <ContactForm subject={subject} />
        </section>
      </div>
    </>
  );
}
