import React, { useEffect, useRef, useState } from "react";
import { Link, useLocation, useNavigate } from "react-router-dom";
import { clearUser, loadUser, syncUserFromSession } from "../../api/users";
import { colors } from "../../assets/palette";
import { fonts, fontWeights, fontSizes, letterSpacing } from "../../assets/fonts";

const NAV_LINKS = [
  { label: "Gallery", to: "/gallery" },
  { label: "Blueprints", to: "/blueprints" },
  { label: "Scan", to: "/scan" },
];

const NAV_HEIGHT = "56px";
const NAV_PADDING_DESKTOP = "0 40px";
const NAV_PADDING_MOBILE = "0 16px";
const BTN_RADIUS = "30px";
const TRANSITION_FAST = "150ms ease";

const CSS_ID = "recraft-navbar-responsive";

function injectResponsiveCSS() {
  if (document.getElementById(CSS_ID)) return;

  const style = document.createElement("style");
  style.id = CSS_ID;
  style.textContent = `
    .rc-navbar .rc-hamburger { display: none; }
    .rc-navbar .rc-nav-links { display: flex !important; }

    @media (max-width: 768px) {
      .rc-navbar .rc-nav-inner { padding: ${NAV_PADDING_MOBILE} !important; }
      .rc-navbar .rc-nav-links {
        position: absolute;
        top: ${NAV_HEIGHT};
        left: 0;
        right: 0;
        flex-direction: column;
        background: #fff;
        border-bottom: 0.5px solid #d4ede1;
        padding: 8px 16px;
        gap: 4px;
        box-shadow: 0 4px 12px rgba(0, 0, 0, 0.1);
      }
      .rc-navbar .rc-nav-links.rc-nav-links--closed {
        display: none !important;
      }
      .rc-navbar .rc-user-dropdown {
        display: none !important;
      }
    }

    @media (max-width: 640px) {
      .rc-navbar .rc-hamburger { display: flex !important; }
    }
  `;
  document.head.appendChild(style);
}

function UserDropdown({ user, onSignOut }) {
  const [open, setOpen] = useState(false);
  const ref = useRef(null);

  useEffect(() => {
    const handleClickOutside = (event) => {
      if (ref.current && !ref.current.contains(event.target)) {
        setOpen(false);
      }
    };
    document.addEventListener("mousedown", handleClickOutside);
    return () => document.removeEventListener("mousedown", handleClickOutside);
  }, []);

  const level = Math.max(1, Math.floor((user.ecoPoints || 0) / 100) + 1);
  const initials = user.initials || user.name?.split(" ").map((n) => n[0]).join("").toUpperCase() || "U";

  return (
    <div style={styles.dropdownWrap} ref={ref} className="rc-user-dropdown">
      <button
        type="button"
        style={styles.dropdownTrigger}
        onClick={() => setOpen(!open)}
        aria-label="Open user menu"
        aria-expanded={open}
      >
        <span style={styles.avatar}>{initials}</span>
        <div style={styles.userInfo}>
          <span style={styles.userName}>{user.name}</span>
          <span style={styles.levelBadge}>Lvl {level}</span>
        </div>
        <span style={{ ...styles.chevron, transform: open ? "rotate(180deg)" : "rotate(0deg)" }}>▾</span>
      </button>

      {open && (
        <div style={styles.dropdownMenu}>
          <Link to="/profile" style={styles.dropdownItem} onClick={() => setOpen(false)}>
            <span style={styles.itemIcon}>👤</span>
            My Profile
          </Link>
          <Link to="/settings" style={styles.dropdownItem} onClick={() => setOpen(false)}>
            <span style={styles.itemIcon}>⚙️</span>
            Settings
          </Link>
          <div style={styles.dropdownDivider} />
          <button
            type="button"
            style={styles.dropdownItemDanger}
            onClick={() => {
              setOpen(false);
              onSignOut();
            }}
          >
            <span style={styles.itemIcon}>🚪</span>
            Sign Out
          </button>
        </div>
      )}
    </div>
  );
}

