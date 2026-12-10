import type { ReactNode } from "react";
import { Helmet } from "react-helmet-async";
export default function PageIntro({
  title,
  eyebrow,
  description,
  children,
  className = "",
}: {
  title: string;
  eyebrow: string;
  description: string;
  children?: ReactNode;
  className?: string;
}) {
  return (
    <header className={`page-intro container${className ? ` ${className}` : ""}`}>
      <Helmet>
        <title>{`${title} — LabCongo`}</title>
        <meta name="description" content={description} />
      </Helmet>
      <p className="eyebrow">{eyebrow}</p>
      <h1>{title}</h1>
      <p className="page-intro-description">{description}</p>
      {children}
    </header>
  );
}
