import React, { useEffect, useState } from "react";
import { Link } from "react-router-dom";
import { fetchFeaturedBlueprints, fetchRecentPosts } from "../../api";
import { colors } from "../../assets/palette";
import { fonts, fontSizes, fontWeights } from "../../assets/fonts";
import heroImage from "../../assets/images/hero-recycled.jpg";

function HomePage() {
  const [featuredBlueprints, setFeaturedBlueprints] = useState([]);
  const [recentPosts, setRecentPosts] = useState([]);

  useEffect(() => {
    let mounted = true;

    Promise.all([fetchFeaturedBlueprints(), fetchRecentPosts()]).then(([blueprints, posts]) => {
      if (!mounted) {
        return;
      }

      setFeaturedBlueprints(blueprints);
      setRecentPosts(posts);
    });

    return () => {
      mounted = false;
    };
  }, []);

  return (
    <main style={styles.page}>
      <section style={styles.hero(heroImage)}>
        <div style={styles.overlay} />
        <div style={styles.heroCard}>
          <p style={styles.badge}>SUSTAINABLE CREATIVITY</p>
          <h1 style={styles.heroTitle}>Turn Trash Into Treasure</h1>
          <p style={styles.heroText}>
            Scan or type your materials and discover practical upcycling blueprints in seconds.
          </p>
          <div style={styles.heroActions}>
            <Link to="/scan" style={styles.primaryAction}>
              Start Recrafting!
            </Link>
            <Link to="/blueprints" style={styles.secondaryAction}>
              Browse Blueprints
            </Link>
          </div>
        </div>
      </section>

      <section style={styles.section}>
        <h2 style={styles.sectionTitle}>Input / Search</h2>
        <div style={styles.twoCol}>
          <article style={styles.card}>
            <h3 style={styles.cardTitle}>Type Materials</h3>
            <p style={styles.cardText}>Enter what you have and get blueprint matches instantly.</p>
            <Link to="/scan" style={styles.textLink}>
              Try text input
            </Link>
          </article>
          <article style={styles.card}>
            <h3 style={styles.cardTitle}>Scan Materials</h3>
            <p style={styles.cardText}>Use camera or file upload to auto-detect reusable materials.</p>
            <Link to="/scan" style={styles.textLink}>
              Open scanner
            </Link>
          </article>
        </div>
      </section>

      <section style={styles.section}>
        <h2 style={styles.sectionTitle}>How It Works</h2>
        <div style={styles.threeCol}>
          {[
            "1. Add materials",
            "2. Review matches",
            "3. Build and share"
          ].map((step) => (
            <article key={step} style={styles.card}>
              <p style={styles.stepText}>{step}</p>
            </article>
          ))}
        </div>
      </section>

      <section style={styles.section}>
        <h2 style={styles.sectionTitle}>Featured Blueprints</h2>
        <div style={styles.threeCol}>
          {featuredBlueprints.map((item) => (
            <article key={item.id} style={styles.card}>
              <h3 style={styles.cardTitle}>{item.title}</h3>
              <p style={styles.cardText}>{item.materials}</p>
              <p style={styles.metaText}>
                {item.difficulty} • {item.time}
              </p>
            </article>
          ))}
        </div>
      </section>

      <section style={styles.section}>
        <h2 style={styles.sectionTitle}>Community Gallery</h2>
        <div style={styles.threeCol}>
          {recentPosts.map((post) => (
            <article key={post.id} style={styles.card}>
              <h3 style={styles.cardTitle}>{post.project}</h3>
              <p style={styles.cardText}>by {post.author}</p>
              <p style={styles.metaText}>{post.likes} likes</p>
            </article>
          ))}
        </div>
      </section>

      <section style={styles.section}>
        <h2 style={styles.sectionTitle}>Testimonials</h2>
        <div style={styles.threeCol}>
          {[
            "ReCraft made sustainable DIY feel easy and fun.",
            "I turned clutter into useful home pieces.",
            "The scan flow helped me start projects faster."
          ].map((quote) => (
            <article key={quote} style={styles.card}>
              <p style={styles.cardText}>“{quote}”</p>
            </article>
          ))}
        </div>
      </section>

      <section style={styles.ctaSection}>
        <h2 style={styles.ctaTitle}>Ready to build your next eco project?</h2>
        <p style={styles.ctaText}>Join thousands of makers transforming everyday waste into creative builds.</p>
      </section>

      <footer style={styles.footer}>
        <div style={styles.footerCols}>
          <p style={styles.footerHeading}>Product</p>
          <p style={styles.footerHeading}>Community</p>
          <p style={styles.footerHeading}>Resources</p>
          <p style={styles.footerHeading}>Company</p>
        </div>
        <p style={styles.legal}>© ReCraft v2</p>
      </footer>
    </main>
  );
}

