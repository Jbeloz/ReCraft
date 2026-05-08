import React, { useEffect, useMemo, useState } from "react";
import { Link, useNavigate } from "react-router-dom";
import { saveUser, syncUserFromSession } from "../../api/users";
import { colors } from "../../assets/palette";
import { fonts, fontSizes, fontWeights } from "../../assets/fonts";
import BrandLogo from "../../components/brand/BrandLogo";

const AUTH_CSS_ID = "recraft-auth-responsive";

function injectAuthCSS() {
  if (document.getElementById(AUTH_CSS_ID)) return;

  const style = document.createElement("style");
  style.id = AUTH_CSS_ID;
  style.textContent = `
    @media (max-width: 900px) {
      .rc-auth-page {
        grid-template-columns: minmax(0, 1fr) !important;
        min-height: auto !important;
      }
      .rc-auth-card-col {
        padding: 24px 18px !important;
      }
      .rc-auth-card {
        max-width: 520px !important;
      }
      .rc-auth-panel-col {
        display: none !important;
      }
    }

    @media (max-width: 560px) {
      .rc-auth-card {
        padding: 18px !important;
      }
    }
  `;
  document.head.appendChild(style);
}

function AuthPage() {
  const [tab, setTab] = useState("signin");
  const [form, setForm] = useState({ name: "", email: "", password: "", confirm: "" });
  const [error, setError] = useState("");
  const [notice, setNotice] = useState("");
  const navigate = useNavigate();

  useEffect(() => {
    injectAuthCSS();
  }, []);

  useEffect(() => {
    let mounted = true;

    const checkSession = async () => {
      const user = await syncUserFromSession();
      if (mounted && user) {
        navigate("/");
      }
    };

    checkSession();

    return () => {
      mounted = false;
    };
  }, [navigate]);

  const canSubmit = useMemo(() => {
    if (!form.email || !form.password) {
      return false;
    }
    if (tab === "signup") {
      return Boolean(form.name && form.confirm && form.password === form.confirm);
    }
    return true;
  }, [form, tab]);

  const onChange = (key, value) => setForm((prev) => ({ ...prev, [key]: value }));

  const handleSubmit = async (event) => {
    event.preventDefault();
    setError("");
    setNotice("");

    if (tab === "signup" && form.password !== form.confirm) {
      setError("Passwords do not match.");
      return;
    }

    const fallbackName = form.email.split("@")[0] || "Maker";
    let user = null;
    try {
      user = await saveUser({
        name: tab === "signup" ? form.name : fallbackName,
        email: form.email,
        password: form.password,
        mode: tab === "signup" ? "signup" : "signin"
      });
    } catch (saveError) {
      setError(saveError?.message || "Authentication failed. Please check your credentials.");
      return;
    }

    if (!user) {
      setError("Could not sign in. Please try again.");
      return;
    }

    if (user.pendingVerification) {
      setNotice(`Account created for ${form.email}. Check your email to verify your account before signing in.`);
      return;
    }

    navigate("/");
  };

  return (
    <main style={styles.page} className="rc-auth-page">
      <section style={styles.cardCol} className="rc-auth-card-col">
        <div style={styles.card} className="rc-auth-card">
          <Link to="/" style={styles.brand} aria-label="ReCraft Home">
            <BrandLogo size="auth" />
          </Link>
          <p style={styles.tagline}>Turn waste into meaningful builds.</p>

          <div style={styles.tabs}>
            <button
              type="button"
              style={{ ...styles.tabBtn, ...(tab === "signin" ? styles.tabActive : null) }}
              onClick={() => setTab("signin")}
            >
              Sign In
            </button>
            <button
              type="button"
              style={{ ...styles.tabBtn, ...(tab === "signup" ? styles.tabActive : null) }}
              onClick={() => setTab("signup")}
            >
              Sign Up
            </button>
          </div>

          <form style={styles.form} onSubmit={handleSubmit}>
            {tab === "signup" ? (
              <label style={styles.fieldLabel}>
                Full Name
                <input
                  style={styles.input}
                  value={form.name}
                  onChange={(event) => onChange("name", event.target.value)}
                  placeholder="Your name"
                />
              </label>
            ) : null}

            <label style={styles.fieldLabel}>
              Email Address
              <input
                type="email"
                style={styles.input}
                value={form.email}
                onChange={(event) => onChange("email", event.target.value)}
                placeholder="you@example.com"
              />
            </label>

            <label style={styles.fieldLabel}>
              Password
              <input
                type="password"
                style={styles.input}
                value={form.password}
                onChange={(event) => onChange("password", event.target.value)}
                placeholder="••••••••"
              />
            </label>

            {tab === "signup" ? (
              <label style={styles.fieldLabel}>
                Confirm Password
                <input
                  type="password"
                  style={styles.input}
                  value={form.confirm}
                  onChange={(event) => onChange("confirm", event.target.value)}
                  placeholder="••••••••"
                />
              </label>
            ) : (
              <button type="button" style={styles.forgotBtn}>Forgot Password?</button>
            )}

            {error ? <p style={styles.error}>{error}</p> : null}
            {notice ? <p style={styles.notice}>{notice}</p> : null}

            <button type="submit" style={{ ...styles.submit, opacity: canSubmit ? 1 : 0.6 }} disabled={!canSubmit}>
              {tab === "signup" ? "Create Account" : "Sign In"}
            </button>
          </form>

          <p style={styles.switcher}>
            {tab === "signup" ? "Already have an account?" : "New to ReCraft?"}
            <button type="button" style={styles.switcherBtn} onClick={() => setTab(tab === "signup" ? "signin" : "signup")}>
              {tab === "signup" ? " Sign In" : " Create an account"}
            </button>
          </p>
        </div>
      </section>

      <aside style={styles.panelCol} className="rc-auth-panel-col">
        <div style={styles.panelInner}>
          <p style={styles.panelBadge}>Why ReCraft</p>
          <h1 style={styles.panelTitle}>Build. Share. Recraft.</h1>
          <p style={styles.panelSub}>Join makers turning everyday materials into practical and beautiful projects.</p>

          <div style={styles.countRow}>
            <div style={styles.countCard}>
              <p style={styles.countNum}>200+</p>
              <p style={styles.countLabel}>Blueprints</p>
            </div>
            <div style={styles.countCard}>
              <p style={styles.countNum}>1.2k</p>
              <p style={styles.countLabel}>Community Builds</p>
            </div>
          </div>

          <ul style={styles.benefits}>
            <li>Personalized ideas from your available materials</li>
            <li>Step-by-step guided project instructions</li>
            <li>Eco points and progress tracking</li>
          </ul>
        </div>
      </aside>
    </main>
  );
}

