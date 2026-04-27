import React, { useMemo, useState } from "react";
import { Link } from "react-router-dom";
import { loadUser, saveUser } from "../../api/users";
import { colors } from "../../assets/palette";
import { fonts, fontSizes, fontWeights } from "../../assets/fonts";

const THEME_OPTIONS = [
  { id: "light", label: "Light", bg: "#eef5f1", accent: "#2f7a57" },
  { id: "sage", label: "Sage", bg: "#e9f2ec", accent: "#3c8a66" },
  { id: "dusk", label: "Dusk", bg: "#e8ebf5", accent: "#4663a3" },
  { id: "sepia", label: "Sepia", bg: "#f4ecdf", accent: "#9a6a3a" },
  { id: "dark", label: "Dark", bg: "#1f2523", accent: "#62c998" },
  { id: "midnight", label: "Midnight", bg: "#121725", accent: "#6fa1ff" }
];

function Toggle({ value, onChange }) {
  return (
    <button
      type="button"
      style={{
        ...styles.toggle,
        background: value ? colors.primary : colors.border
      }}
      onClick={() => onChange(!value)}
    >
      <span
        style={{
          ...styles.toggleKnob,
          left: value ? "23px" : "3px"
        }}
      />
    </button>
  );
}

function SettingsPage() {
  const user = loadUser();

  const [displayName, setDisplayName] = useState(user?.name || "");
  const [email, setEmail] = useState(user?.email || "");
  const [notifBlueprint, setNotifBlueprint] = useState(true);
  const [notifComment, setNotifComment] = useState(true);
  const [notifNewsletter, setNotifNewsletter] = useState(false);
  const [saved, setSaved] = useState(false);
  const [themeId, setThemeId] = useState(localStorage.getItem("recraft.theme") || "light");

  const isDarkMode = useMemo(() => themeId === "dark" || themeId === "midnight", [themeId]);

  const applyTheme = (nextTheme) => {
    setThemeId(nextTheme);
    localStorage.setItem("recraft.theme", nextTheme);
  };

  const handleToggleDark = (enabled) => {
    if (enabled) {
      applyTheme("dark");
    } else if (themeId === "dark" || themeId === "midnight") {
      applyTheme("light");
    }
  };

  const handleSave = async () => {
    if (displayName && email) {
      await saveUser({ name: displayName, email });
    }
    setSaved(true);
    setTimeout(() => setSaved(false), 1800);
  };

  return (
    <main style={styles.page}>
      <nav style={styles.breadcrumb}>
        <Link to="/" style={styles.breadcrumbLink}>Home</Link>
        <span style={styles.breadcrumbSep}>›</span>
        <Link to="/profile" style={styles.breadcrumbLink}>Profile</Link>
        <span style={styles.breadcrumbSep}>›</span>
        <span style={styles.breadcrumbCurrent}>Settings</span>
      </nav>

      <section style={styles.content}>
        <h1 style={styles.title}>Settings</h1>
        <p style={styles.sub}>Manage account details, appearance, and notifications.</p>

        <section style={styles.section}>
          <p style={styles.sectionLabel}>Account</p>
          <div style={styles.card}>
            <div style={styles.row}>
              <div>
                <p style={styles.rowTitle}>Display Name</p>
                <p style={styles.rowHint}>Shown on your profile and posts</p>
              </div>
              <input style={styles.input} value={displayName} onChange={(event) => setDisplayName(event.target.value)} />
            </div>
            <div style={styles.row}>
              <div>
                <p style={styles.rowTitle}>Email Address</p>
                <p style={styles.rowHint}>Used for sign-in and notifications</p>
              </div>
              <input style={styles.input} value={email} onChange={(event) => setEmail(event.target.value)} type="email" />
            </div>
            <div style={{ ...styles.row, borderBottom: "none" }}>
              <div>
                <p style={styles.rowTitle}>Password</p>
                <p style={styles.rowHint}>Change your account password</p>
              </div>
              <button type="button" style={styles.secondaryAction}>Change Password</button>
            </div>
          </div>
        </section>

        <section style={styles.section}>
          <p style={styles.sectionLabel}>Appearance</p>
          <div style={styles.card}>
            <div style={styles.row}>
              <div>
                <p style={styles.rowTitle}>Dark Mode</p>
                <p style={styles.rowHint}>Quick toggle for low-light viewing</p>
              </div>
              <Toggle value={isDarkMode} onChange={handleToggleDark} />
            </div>

            <div style={styles.themeWrap}>
              <p style={styles.rowTitle}>Theme</p>
              <p style={styles.rowHint}>Applied instantly and saved automatically.</p>
              <div style={styles.themeGrid}>
                {THEME_OPTIONS.map((theme) => (
                  <button
                    key={theme.id}
                    type="button"
                    style={styles.themeButton}
                    onClick={() => applyTheme(theme.id)}
                  >
                    <span
                      style={{
                        ...styles.themePreview,
                        background: theme.bg,
                        borderColor: themeId === theme.id ? theme.accent : colors.border
                      }}
                    >
                      <span style={{ ...styles.themeBar, background: theme.accent }} />
                      {themeId === theme.id ? <span style={styles.themeCheck}>✓</span> : null}
                    </span>
                    <span style={{ ...styles.themeLabel, fontWeight: themeId === theme.id ? fontWeights.bold : fontWeights.medium }}>
                      {theme.label}
                    </span>
                  </button>
                ))}
              </div>
            </div>
          </div>
        </section>

        <section style={styles.section}>
          <p style={styles.sectionLabel}>Notifications</p>
          <div style={styles.card}>
            <div style={styles.row}>
              <div>
                <p style={styles.rowTitle}>Blueprint Updates</p>
                <p style={styles.rowHint}>Notify when new projects match your materials</p>
              </div>
              <Toggle value={notifBlueprint} onChange={setNotifBlueprint} />
            </div>
            <div style={styles.row}>
              <div>
                <p style={styles.rowTitle}>Comments & Replies</p>
                <p style={styles.rowHint}>Notify when someone replies to your posts</p>
              </div>
              <Toggle value={notifComment} onChange={setNotifComment} />
            </div>
            <div style={{ ...styles.row, borderBottom: "none" }}>
              <div>
                <p style={styles.rowTitle}>Newsletter</p>
                <p style={styles.rowHint}>Weekly upcycling tips and featured projects</p>
              </div>
              <Toggle value={notifNewsletter} onChange={setNotifNewsletter} />
            </div>
          </div>
        </section>

        <div style={styles.saveRow}>
          <button type="button" style={styles.saveBtn} onClick={handleSave}>Save Changes</button>
          {saved ? <span style={styles.saved}>✓ Changes saved</span> : null}
        </div>
      </section>
    </main>
  );
}

