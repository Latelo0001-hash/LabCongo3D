import { useEffect, useId, useRef, useState } from "react";
import type { FormEvent } from "react";
import { Link } from "react-router-dom";
import { ArrowUpRight, Mail } from "lucide-react";
import { site } from "../../config/site";

export default function SupportPledgeForm() {
  const id = useId();
  const [draft, setDraft] = useState<{ body: string; name: string; amount: number } | null>(null);
  const preview = useRef<HTMLDivElement>(null);
  useEffect(() => { if (draft) preview.current?.focus(); }, [draft]);

  function prepare(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();
    const data = new FormData(event.currentTarget);
    const name = String(data.get("name") ?? "").trim();
    const email = String(data.get("email") ?? "").trim();
    const phone = String(data.get("phone") ?? "").trim();
    const amount = Number(data.get("amount"));
    if (!name || !email || !Number.isFinite(amount) || amount < 1 || !Number.isInteger(amount)) return;
    const body = `Bonjour à l’équipe LabCongo,\n\nJe souhaite échanger sur un soutien financier de ${amount} USD au projet.\n\nNom : ${name}\nE-mail : ${email}\nTéléphone : ${phone || "Non renseigné"}\n\nMerci de m’indiquer les modalités de contribution.\n\n${name}`;
    setDraft({ body, name, amount });
  }

  return <div className="support-pledge">
    <form onSubmit={prepare} onChange={() => setDraft(null)} aria-label="Proposer un soutien financier">
      <div className="support-pledge-fields">
        <div><label htmlFor={`${id}-name`}>Nom complet <span aria-hidden="true">*</span></label><input id={`${id}-name`} name="name" autoComplete="name" placeholder="Votre nom" required maxLength={100} pattern=".*\S.*" /></div>
        <div><label htmlFor={`${id}-email`}>E-mail <span aria-hidden="true">*</span></label><input id={`${id}-email`} name="email" type="email" autoComplete="email" placeholder="Votre adresse e-mail" required maxLength={200} /></div>
        <div className="support-pledge-phone"><label htmlFor={`${id}-phone`}>Téléphone <small>(facultatif)</small></label><input id={`${id}-phone`} name="phone" type="tel" autoComplete="tel" placeholder="Votre numéro de téléphone" maxLength={40} /></div>
        <div className="support-pledge-amount"><label htmlFor={`${id}-amount`}>Soutien envisagé · USD <span aria-hidden="true">*</span></label><input id={`${id}-amount`} name="amount" type="number" inputMode="numeric" min="1" step="1" placeholder="Votre montant en USD" required /></div>
      </div>
      <label className="support-pledge-consent"><input type="checkbox" name="consent" required /><span>J’accepte d’être recontacté au sujet de ma proposition. <Link to="/confidentialite">Confidentialité</Link></span></label>
      <button className="button" type="submit">Proposer mon soutien <ArrowUpRight size={18} aria-hidden="true" /></button>
      <p className="support-pledge-note">Aucun paiement n’est effectué ici. Un e-mail sera préparé pour convenir des modalités avec l’équipe.</p>
    </form>
    {draft && <div className="support-pledge-preview" ref={preview} tabIndex={-1} role="status"><strong>Brouillon prêt · pas encore envoyé</strong><p>{draft.name}, votre proposition de {draft.amount} USD est prête à être envoyée à {site.email}.</p><a className="button" href={`mailto:${site.email}?subject=${encodeURIComponent("Proposition de soutien financier — LabCongo")}&body=${encodeURIComponent(draft.body)}`}><Mail size={18} aria-hidden="true" />Ouvrir ma messagerie</a></div>}
  </div>;
}
