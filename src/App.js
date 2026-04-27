import React, { useEffect, useState } from "react";
import { Link, Navigate, Route, Routes, useLocation, useNavigate } from "react-router-dom";
import HomePage from "./pages/home/HomePage";
import BlueprintsPage from "./pages/blueprints/BlueprintsPage";
import BlueprintDetailPage from "./pages/blueprint/BlueprintDetailPage";
import ScanPage from "./pages/scan/ScanPage";
import GalleryPage from "./pages/gallery/GalleryPage";
import GalleryPostPage from "./pages/gallery-post/GalleryPostPage";
import AuthPage from "./pages/auth/AuthPage";
import ProfilePage from "./pages/profile/ProfilePage";
import SettingsPage from "./pages/settings/SettingsPage";
import { clearUser, loadUser, syncUserFromSession } from "./api/users";
import { colors } from "./assets/palette";
import { fonts, fontWeights } from "./assets/fonts";

function NavBar() {
  const [user, setUser] = useState(() => loadUser());
  const location = useLocation();
  const navigate = useNavigate();

  useEffect(() => {
    let mounted = true;

    const syncUser = async () => {
      const resolvedUser = await syncUserFromSession();
      if (mounted) {
        setUser(resolvedUser);
      }
    };

    syncUser();

    return () => {
      mounted = false;
    };
  }, [location.pathname]);

  useEffect(() => {
    const onStorage = () => setUser(loadUser());
    window.addEventListener("storage", onStorage);
    return () => window.removeEventListener("storage", onStorage);
  }, []);

  const handleSignOut = async () => {
    await clearUser();
    setUser(null);
    navigate("/");
  };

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

      {user ? (
        <div style={styles.authActions}>
          <Link to="/profile" style={styles.profileBtn}>
            Profile
          </Link>
          <button type="button" style={styles.signOutBtn} onClick={handleSignOut}>
            Sign Out
          </button>
        </div>
      ) : (
        <Link to="/auth" style={styles.signInBtn}>
          Sign In
        </Link>
      )}
    </header>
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
        <Route path="/gallery" element={<GalleryPage />} />
        <Route path="/gallery/:id" element={<GalleryPostPage />} />
        <Route path="/auth" element={<AuthPage />} />
        <Route path="/profile" element={<ProfilePage />} />
        <Route path="/settings" element={<SettingsPage />} />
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
  authActions: {
    display: "flex",
    alignItems: "center",
    gap: "8px"
  },
  profileBtn: {
    textDecoration: "none",
    borderRadius: "8px",
    padding: "8px 14px",
    fontSize: "12px",
    fontWeight: fontWeights.bold,
    border: `1px solid ${colors.border}`,
    background: colors.card,
    color: colors.textDark,
    fontFamily: fonts.primary
  },
  signOutBtn: {
    border: `1px solid ${colors.border}`,
    borderRadius: "8px",
    padding: "8px 14px",
    fontSize: "12px",
    fontWeight: fontWeights.bold,
    background: colors.backgroundLight,
    color: colors.textDark,
    fontFamily: fonts.primary,
    cursor: "pointer"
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
  }
};

export default App;