function NavBar() {
  const [user, setUser] = useState(() => loadUser());
  const [menuOpen, setMenuOpen] = useState(false);
  const location = useLocation();
  const navigate = useNavigate();

  useEffect(() => {
    injectResponsiveCSS();
  }, []);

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

  useEffect(() => {
    setMenuOpen(false);
  }, [location.pathname]);

  const handleSignOut = async () => {
    await clearUser();
    setUser(null);
    navigate("/");
  };

  const isActive = (path) => location.pathname === path;

  return (
    <header style={styles.navWrap} className="rc-navbar">
      <div style={styles.navInner} className="rc-nav-inner">
        <Link to="/" style={styles.brand} aria-label="ReCraft Home">
          Re<span style={styles.brandAccent}>Craft</span>
        </Link>

        <button
          type="button"
          style={styles.hamburger}
          className="rc-hamburger"
          onClick={() => setMenuOpen(!menuOpen)}
          aria-label="Toggle navigation menu"
          aria-expanded={menuOpen}
        >
          <span style={styles.hamburgerLine} />
          <span style={styles.hamburgerLine} />
          <span style={styles.hamburgerLine} />
        </button>

        <nav
          style={styles.navLinks}
          className={`rc-nav-links ${menuOpen ? "" : "rc-nav-links--closed"}`}
        >
          {NAV_LINKS.map((link) => (
            <Link
              key={link.to}
              to={link.to}
              style={{
                ...styles.navLink,
                ...(isActive(link.to) ? styles.navLinkActive : {}),
              }}
              onMouseEnter={(e) => {
                if (!isActive(link.to)) {
                  e.currentTarget.style.color = colors.primary;
                }
              }}
              onMouseLeave={(e) => {
                if (!isActive(link.to)) {
                  e.currentTarget.style.color = "#444";
                }
              }}
            >
              {link.label}
            </Link>
          ))}
        </nav>

        {user ? (
          <UserDropdown user={user} onSignOut={handleSignOut} />
        ) : (
          <div style={styles.authActions}>
            <Link
              to="/auth"
              style={styles.loginBtn}
              onMouseEnter={(e) => (e.currentTarget.style.background = "#f0f0f0")}
              onMouseLeave={(e) => (e.currentTarget.style.background = "transparent")}
            >
              Log In
            </Link>
            <Link
              to="/auth"
              style={styles.signupBtn}
              onMouseEnter={(e) => (e.currentTarget.style.background = "#e08f2e")}
              onMouseLeave={(e) => (e.currentTarget.style.background = "#f5a23c")}
            >
              Sign Up Free
            </Link>
          </div>
        )}
      </div>
    </header>
  );
}

