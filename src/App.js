import React from "react";
import { Link, Navigate, Route, Routes, useLocation } from "react-router-dom";
import PlaceholderPage from "./pages/common/PlaceholderPage";
import HomePage from "./pages/home/HomePage";
import BlueprintsPage from "./pages/blueprints/BlueprintsPage";
import BlueprintDetailPage from "./pages/blueprint/BlueprintDetailPage";
import ScanPage from "./pages/scan/ScanPage";
import { colors } from "./assets/palette";
import { fonts, fontWeights } from "./assets/fonts";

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
          Scan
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

function App() {
  return (
    <div style={styles.appShell}>
      <NavBar />
      <Routes>
        <Route path="/" element={<HomePage />} />
        <Route path="/blueprints" element={<BlueprintsPage />} />
        <Route path="/blueprint/:id" element={<BlueprintDetailPage />} />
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
    background: colors.background
  },
  navWrap: {
    height: "58px",
    display: "flex",
    alignItems: "center",
    justifyContent: "space-between",
    padding: "0 8vw",
    background: colors.backgroundLight,
    borderBottom: `1px solid ${colors.border}`
  },
  brand: {
    textDecoration: "none",
    color: colors.primaryDark,
    fontWeight: fontWeights.bold,
    fontSize: "24px",
    fontFamily: fonts.primary
  },
  navLinks: {
    display: "flex",
    gap: "24px"
  },
  navLink: {
    textDecoration: "none",
    color: colors.textDark,
    fontSize: "13px",
    fontWeight: fontWeights.bold,
    fontFamily: fonts.primary
  },
  signInBtn: {
    textDecoration: "none",
    borderRadius: "8px",
    padding: "8px 14px",
    fontSize: "12px",
    fontWeight: fontWeights.bold,
    background: colors.primary,
    color: colors.card,
    fontFamily: fonts.primary
  },
  routeText: {
    marginTop: "14px",
    color: colors.textMuted,
    fontSize: "14px"
  }
};

export default App;
