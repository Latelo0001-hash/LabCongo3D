import { NavLink, useLocation } from "react-router-dom";
import { navigation } from "../../data/navigation";

export default function Navigation() {
  const { pathname } = useLocation();
  return (
    <nav aria-label="Navigation principale" className="desktop-nav">
      {navigation.filter((item) => item.to !== "/nous-soutenir").map((item) => (
        <NavLink key={item.to} to={item.to} end={item.to === "/"} className={({ isActive }) => isActive || item.also?.includes(pathname) ? "active" : undefined}>{item.label}</NavLink>
      ))}
    </nav>
  );
}
