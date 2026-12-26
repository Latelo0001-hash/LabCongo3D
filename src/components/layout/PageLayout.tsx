import { Outlet, useLocation } from "react-router-dom";
import Header from "./Header";
import Footer from "./Footer";
import ScrollToTop from "../common/ScrollToTop";
import BackToTop from "../common/BackToTop";
import ScrollProgress from "../animations/ScrollProgress";
import EditorialNavigation from "../common/EditorialNavigation";
import ReferenceMotion from "../animations/ReferenceMotion";
import "../../styles/reference-theme.css";
import "../../styles/site-motion.css";
import "../../styles/reference-completion.css";
import "../../styles/section-buttons.css";
import "../../styles/link-interactions.css";
export default function PageLayout() {
  const { pathname } = useLocation();
  const immersive = pathname === "/";
  return (
    <>
      <a className="skip-link" href="#main">Aller au contenu</a>
      <ScrollToTop />
      <ReferenceMotion />
      {!immersive && <ScrollProgress />}
      <Header immersive={immersive} />
      <main id="main" className={!immersive && pathname !== "/experience" ? "public-content indran-public" : undefined} tabIndex={-1}><Outlet /><EditorialNavigation /></main>
      <Footer />
      <BackToTop />
    </>
  );
}