const styles = {
  page: {
    minHeight: "calc(100vh - 58px)",
    display: "grid",
    gridTemplateColumns: "minmax(480px, 1fr) minmax(360px, 0.9fr)",
    background: colors.background,
    fontFamily: fonts.primary
  },
  cardCol: {
    display: "flex",
    alignItems: "center",
    justifyContent: "center",
    padding: "30px 8vw"
  },
  card: {
    width: "100%",
    maxWidth: "480px",
    background: colors.card,
    border: `1px solid ${colors.border}`,
    borderRadius: "18px",
    padding: "22px",
    boxShadow: "0 16px 32px rgba(18, 39, 30, 0.08)"
  },
  brand: {
    textDecoration: "none",
    display: "inline-flex",
    alignItems: "center"
  },
  tagline: {
    margin: "4px 0 16px",
    color: colors.textMuted,
    fontSize: fontSizes.sm
  },
  tabs: {
    display: "grid",
    gridTemplateColumns: "1fr 1fr",
    background: colors.background,
    borderRadius: "10px",
    padding: "4px",
    marginBottom: "14px"
  },
  tabBtn: {
    border: "none",
    borderRadius: "8px",
    background: "transparent",
    color: colors.textMuted,
    fontSize: fontSizes.sm,
    fontWeight: fontWeights.semibold,
    padding: "9px",
    cursor: "pointer"
  },
  tabActive: {
    background: colors.card,
    color: colors.text,
    boxShadow: "0 2px 8px rgba(0,0,0,0.08)"
  },
  form: {
    display: "flex",
    flexDirection: "column",
    gap: "10px"
  },
  fieldLabel: {
    display: "flex",
    flexDirection: "column",
    gap: "6px",
    color: colors.textDark,
    fontSize: fontSizes.sm,
    fontWeight: fontWeights.medium
  },
  input: {
    border: `1px solid ${colors.border}`,
    borderRadius: "10px",
    padding: "10px 12px",
    fontSize: fontSizes.sm,
    color: colors.text,
    fontFamily: fonts.primary
  },
  forgotBtn: {
    border: "none",
    background: "transparent",
    color: colors.primary,
    textAlign: "left",
    padding: 0,
    cursor: "pointer",
    fontWeight: fontWeights.semibold,
    fontSize: fontSizes.sm,
    marginBottom: "4px"
  },
  error: {
    margin: 0,
    color: colors.error,
    fontSize: fontSizes.sm
  },
  notice: {
    margin: 0,
    color: colors.primaryDark,
    fontSize: fontSizes.sm,
    background: colors.successBg,
    border: `1px solid ${colors.border}`,
    borderRadius: "10px",
    padding: "10px 12px",
    lineHeight: 1.5
  },
  submit: {
    border: "none",
    background: colors.primary,
    color: colors.card,
    borderRadius: "10px",
    padding: "12px",
    fontSize: fontSizes.sm,
    fontWeight: fontWeights.bold,
    cursor: "pointer"
  },
  switcher: {
    margin: "14px 0 0",
    color: colors.textMuted,
    fontSize: fontSizes.sm,
    textAlign: "center"
  },
  switcherBtn: {
    border: "none",
    background: "transparent",
    color: colors.primary,
    cursor: "pointer",
    fontWeight: fontWeights.bold,
    fontSize: fontSizes.sm,
    fontFamily: fonts.primary
  },
  panelCol: {
    background: "linear-gradient(145deg, #1f5d43 0%, #183f31 62%, #122d22 100%)",
    color: colors.card,
    display: "flex",
    alignItems: "stretch"
  },
  panelInner: {
    width: "100%",
    padding: "48px 42px",
    display: "flex",
    flexDirection: "column",
    justifyContent: "center"
  },
  panelBadge: {
    margin: "0 0 10px",
    fontSize: fontSizes.xs,
    fontWeight: fontWeights.bold,
    textTransform: "uppercase",
    letterSpacing: "0.09em",
    color: "rgba(255,255,255,0.8)"
  },
  panelTitle: {
    margin: "0 0 10px",
    fontSize: "44px",
    lineHeight: 1.02,
    letterSpacing: "-0.03em"
  },
  panelSub: {
    margin: "0 0 18px",
    color: "rgba(255,255,255,0.82)",
    fontSize: fontSizes.base,
    lineHeight: 1.55
  },
  countRow: {
    display: "grid",
    gridTemplateColumns: "1fr 1fr",
    gap: "10px",
    marginBottom: "14px"
  },
  countCard: {
    background: "rgba(255,255,255,0.1)",
    border: "1px solid rgba(255,255,255,0.14)",
    borderRadius: "12px",
    padding: "10px"
  },
  countNum: {
    margin: 0,
    fontSize: "30px",
    fontWeight: fontWeights.bold
  },
  countLabel: {
    margin: 0,
    color: "rgba(255,255,255,0.74)",
    fontSize: fontSizes.sm
  },
  benefits: {
    margin: 0,
    paddingLeft: "18px",
    display: "grid",
    gap: "8px",
    color: "rgba(255,255,255,0.9)",
    fontSize: fontSizes.sm,
    lineHeight: 1.55
  }
};

export default AuthPage;
