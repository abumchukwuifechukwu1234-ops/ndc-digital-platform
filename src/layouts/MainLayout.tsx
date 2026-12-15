import { Outlet } from "react-router-dom";
import SiteHeader from "../components/SiteHeader";
import SiteFooter from "../components/SiteFooter";

export default function MainLayout() {
  return (
    <div className="application-shell">
      <SiteHeader />

      <div className="application-content">
        <Outlet />
      </div>

      <SiteFooter />
    </div>
  );
}