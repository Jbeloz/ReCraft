import React, { useEffect, useMemo, useState } from "react";
import { Link } from "react-router-dom";
import { fetchGalleryPosts } from "../../api";
import { colors } from "../../assets/palette";
import { fonts, fontSizes, fontWeights } from "../../assets/fonts";

const FILTERS = ["All", "Home Decor", "Gardening", "Textile", "Lighting"];

function GalleryPage() {
  const [activeFilter, setActiveFilter] = useState("All");
  const [posts, setPosts] = useState([]);

  useEffect(() => {
    fetchGalleryPosts().then((data) => setPosts(data));
  }, []);

  const shownPosts = useMemo(() => {
    if (activeFilter === "All") {
      return posts;
    }

    return posts.filter((post) => post.category === activeFilter);
  }, [activeFilter, posts]);

  const totalLikes = posts.reduce((sum, post) => sum + post.likes, 0);
  const totalEcoPoints = posts.reduce((sum, post) => sum + post.ecoPoints, 0);

  return (
    <main style={styles.page}>
      <nav style={styles.breadcrumb}>
        <Link to="/" style={styles.breadcrumbLink}>Home</Link>
        <span style={styles.breadcrumbSep}>›</span>
        <span style={styles.breadcrumbCurrent}>Community Gallery</span>
      </nav>

      <header style={styles.hero}>
        <span style={styles.heroBadge}>Community</span>
        <h1 style={styles.heroTitle}>Community Gallery</h1>
        <p style={styles.heroSub}>Real builds from real makers. Share your upcycled creations and get inspired.</p>
        <Link to="/scan" style={styles.heroCta}>Share Your Build</Link>
      </header>

      <section style={styles.statsWrap}>
        <div style={styles.statBlock}>
          <p style={styles.statValue}>{posts.length}</p>
          <p style={styles.statLabel}>Builds Shared</p>
        </div>
        <div style={styles.statDivider} />
        <div style={styles.statBlock}>
          <p style={styles.statValue}>{totalLikes}</p>
          <p style={styles.statLabel}>Total Likes</p>
        </div>
        <div style={styles.statDivider} />
        <div style={styles.statBlock}>
          <p style={styles.statValue}>{totalEcoPoints}</p>
          <p style={styles.statLabel}>Eco Points</p>
        </div>
      </section>

      <section style={styles.filterRow}>
        {FILTERS.map((filter) => (
          <button
            key={filter}
            type="button"
            style={{
              ...styles.filterChip,
              ...(activeFilter === filter ? styles.filterChipActive : null)
            }}
            onClick={() => setActiveFilter(filter)}
          >
            {filter}
          </button>
        ))}
      </section>

      <section style={styles.grid}>
        {shownPosts.map((post) => (
          <Link key={post.id} to={`/gallery/${post.id}`} style={styles.cardLink}>
            <article style={styles.card}>
              <img src={post.afterImg} alt={post.blueprint} style={styles.cardImage} />
              <div style={styles.cardBody}>
                <div style={styles.cardHead}>
                  <div style={styles.authorBlock}>
                    <span style={{ ...styles.avatar, background: post.avatarBg }}>{post.avatar}</span>
                    <div>
                      <p style={styles.authorName}>{post.user}</p>
                      <p style={styles.blueprintName}>{post.blueprint}</p>
                    </div>
                  </div>
                  <span style={styles.categoryTag}>{post.category}</span>
                </div>

                <p style={styles.caption}>{post.caption}</p>

                <div style={styles.cardFoot}>
                  <span style={styles.likes}>♥ {post.likes}</span>
                  <span style={styles.points}>+{post.ecoPoints} pts</span>
                </div>
              </div>
            </article>
          </Link>
        ))}
      </section>
    </main>
  );
}

