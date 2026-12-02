import { Suspense, lazy, useEffect, useState } from "react";

const Portfolio = lazy(() => import("./Portfolio"));
const AdminPanel = lazy(() => import("./admin/AdminPanel"));

function isAdminLocation() {
  const path = window.location.pathname.replace(/\/+$/, "");
  const hash = window.location.hash;
  return path === "/admin" || hash === "#admin" || hash === "#/admin";
}

function PageFallback() {
  return (
    <div
      style={{
        minHeight: "100vh",
        display: "grid",
        placeItems: "center",
        background: "#fff",
        color: "#666",
        font: "15px/1.6 Inter, system-ui, sans-serif",
      }}
    >
      Loading...
    </div>
  );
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

  return (
    <Suspense fallback={<PageFallback />}>
      {isAdmin ? <AdminPanel onNavigateHome={navigateHome} /> : <Portfolio />}
    </Suspense>
  );
}

export default App;
