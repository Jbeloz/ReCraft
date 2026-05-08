import React, { useEffect, useState } from "react";
import { Link, useNavigate } from "react-router-dom";
import { colors } from "../../assets/palette";
import { typographyPresets } from "../../assets/fonts";
import { blockTheme, createButtonStyle } from "../../assets/styleHelpers";
import heroImage from "../../assets/images/hero-voxel-recraft.png";

const CSS_ID = "recraft-home-hero-responsive";
const POPULAR_MATERIALS = ["Cardboard", "Plastic Bottle", "Glass Jar", "Tin Can", "Old Denim", "Scrap Wood"];

function injectHeroCSS() {
  if (document.getElementById(CSS_ID)) return;

  const style = document.createElement("style");
  style.id = CSS_ID;
  style.textContent = `
    @media (max-width: 820px) {
      .rc-home-hero {
        min-height: 640px !important;
        padding: 36px 22px !important;
        background-position: 58% center !important;
      }
      .rc-home-hero-card {
        max-width: 450px !important;
        padding: 22px !important;
      }
      .rc-home-hero-title {
        font-size: 2.2rem !important;
      }
    }

    @media (max-width: 560px) {
      .rc-home-hero {
        min-height: 640px !important;
        padding: 24px 14px !important;
      }
      .rc-home-hero-card {
        padding: 18px !important;
      }
      .rc-home-hero-title {
        font-size: 1.75rem !important;
      }
      .rc-home-hero-actions {
        flex-direction: column !important;
      }
      .rc-home-hero-search {
        grid-template-columns: 1fr !important;
      }
      .rc-home-hero-actions a {
        width: 100% !important;
      }
    }
  `;
  document.head.appendChild(style);
}

function HeroSection() {
  const [query, setQuery] = useState("");
  const navigate = useNavigate();

  useEffect(() => {
    injectHeroCSS();
  }, []);

  const runSearch = (event) => {
    event.preventDefault();
    const trimmed = query.trim();
    navigate(trimmed ? `/blueprints?q=${encodeURIComponent(trimmed)}` : "/blueprints");
  };

  const selectMaterial = (material) => {
    navigate(`/blueprints?materials=${encodeURIComponent(material)}`);
  };

  return (
    <section className="rc-home-hero" style={styles.hero}>
      <div style={styles.overlay} />
      <div style={styles.skyGrid} />
      <div style={styles.heroContent}>
        <div className="rc-home-hero-card" style={styles.heroCard}>
          <span style={styles.badge}>BLUEPRINT FINDER</span>
          <h1 className="rc-home-hero-title" style={styles.heroTitle}>
            Find Builds For What You Have
          </h1>
          <p style={styles.heroText}>
            Search materials or project ideas, compare practical upcycling blueprints, then open the original tutorial source.
          </p>
          <form className="rc-home-hero-search" style={styles.searchForm} onSubmit={runSearch}>
            <input
              value={query}
              onChange={(event) => setQuery(event.target.value)}
              style={styles.searchInput}
              placeholder="Try cardboard shelf, bottle planter, tin can lantern..."
              aria-label="Search materials or project ideas"
            />
            <button type="submit" style={styles.searchButton}>
              Search
            </button>
          </form>
          <div style={styles.popularWrap} aria-label="Popular materials">
            {POPULAR_MATERIALS.map((material) => (
              <button
                key={material}
                type="button"
                style={styles.materialChip}
                onClick={() => selectMaterial(material)}
              >
                {material}
              </button>
            ))}
          </div>
          <div className="rc-home-hero-actions" style={styles.heroActions}>
            <Link to="/blueprints" style={styles.primaryBtn}>
              Browse All Blueprints
            </Link>
            <Link to="/scan" style={styles.secondaryBtn}>
              Scan Instead
            </Link>
          </div>
        </div>
      </div>
    </section>
  );
}

const styles = {
  hero: {
    minHeight: "clamp(560px, 76vh, 720px)",
    backgroundImage: `url(${heroImage})`,
    backgroundPosition: "center",
    backgroundSize: "cover",
    backgroundRepeat: "no-repeat",
    position: "relative",
    display: "flex",
    alignItems: "center",
    padding: "52px 40px",
    width: "100%",
    overflow: "hidden",
    borderBottom: blockTheme.border,
  },
  overlay: {
    position: "absolute",
    inset: 0,
    background:
      "linear-gradient(90deg, rgba(20, 25, 20, 0.78) 0%, rgba(20, 25, 20, 0.48) 38%, rgba(20, 25, 20, 0.1) 74%), linear-gradient(180deg, rgba(20, 25, 20, 0.12) 0%, rgba(20, 25, 20, 0.34) 100%)",
  },
  skyGrid: {
    position: "absolute",
    inset: 0,
    backgroundImage:
      "linear-gradient(90deg, rgba(247, 240, 210, 0.08) 1px, transparent 1px), linear-gradient(180deg, rgba(247, 240, 210, 0.08) 1px, transparent 1px)",
    backgroundSize: "42px 42px",
    opacity: 0.55,
  },
  heroContent: {
    position: "relative",
    zIndex: 1,
    width: "100%",
    maxWidth: "1200px",
    margin: "0 auto",
  },
  heroCard: {
    maxWidth: "680px",
    background: colors.card,
    border: blockTheme.border,
    boxShadow: "8px 8px 0 rgba(20, 25, 20, 0.82)",
    padding: "28px",
    position: "relative",
  },
  badge: {
    ...typographyPresets.badge,
    margin: "0 0 14px",
    color: colors.brandDeep,
    background: colors.mint,
    border: `2px solid ${colors.borderDark}`,
    boxShadow: blockTheme.shadowSmall,
  },
  heroTitle: {
    ...typographyPresets.heroTitle,
    margin: "0 0 14px",
    color: colors.textDark,
    textShadow: `3px 3px 0 ${colors.mintSoft}`,
  },
  heroText: {
    ...typographyPresets.bodyText,
    margin: "0 0 22px",
    maxWidth: "560px",
    color: colors.textMuted,
    fontSize: "1rem",
  },
  heroActions: {
    display: "flex",
    gap: "12px",
    flexWrap: "wrap",
  },
  searchForm: {
    display: "grid",
    gridTemplateColumns: "minmax(0, 1fr) auto",
    gap: "10px",
    marginBottom: "12px",
  },
  searchInput: {
    width: "100%",
    minHeight: "46px",
    border: blockTheme.border,
    borderRadius: blockTheme.radius,
    background: colors.backgroundLight,
    color: colors.textDark,
    padding: "0 12px",
    fontFamily: "var(--rc-body)",
    fontSize: "0.95rem",
    outline: "none",
  },
  searchButton: {
    ...createButtonStyle("primary"),
    minHeight: "46px",
    color: colors.white,
  },
  popularWrap: {
    display: "flex",
    flexWrap: "wrap",
    gap: "8px",
    marginBottom: "18px",
  },
  materialChip: {
    border: `2px solid ${colors.border}`,
    background: colors.mintSoft,
    color: colors.brandDeep,
    padding: "6px 9px",
    fontFamily: "var(--rc-display)",
    fontSize: "0.68rem",
    fontWeight: 700,
    cursor: "pointer",
    textTransform: "uppercase",
  },
  primaryBtn: {
    ...createButtonStyle("accent"),
    color: colors.white,
  },
  secondaryBtn: {
    ...createButtonStyle("ghost"),
    color: colors.textDark,
  },
};

export default HeroSection;