const styles = {
  page: {
    minHeight: "calc(100vh - 58px)",
    background: colors.background,
    paddingBottom: "44px",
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
    textDecoration: "none",
    color: colors.primary,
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
  hero: {
    textAlign: "center",
    padding: "46px 8vw 28px",
    display: "flex",
    flexDirection: "column",
    alignItems: "center",
    gap: "10px"
  },
  heroBadge: {
    fontSize: fontSizes.xs,
    fontWeight: fontWeights.bold,
    letterSpacing: "0.1em",
    textTransform: "uppercase",
    color: colors.primary,
    background: colors.successBg,
    borderRadius: "999px",
    padding: "5px 12px"
  },
  heroTitle: {
    margin: 0,
    color: colors.text,
    fontSize: "clamp(32px, 5vw, 48px)",
    fontWeight: fontWeights.bold,
    letterSpacing: "-0.03em"
  },
  heroSub: {
    margin: 0,
    maxWidth: "560px",
    color: colors.textMuted,
    fontSize: fontSizes.base,
    lineHeight: 1.6
  },
  heroCta: {
    marginTop: "8px",
    textDecoration: "none",
    background: colors.primary,
    color: colors.card,
    borderRadius: "10px",
    padding: "11px 18px",
    fontWeight: fontWeights.bold,
    fontSize: fontSizes.sm
  },
  statsWrap: {
    maxWidth: "1100px",
    margin: "0 auto",
    padding: "0 8vw 18px",
    display: "grid",
    gridTemplateColumns: "1fr auto 1fr auto 1fr",
    alignItems: "stretch"
  },
  statBlock: {
    background: colors.card,
    border: `1px solid ${colors.border}`,
    borderRadius: "12px",
    minHeight: "92px",
    display: "flex",
    flexDirection: "column",
    alignItems: "center",
    justifyContent: "center"
  },
  statDivider: {
    width: "12px"
  },
  statValue: {
    margin: 0,
    color: colors.text,
    fontSize: "28px",
    fontWeight: fontWeights.bold
  },
  statLabel: {
    margin: 0,
    color: colors.textMuted,
    fontSize: fontSizes.sm
  },
  filterRow: {
    maxWidth: "1100px",
    margin: "0 auto",
    padding: "8px 8vw 18px",
    display: "flex",
    gap: "10px",
    overflowX: "auto"
  },
  filterChip: {
    border: `1px solid ${colors.border}`,
    background: colors.card,
    color: colors.textDark,
    borderRadius: "999px",
    padding: "7px 12px",
    fontSize: fontSizes.sm,
    fontWeight: fontWeights.medium,
    cursor: "pointer",
    whiteSpace: "nowrap"
  },
  filterChipActive: {
    borderColor: colors.primary,
    background: colors.successBg,
    color: colors.primary,
    fontWeight: fontWeights.bold
  },
  grid: {
    maxWidth: "1300px",
    margin: "0 auto",
    padding: "0 8vw",
    display: "grid",
    gridTemplateColumns: "repeat(auto-fill, minmax(290px, 1fr))",
    gap: "20px"
  },
  cardLink: {
    textDecoration: "none"
  },
  card: {
    background: colors.card,
    border: `1px solid ${colors.border}`,
    borderRadius: "14px",
    overflow: "hidden",
    boxShadow: "0 10px 24px rgba(18, 39, 30, 0.08)"
  },
  cardImage: {
    width: "100%",
    height: "210px",
    objectFit: "cover"
  },
  cardBody: {
    padding: "13px"
  },
  cardHead: {
    display: "flex",
    justifyContent: "space-between",
    alignItems: "flex-start",
    gap: "8px",
    marginBottom: "10px"
  },
  authorBlock: {
    display: "flex",
    alignItems: "center",
    gap: "8px"
  },
  avatar: {
    width: "30px",
    height: "30px",
    borderRadius: "50%",
    display: "inline-flex",
    alignItems: "center",
    justifyContent: "center",
    color: colors.text,
    fontSize: fontSizes.xs,
    fontWeight: fontWeights.bold
  },
  authorName: {
    margin: 0,
    fontSize: fontSizes.sm,
    color: colors.text,
    fontWeight: fontWeights.bold
  },
  blueprintName: {
    margin: 0,
    fontSize: fontSizes.xs,
    color: colors.textMuted
  },
  categoryTag: {
    background: colors.successBg,
    color: colors.primary,
    borderRadius: "999px",
    padding: "3px 9px",
    fontSize: fontSizes.xs,
    fontWeight: fontWeights.bold,
    whiteSpace: "nowrap"
  },
  caption: {
    margin: "0 0 10px",
    color: colors.textDark,
    fontSize: fontSizes.sm,
    lineHeight: 1.5
  },
  cardFoot: {
    borderTop: `1px solid ${colors.borderLight}`,
    paddingTop: "8px",
    display: "flex",
    justifyContent: "space-between"
  },
  likes: {
    color: colors.textMuted,
    fontSize: fontSizes.sm,
    fontWeight: fontWeights.medium
  },
  points: {
    color: colors.primary,
    fontSize: fontSizes.sm,
    fontWeight: fontWeights.bold
  }
};

export default GalleryPage;