const styles = {
  page: {
    background: colors.background,
    minHeight: "calc(100vh - 58px)",
    fontFamily: fonts.primary
  },
  hero: (image) => ({
    minHeight: "calc(100vh - 58px)",
    backgroundImage: `url(${image})`,
    backgroundPosition: "center",
    backgroundSize: "cover",
    padding: "52px 8vw",
    position: "relative",
    display: "flex",
    alignItems: "center"
  }),
  overlay: {
    position: "absolute",
    inset: 0,
    background: "linear-gradient(120deg, rgba(17, 45, 30, 0.55), rgba(17, 45, 30, 0.2))"
  },
  heroCard: {
    maxWidth: "620px",
    background: "rgba(244, 252, 247, 0.78)",
    border: "1px solid rgba(211, 233, 220, 0.9)",
    borderRadius: "18px",
    boxShadow: "0 14px 34px rgba(10, 30, 20, 0.2)",
    backdropFilter: "blur(6px)",
    padding: "26px",
    position: "relative",
    zIndex: 1
  },
  badge: {
    margin: "0 0 10px",
    color: colors.primaryDark,
    fontSize: fontSizes.xs,
    fontWeight: fontWeights.bold,
    letterSpacing: "0.08em"
  },
  heroTitle: {
    margin: "0 0 10px",
    color: colors.black,
    fontWeight: fontWeights.bold,
    fontSize: "54px",
    lineHeight: 1
  },
  heroText: {
    margin: "0 0 16px",
    color: colors.textDark,
    fontSize: fontSizes.base,
    lineHeight: 1.6
  },
  heroActions: {
    display: "flex",
    gap: "10px",
    flexWrap: "wrap"
  },
  primaryAction: {
    textDecoration: "none",
    background: colors.primary,
    color: colors.white,
    borderRadius: "10px",
    padding: "10px 14px",
    fontWeight: fontWeights.bold,
    fontSize: fontSizes.sm
  },
  secondaryAction: {
    textDecoration: "none",
    background: colors.white,
    color: colors.primaryDark,
    border: `1px solid ${colors.border}`,
    borderRadius: "10px",
    padding: "10px 14px",
    fontWeight: fontWeights.bold,
    fontSize: fontSizes.sm
  },
  section: {
    padding: "32px 8vw 10px"
  },
  sectionTitle: {
    margin: "0 0 12px",
    color: colors.text,
    fontSize: "28px",
    fontWeight: fontWeights.semibold
  },
  twoCol: {
    display: "grid",
    gap: "12px",
    gridTemplateColumns: "repeat(auto-fit, minmax(260px, 1fr))"
  },
  threeCol: {
    display: "grid",
    gap: "12px",
    gridTemplateColumns: "repeat(auto-fit, minmax(220px, 1fr))"
  },
  card: {
    background: colors.card,
    border: `1px solid ${colors.border}`,
    borderRadius: "14px",
    boxShadow: "0 8px 20px rgba(16, 40, 28, 0.08)",
    padding: "16px"
  },
  cardTitle: {
    margin: "0 0 8px",
    color: colors.text,
    fontSize: fontSizes.lg,
    fontWeight: fontWeights.semibold
  },
  cardText: {
    margin: 0,
    color: colors.textMuted,
    fontSize: fontSizes.sm,
    lineHeight: 1.5
  },
  metaText: {
    margin: "8px 0 0",
    color: colors.primary,
    fontSize: fontSizes.xs,
    fontWeight: fontWeights.medium
  },
  stepText: {
    margin: 0,
    color: colors.textDark,
    fontSize: fontSizes.base,
    fontWeight: fontWeights.medium
  },
  textLink: {
    marginTop: "8px",
    display: "inline-block",
    color: colors.primary,
    fontSize: fontSizes.sm,
    fontWeight: fontWeights.semibold,
    textDecoration: "none"
  },
  ctaSection: {
    background: colors.text,
    margin: "32px 8vw 0",
    borderRadius: "18px",
    padding: "28px",
    textAlign: "center"
  },
  ctaTitle: {
    margin: "0 0 8px",
    color: colors.white,
    fontSize: "30px"
  },
  ctaText: {
    margin: 0,
    color: "#d9ece0",
    fontSize: fontSizes.base
  },
  footer: {
    padding: "28px 8vw 34px"
  },
  footerCols: {
    display: "grid",
    gap: "8px",
    gridTemplateColumns: "repeat(auto-fit, minmax(140px, 1fr))"
  },
  footerHeading: {
    margin: 0,
    color: colors.text,
    fontWeight: fontWeights.semibold,
    fontSize: fontSizes.sm
  },
  legal: {
    margin: "16px 0 0",
    color: colors.textMuted,
    fontSize: fontSizes.xs
  }
};

export default HomePage;