const styles = {
  page: {
    minHeight: "calc(100vh - 58px)",
    background: colors.background,
    fontFamily: fonts.primary
  },
  breadcrumb: {
    display: "flex",
    alignItems: "center",
    gap: "8px",
    padding: "14px 8vw",
    background: colors.backgroundLight,
    borderBottom: `1px solid ${colors.border}`
  },
  breadcrumbLink: {
    color: colors.primary,
    textDecoration: "none",
    fontSize: fontSizes.sm,
    fontWeight: fontWeights.medium
  },
  breadcrumbSep: {
    color: colors.textLight,
    fontSize: fontSizes.sm
  },
  breadcrumbCurrent: {
    color: colors.textDark,
    fontSize: fontSizes.sm,
    fontWeight: fontWeights.semibold
  },
  content: {
    maxWidth: "760px",
    margin: "0 auto",
    padding: "28px 8vw 44px"
  },
  title: {
    margin: "0 0 6px",
    color: colors.text,
    fontSize: fontSizes["3xl"],
    fontWeight: fontWeights.bold
  },
  sub: {
    margin: "0 0 20px",
    color: colors.textMuted,
    fontSize: fontSizes.sm
  },
  section: {
    marginBottom: "18px"
  },
  sectionLabel: {
    margin: "0 0 8px",
    color: colors.textLight,
    fontSize: fontSizes.xs,
    fontWeight: fontWeights.bold,
    letterSpacing: "0.09em",
    textTransform: "uppercase"
  },
  card: {
    background: colors.card,
    border: `1px solid ${colors.border}`,
    borderRadius: "14px",
    overflow: "hidden"
  },
  row: {
    display: "flex",
    alignItems: "center",
    justifyContent: "space-between",
    gap: "12px",
    padding: "14px",
    borderBottom: `1px solid ${colors.borderLight}`
  },
  rowTitle: {
    margin: 0,
    color: colors.text,
    fontSize: fontSizes.sm,
    fontWeight: fontWeights.semibold
  },
  rowHint: {
    margin: 0,
    color: colors.textMuted,
    fontSize: fontSizes.xs
  },
  input: {
    width: "220px",
    border: `1px solid ${colors.border}`,
    background: colors.backgroundLight,
    color: colors.text,
    borderRadius: "9px",
    padding: "8px 10px",
    fontFamily: fonts.primary,
    fontSize: fontSizes.sm
  },
  secondaryAction: {
    border: `1px solid ${colors.border}`,
    background: colors.backgroundLight,
    color: colors.textDark,
    borderRadius: "9px",
    padding: "8px 11px",
    cursor: "pointer",
    fontWeight: fontWeights.semibold,
    fontFamily: fonts.primary
  },
  toggle: {
    width: "44px",
    height: "24px",
    borderRadius: "999px",
    border: "none",
    cursor: "pointer",
    position: "relative",
    transition: "background 0.2s"
  },
  toggleKnob: {
    position: "absolute",
    top: "3px",
    width: "18px",
    height: "18px",
    borderRadius: "50%",
    background: colors.card,
    transition: "left 0.2s"
  },
  themeWrap: {
    padding: "14px"
  },
  themeGrid: {
    display: "flex",
    flexWrap: "wrap",
    gap: "10px",
    marginTop: "10px"
  },
  themeButton: {
    border: "none",
    background: "transparent",
    display: "inline-flex",
    flexDirection: "column",
    alignItems: "center",
    gap: "6px",
    cursor: "pointer",
    padding: 0,
    fontFamily: fonts.primary
  },
  themePreview: {
    width: "58px",
    height: "40px",
    borderRadius: "9px",
    border: `2px solid ${colors.border}`,
    position: "relative",
    overflow: "hidden"
  },
  themeBar: {
    position: "absolute",
    left: "6px",
    right: "6px",
    bottom: "7px",
    height: "5px",
    borderRadius: "5px"
  },
  themeCheck: {
    position: "absolute",
    top: "2px",
    right: "4px",
    color: colors.text,
    fontSize: fontSizes.xs,
    fontWeight: fontWeights.bold
  },
  themeLabel: {
    color: colors.textDark,
    fontSize: fontSizes.xs
  },
  saveRow: {
    display: "flex",
    alignItems: "center",
    gap: "12px"
  },
  saveBtn: {
    border: "none",
    background: colors.primary,
    color: colors.card,
    borderRadius: "10px",
    padding: "10px 20px",
    cursor: "pointer",
    fontWeight: fontWeights.bold,
    fontFamily: fonts.primary
  },
  saved: {
    color: colors.primary,
    fontSize: fontSizes.sm,
    fontWeight: fontWeights.semibold
  }
};

export default SettingsPage;
