import React from "react";
import { Link, Navigate, Route, Routes, useLocation, useSearchParams } from "react-router-dom";
import PlaceholderPage from "./pages/common/PlaceholderPage";
import ScanPage from "./pages/scan/ScanPage";

function NavBar() {
  return (
    <header style={styles.navWrap}>
      <Link to="/" style={styles.brand}>
        ReCraft
      </Link>

      <nav style={styles.navLinks}>
        <Link to="/gallery" style={styles.navLink}>
          Gallery
        </Link>
        <Link to="/blueprints" style={styles.navLink}>
          Blueprints
        </Link>
        <Link to="/scan" style={styles.navLink}>
          How it Works
        </Link>
      </nav>

      <Link to="/auth" style={styles.signInBtn}>
        Sign In
      </Link>
    </header>
  );
}

function PageWithRoute({ title }) {
  const location = useLocation();

  return (
    <PlaceholderPage title={title} subtitle="This route is scaffolded and ready for phase-based implementation.">
      <p style={styles.routeText}>Current route: {location.pathname}</p>
    </PlaceholderPage>
  );
}

function BlueprintsPage() {
  const [params] = useSearchParams();
  const query = params.get("q") || "";

  return (
    <PlaceholderPage
      title="Find Your Next Creation"
      subtitle="Blueprint listing scaffold with query support from the Scan page."
    >
      <p style={styles.routeText}>Search query from scan: {query || "(none yet)"}</p>
    </PlaceholderPage>
  );
}

function App() {
  return (
    <div style={styles.appShell}>
      <NavBar />
      <Routes>
        <Route path="/" element={<PageWithRoute title="Home" />} />
        <Route path="/blueprints" element={<BlueprintsPage />} />
        <Route path="/blueprint/:id" element={<PageWithRoute title="Blueprint Detail" />} />
        <Route path="/scan" element={<ScanPage />} />
        <Route path="/gallery" element={<PageWithRoute title="Community Gallery" />} />
        <Route path="/gallery/:id" element={<PageWithRoute title="Gallery Story" />} />
        <Route path="/auth" element={<PageWithRoute title="Auth" />} />
        <Route path="/profile" element={<PageWithRoute title="Profile" />} />
        <Route path="/settings" element={<PageWithRoute title="Settings" />} />
        <Route path="*" element={<Navigate to="/" replace />} />
      </Routes>
    </div>
  );
}

const styles = {
  appShell: {
    minHeight: "100vh",
    background: "#eef5f1"
  },
  navWrap: {
    height: "58px",
    display: "flex",
    alignItems: "center",
    justifyContent: "space-between",
    padding: "0 8vw",
    background: "#f7faf8",
    borderBottom: "1px solid #dce8e1"
  },
  brand: {
    textDecoration: "none",
    color: "#1e6649",
    fontWeight: 800,
    fontSize: "24px"
  },
  navLinks: {
    display: "flex",
    gap: "24px"
  },
  navLink: {
    textDecoration: "none",
    color: "#30443a",
    fontSize: "13px",
    fontWeight: 700
  },
  signInBtn: {
    textDecoration: "none",
    borderRadius: "8px",
    padding: "8px 14px",
    fontSize: "12px",
    fontWeight: 700,
    background: "#2f7a57",
    color: "#ffffff"
  },
  routeText: {
    marginTop: "14px",
    color: "#42554b",
    fontSize: "14px"
  }
};

export default App;