const styles = {
  navWrap: {
    height: NAV_HEIGHT,
    background: "#fff",
    borderBottom: "0.5px solid #d4ede1",
    position: "sticky",
    top: 0,
    zIndex: 100,
  },
  navInner: {
    maxWidth: "1200px",
    margin: "0 auto",
    height: "100%",
    display: "flex",
    alignItems: "center",
    justifyContent: "space-between",
    padding: NAV_PADDING_DESKTOP,
  },
  brand: {
    textDecoration: "none",
    fontSize: "18px",
    fontWeight: fontWeights.extrabold,
    color: "#1a1a1a",
    letterSpacing: letterSpacing.tight,
    fontFamily: fonts.primary,
    flexShrink: 0,
  },
  brandAccent: {
    color: "#0F6E56",
  },
  hamburger: {
    flexDirection: "column",
    justifyContent: "center",
    alignItems: "center",
    gap: "4px",
    background: "none",
    border: "none",
    cursor: "pointer",
    padding: "8px",
    borderRadius: "8px",
  },
  hamburgerLine: {
    display: "block",
    width: "20px",
    height: "2px",
    background: "#1a1a1a",
    borderRadius: "1px",
    transition: `transform ${TRANSITION_FAST}`,
  },
  navLinks: {
    display: "flex",
    alignItems: "center",
    gap: "28px",
  },
  navLink: {
    textDecoration: "none",
    color: "#444",
    fontSize: fontSizes.sm,
    fontWeight: fontWeights.medium,
    fontFamily: fonts.primary,
    transition: `color ${TRANSITION_FAST}`,
  },
  navLinkActive: {
    color: colors.primary,
    fontWeight: fontWeights.semibold,
  },
  authActions: {
    display: "flex",
    alignItems: "center",
    gap: "10px",
    flexShrink: 0,
  },
  loginBtn: {
    textDecoration: "none",
    borderRadius: BTN_RADIUS,
    padding: "7px 16px",
    fontSize: "12px",
    fontWeight: fontWeights.semibold,
    border: "1.5px solid #1a1a1a",
    background: "transparent",
    color: "#1a1a1a",
    fontFamily: fonts.primary,
    cursor: "pointer",
    transition: `background ${TRANSITION_FAST}`,
    whiteSpace: "nowrap",
  },
  signupBtn: {
    textDecoration: "none",
    borderRadius: BTN_RADIUS,
    padding: "7px 16px",
    fontSize: "12px",
    fontWeight: fontWeights.semibold,
    background: "#f5a23c",
    color: "#fff",
    border: "none",
    fontFamily: fonts.primary,
    cursor: "pointer",
    transition: `background ${TRANSITION_FAST}`,
    whiteSpace: "nowrap",
  },
  dropdownWrap: {
    position: "relative",
  },
  dropdownTrigger: {
    display: "flex",
    alignItems: "center",
    gap: "0.5rem",
    background: "transparent",
    border: `1px solid ${colors.border}`,
    borderRadius: "999px",
    padding: "0.25rem 0.75rem 0.25rem 0.25rem",
    cursor: "pointer",
    transition: `all ${TRANSITION_FAST}`,
    fontFamily: fonts.primary,
  },
  avatar: {
    width: "2rem",
    height: "2rem",
    borderRadius: "50%",
    background: "linear-gradient(145deg, #61bf8f 0%, #2f7a57 100%)",
    color: "#fff",
    fontSize: fontSizes.xs,
    fontWeight: fontWeights.bold,
    display: "flex",
    alignItems: "center",
    justifyContent: "center",
    flexShrink: 0,
  },
  userInfo: {
    display: "flex",
    flexDirection: "column",
    alignItems: "flex-start",
    lineHeight: 1.2,
  },
  userName: {
    fontSize: fontSizes.sm,
    fontWeight: fontWeights.semibold,
    color: "#1a1a1a",
  },
  levelBadge: {
    fontSize: fontSizes.xxs,
    fontWeight: fontWeights.bold,
    color: colors.primary,
  },
  chevron: {
    fontSize: "0.7rem",
    color: colors.textMuted,
    transition: `transform ${TRANSITION_FAST}`,
    marginLeft: "0.25rem",
  },
  dropdownMenu: {
    position: "absolute",
    top: "calc(100% + 0.5rem)",
    right: 0,
    width: "12rem",
    background: colors.card,
    border: `1px solid ${colors.border}`,
    borderRadius: "0.75rem",
    boxShadow: "0 0.5rem 1.5rem rgba(0, 0, 0, 0.12)",
    padding: "0.375rem",
    zIndex: 200,
  },
  dropdownItem: {
    display: "flex",
    alignItems: "center",
    gap: "0.5rem",
    padding: "0.625rem 0.75rem",
    textDecoration: "none",
    color: colors.textDark,
    fontSize: fontSizes.sm,
    fontWeight: fontWeights.medium,
    fontFamily: fonts.primary,
    borderRadius: "0.5rem",
    transition: `background ${TRANSITION_FAST}`,
  },
  dropdownItemDanger: {
    display: "flex",
    alignItems: "center",
    gap: "0.5rem",
    width: "100%",
    padding: "0.625rem 0.75rem",
    background: "transparent",
    border: "none",
    color: colors.error,
    fontSize: fontSizes.sm,
    fontWeight: fontWeights.medium,
    fontFamily: fonts.primary,
    borderRadius: "0.5rem",
    cursor: "pointer",
    textAlign: "left",
    transition: `background ${TRANSITION_FAST}`,
  },
  dropdownDivider: {
    height: "1px",
    background: colors.borderLight,
    margin: "0.25rem 0",
  },
  itemIcon: {
    fontSize: fontSizes.base,
    width: "1.25rem",
    textAlign: "center",
  },
};

export default NavBar;
