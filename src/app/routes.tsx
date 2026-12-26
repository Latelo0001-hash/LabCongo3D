import { lazy, Suspense } from "react";
import { createBrowserRouter, Navigate, useLocation } from "react-router-dom";
import type { ReactNode } from "react";
import PageLayout from "../components/layout/PageLayout";
import Loader from "../components/common/Loader";
import PageReady from "../components/common/PageReady";
const Experience = lazy(() => import("../pages/Experience/Experience"));
const Home = lazy(() => import("../pages/Home/Home"));
const NotFound = lazy(() => import("../pages/NotFound/NotFound"));
const MemberProfile = lazy(() => import("../pages/Team/MemberProfile"));
const About = lazy(() => import("../pages/About/About"));
const Science = lazy(() => import("../pages/Science/Science"));
const Impact = lazy(() => import("../pages/Impact/Impact"));
const Pilot = lazy(() => import("../pages/Pilot/Pilot"));
const Information = lazy(() => import("../pages/Information/Information"));
const Process = lazy(() => import("../pages/Process/Process"));
const Schools = lazy(() => import("../pages/Schools/Schools"));
const SchoolDetails = lazy(() => import("../pages/Schools/SchoolDetails"));
const ProjectDetails = lazy(() => import("../pages/Projects/ProjectDetails"));
const Equipment = lazy(() => import("../pages/Equipment/Equipment"));
const EquipmentDetails = lazy(
  () => import("../pages/Equipment/EquipmentDetails"),
);
const Donate = lazy(() => import("../pages/Donate/Donate"));
const Article = lazy(() => import("../pages/News/Article"));
const Contact = lazy(() => import("../pages/Contact/Contact"));
const deferred = (node: ReactNode) => (
  <Suspense fallback={<Loader />}>
    {node}
    <PageReady />
  </Suspense>
);
function LegacyProcess() {
  const { hash, search } = useLocation();
  const pilotAnchors = ["#diagnostic", "#diagnostic-title", "#diagnostic-challenges", "#projet-pilote", "#projet-integre", "#perennisation", "#evaluation"];
  if (pilotAnchors.includes(hash)) return <Navigate to={`/projet-pilote${search}${hash.startsWith("#diagnostic") ? "#diagnostic" : `#phase-${hash.slice(1)}`}`} replace />;
  const aliases: Record<string, string> = { "#material-journey": "#parcours", "#collecte": "#mobiliser", "#preparation": "#preparer", "#transport": "#acheminer", "#installation": "#installer" };
  return <Navigate to={`/notre-approche${search}${aliases[hash] ?? hash}`} replace />;
}
function LegacyActivities() {
  const { search, hash } = useLocation();
  const impactAnchors: Record<string, string> = { "#realisations": "#projets-realises", "#activites-en-images": "#stories", "#avant-apres": "#avant-apres" };
  const schoolAnchors: Record<string, string> = { "#activites": "#equiper", "#school-results": "#ecoles" };
  return <Navigate to={`${impactAnchors[hash] ? "/impact" : "/labcongo-dans-les-ecoles"}${search}${impactAnchors[hash] ?? schoolAnchors[hash] ?? hash}`} replace />;
}
function LegacyVision() {
  const { search, hash } = useLocation();
  return <Navigate to={`${hash === "#experience" ? "/impact" : "/notre-vision"}${search}${hash === "#experience" ? "#dialyse" : hash}`} replace />;
}
function LegacySupport() {
  const { hash, search } = useLocation();
  return <Navigate to={`/nous-soutenir${search}${hash}`} replace />;
}
function RelocatedPage({ to, anchor }: { to: string; anchor: string }) {
  const { hash, search } = useLocation();
  const destinationHash = to === "/" ? anchor : to === "/activites-realisations" && hash !== "#avant-apres" ? anchor : hash || anchor;
  return <Navigate to={`${to}${search}${destinationHash}`} replace />;
}
export const router = createBrowserRouter([
  {
    element: <PageLayout />,
    children: [
      { index: true, element: deferred(<Home />) },
      { path: "experience", element: deferred(<Experience />) },
      { path: "notre-vision", element: deferred(<About />) },
      { path: "a-propos", element: <LegacyVision /> },
      { path: "labcongo-dans-les-ecoles", element: deferred(<Schools />) },
      { path: "sciences-jeunes", element: deferred(<Science />) },
      { path: "equipe/:slug", element: deferred(<MemberProfile />) },
      { path: "mission", element: <Navigate to="/notre-vision#mission" replace /> },
      { path: "notre-demarche", element: <LegacyProcess /> },
      { path: "notre-approche", element: deferred(<Process />) },
      { path: "projet-pilote", element: deferred(<Pilot />) },
      { path: "activites-realisations", element: <LegacyActivities /> },
      { path: "ecoles", element: <LegacyActivities /> },
      { path: "ecoles/:slug", element: deferred(<SchoolDetails />) },
      { path: "projets", element: <RelocatedPage to="/impact" anchor="#projets-realises" /> },
      {
        path: "realisations",
        element: <RelocatedPage to="/impact" anchor="#projets-realises" />,
      },
      { path: "projets/:slug", element: deferred(<ProjectDetails />) },
      { path: "equipements", element: deferred(<Equipment />) },
      { path: "equipements/:slug", element: deferred(<EquipmentDetails />) },
      { path: "impact", element: deferred(<Impact />) },
      { path: "partenaires", element: <RelocatedPage to="/nous-soutenir" anchor="#partenaires" /> },
      { path: "faire-un-don", element: <LegacySupport /> },
      { path: "nous-soutenir", element: deferred(<Donate />) },
      { path: "confidentialite", element: deferred(<Information privacy />) },
      { path: "mentions-legales", element: deferred(<Information />) },
      { path: "actualites", element: <RelocatedPage to="/impact" anchor="#actualites" /> },
      { path: "actualites/:slug", element: deferred(<Article />) },
      { path: "contact", element: deferred(<Contact />) },
      { path: "*", element: deferred(<NotFound />) },
    ],
  },
]);
