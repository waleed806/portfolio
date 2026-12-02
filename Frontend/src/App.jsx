import { useEffect, useState } from "react";
import AdminPanel from "./admin/AdminPanel";
import Portfolio from "./Portfolio";

function isAdminLocation() {
  const path = window.location.pathname.replace(/\/+$/, "");
  const hash = window.location.hash;
  return path === "/admin" || hash === "#admin" || hash === "#/admin";
}

function App() {
  const [isAdmin, setIsAdmin] = useState(isAdminLocation);

  useEffect(() => {
    const onRouteChange = () => setIsAdmin(isAdminLocation());
    window.addEventListener("popstate", onRouteChange);
    window.addEventListener("hashchange", onRouteChange);
    return () => {
      window.removeEventListener("popstate", onRouteChange);
      window.removeEventListener("hashchange", onRouteChange);
    };
  }, []);

  const navigateHome = () => {
    window.history.pushState({}, "", "/");
    setIsAdmin(false);
  };

  return isAdmin ? <AdminPanel onNavigateHome={navigateHome} /> : <Portfolio />;
}

export default App;
