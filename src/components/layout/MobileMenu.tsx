import { useEffect, useLayoutEffect, useRef } from "react";
import { NavLink, useLocation } from "react-router-dom";
import { X, ChevronRight, ArrowUpRight } from "lucide-react";
import { navigation } from "../../data/navigation";
import { useNavigation } from "../../features/navigation";
export default function MobileMenu() {
  const dialog = useRef<HTMLDialogElement>(null);
  const { open, setOpen } = useNavigation();
  const { pathname } = useLocation();
  useEffect(() => {
    setOpen(false);
  }, [pathname, setOpen]);
  useLayoutEffect(() => {
    const el = dialog.current;
    if (!el) return;
    if (!open) {
      el.close();
      el.style.removeProperty("--menu-top");
      return;
    }
    el.showModal();
    // Garder le centrage initial lorsque les barres du navigateur changent de taille.
    const centeredTop = (window.innerHeight - el.getBoundingClientRect().height) / 2;
    el.style.setProperty("--menu-top", `${Math.max(12, centeredTop)}px`);
  }, [open]);
  return (
    <dialog
      ref={dialog}
      id="mobile-navigation"
      className="mobile-menu"
      aria-label="Menu principal"
      data-lenis-prevent
      onCancel={() => setOpen(false)}
      onClose={(event) => {
        // Un événement close peut arriver après une réouverture rapide.
        if (!event.currentTarget.open) setOpen(false);
      }}
    >
      <div className="menu-header">
        <h2>Menu</h2>
        <button type="button" onClick={() => setOpen(false)} aria-label="Fermer le menu" autoFocus>
          <X aria-hidden="true" />
        </button>
      </div>
      <nav aria-label="Toutes les rubriques">
        {[
          { title: "Le projet", paths: ["/", "/notre-vision"] },
          { title: "Nos actions", paths: ["/labcongo-dans-les-ecoles", "/sciences-jeunes", "/impact"] },
          { title: "Participer", paths: ["/nous-soutenir", "/contact"] },
        ].map(group => <div className="mobile-link-group" key={group.title}><p className="mobile-group-title">{group.title}</p>{group.paths.map(path => {
          const item = navigation.find(link => link.to === path)!;
          if (item.to === "/nous-soutenir") return <NavLink key={item.to} to={item.to} className="mobile-support-link" onClick={() => setOpen(false)}>Nous soutenir <ArrowUpRight size={18} aria-hidden="true" /></NavLink>;
          return <NavLink key={item.to} to={item.to} end={item.to === "/"} className={({ isActive }) => isActive || item.also?.includes(pathname) ? "active" : undefined} onClick={() => setOpen(false)}><span>{item.to === "/contact" ? "Nous contacter" : item.label}</span><ChevronRight size={17} aria-hidden="true" /></NavLink>;
        })}</div>)}
      </nav>
    </dialog>
  );
}
