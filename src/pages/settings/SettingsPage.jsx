import React, { useMemo, useState } from "react";
import { loadUser, saveUser } from "../../api/users";
import { colors } from "../../assets/palette";
import { fonts, fontSizes, fontWeights } from "../../assets/fonts";
import Breadcrumb from "../../components/layout/Breadcrumb";

const THEME_OPTIONS = [
  { id: "light", label: "Light", bg: "#eef5f1", accent: "#2f7a57" },
  { id: "sage", label: "Sage", bg: "#e9f2ec", accent: "#3c8a66" },
  { id: "dusk", label: "Dusk", bg: "#e8ebf5", accent: "#4663a3" },
  { id: "sepia", label: "Sepia", bg: "#f4ecdf", accent: "#9a6a3a" },
  { id: "dark", label: "Dark", bg: "#1f2523", accent: "#62c998" },
  { id: "midnight", label: "Midnight", bg: "#121725", accent: "#6fa1ff" },
];

function Toggle({ value, onChange }) {
  return (
    <button
      type="button"
      style={{
        ...styles.toggle,
        background: value ? colors.primary : colors.border,
      }}
      onClick={() => onChange(!value)}
    >
      <span
        style={{
          ...styles.toggleKnob,
          left: value ? "1.4375rem" : "0.1875rem",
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
      <Breadcrumb
        items={[
          { label: "Home", path: "/" },
          { label: "Settings" },
        ]}
      />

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
              <input
                style={styles.input}
                value={displayName}
                onChange={(event) => setDisplayName(event.target.value)}
              />
            </div>
            <div style={styles.row}>
              <div>
                <p style={styles.rowTitle}>Email Address</p>
                <p style={styles.rowHint}>Used for sign-in and notifications</p>
              </div>
              <input
                style={styles.input}
                value={email}
                onChange={(event) => setEmail(event.target.value)}
                type="email"
              />
            </div>
            <div style={{ ...styles.row, borderBottom: "none" }}>
              <div>
                <p style={styles.rowTitle}>Password</p>
                <p style={styles.rowHint}>Change your account password</p>
              </div>
              <button type="button" style={styles.secondaryAction}>
                Change Password
              </button>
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
                        borderColor: themeId === theme.id ? theme.accent : colors.border,
                      }}
                    >
                      <span style={{ ...styles.themeBar, background: theme.accent }} />
                      {themeId === theme.id ? <span style={styles.themeCheck}>✓</span> : null}
                    </span>
                    <span
                      style={{
                        ...styles.themeLabel,
                        fontWeight: themeId === theme.id ? fontWeights.bold : fontWeights.medium,
                      }}
                    >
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
                <p style={styles.rowTitle}>Comments &amp; Replies</p>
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
          <button type="button" style={styles.saveBtn} onClick={handleSave}>
            Save Changes
          </button>
          {saved ? <span style={styles.saved}>✓ Changes saved</span> : null}
        </div>
      </section>
    </main>
  );
}

const styles = {
  page: {
    minHeight: "calc(100vh - 4rem)",
    background: colors.background,
    fontFamily: fonts.primary,
  },
  content: {
    maxWidth: "47.5rem",
    margin: "0 auto",
    padding: "1.75rem 2.5rem 2.75rem",
  },
  title: {
    margin: "0 0 0.375rem",
    color: colors.text,
    fontSize: fontSizes["3xl"],
    fontWeight: fontWeights.bold,
  },
  sub: {
    margin: "0 0 1.25rem",
    color: colors.textMuted,
    fontSize: fontSizes.sm,
  },
  section: {
    marginBottom: "1.125rem",
  },
  sectionLabel: {
    margin: "0 0 0.5rem",
    color: colors.textLight,
    fontSize: fontSizes.xs,
    fontWeight: fontWeights.bold,
    letterSpacing: "0.09em",
    textTransform: "uppercase",
  },
  card: {
    background: colors.card,
    border: `1px solid ${colors.border}`,
    borderRadius: "0.875rem",
    overflow: "hidden",
  },
  row: {
    display: "flex",
    alignItems: "center",
    justifyContent: "space-between",
    gap: "0.75rem",
    padding: "0.875rem",
    borderBottom: `1px solid ${colors.borderLight}`,
  },
  rowTitle: {
    margin: 0,
    color: colors.text,
    fontSize: fontSizes.sm,
    fontWeight: fontWeights.semibold,
  },
  rowHint: {
    margin: 0,
    color: colors.textMuted,
    fontSize: fontSizes.xs,
  },
  input: {
    width: "13.75rem",
    border: `1px solid ${colors.border}`,
    background: colors.backgroundLight,
    color: colors.text,
    borderRadius: "0.5625rem",
    padding: "0.5rem 0.625rem",
    fontFamily: fonts.primary,
    fontSize: fontSizes.sm,
  },
  secondaryAction: {
    border: `1px solid ${colors.border}`,
    background: colors.backgroundLight,
    color: colors.textDark,
    borderRadius: "0.5625rem",
    padding: "0.5rem 0.6875rem",
    cursor: "pointer",
    fontWeight: fontWeights.semibold,
    fontFamily: fonts.primary,
    fontSize: fontSizes.sm,
  },
  toggle: {
    width: "2.75rem",
    height: "1.5rem",
    borderRadius: "999px",
    border: "none",
    cursor: "pointer",
    position: "relative",
    transition: "background 0.2s",
  },
  toggleKnob: {
    position: "absolute",
    top: "0.1875rem",
    width: "1.125rem",
    height: "1.125rem",
    borderRadius: "50%",
    background: colors.card,
    transition: "left 0.2s",
  },
  themeWrap: {
    padding: "0.875rem",
  },
  themeGrid: {
    display: "flex",
    flexWrap: "wrap",
    gap: "0.625rem",
    marginTop: "0.625rem",
  },
  themeButton: {
    border: "none",
    background: "transparent",
    display: "inline-flex",
    flexDirection: "column",
    alignItems: "center",
    gap: "0.375rem",
    cursor: "pointer",
    padding: 0,
    fontFamily: fonts.primary,
  },
  themePreview: {
    width: "3.625rem",
    height: "2.5rem",
    borderRadius: "0.5625rem",
    border: `2px solid ${colors.border}`,
    position: "relative",
    overflow: "hidden",
  },
  themeBar: {
    position: "absolute",
    left: "0.375rem",
    right: "0.375rem",
    bottom: "0.4375rem",
    height: "0.3125rem",
    borderRadius: "5px",
  },
  themeCheck: {
    position: "absolute",
    top: "0.125rem",
    right: "0.25rem",
    color: colors.text,
    fontSize: fontSizes.xs,
    fontWeight: fontWeights.bold,
  },
  themeLabel: {
    color: colors.textDark,
    fontSize: fontSizes.xs,
  },
  saveRow: {
    display: "flex",
    alignItems: "center",
    gap: "0.75rem",
    marginTop: "1.25rem",
  },
  saveBtn: {
    border: "none",
    background: colors.primary,
    color: colors.card,
    borderRadius: "0.625rem",
    padding: "0.625rem 1.25rem",
    cursor: "pointer",
    fontWeight: fontWeights.bold,
    fontFamily: fonts.primary,
    fontSize: fontSizes.sm,
  },
  saved: {
    color: colors.primary,
    fontSize: fontSizes.sm,
    fontWeight: fontWeights.semibold,
  },
};

export default SettingsPage;
