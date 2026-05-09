import React, { useEffect, useMemo, useState } from "react";
import { Link } from "react-router-dom";
import { fetchGalleryPosts } from "../../api";
import { colors } from "../../assets/palette";
import { fonts, fontSizes, fontWeights } from "../../assets/fonts";
import Breadcrumb from "../../components/layout/Breadcrumb";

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
      <Breadcrumb items={[{ label: "Home", path: "/" }, { label: "Community Gallery" }]} />

      <header style={styles.hero}>
        <span style={styles.heroBadge}>Community</span>
        <h1 style={styles.heroTitle}>Community Gallery</h1>
        <p style={styles.heroSub}>Real builds from real makers. Share your upcycled creations and get inspired.</p>
        <Link to="/blueprints" style={styles.heroCta}>Share Your Build</Link>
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
              ...(activeFilter === filter ? styles.filterChipActive : null),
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
                  <span style={styles.likes}>&#9829; {post.likes}</span>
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
    minHeight: "calc(100vh - 4rem)",
    background: colors.background,
    paddingBottom: "2.75rem",
    fontFamily: fonts.primary,
  },
  hero: {
    textAlign: "center",
    padding: "2.9rem 2.5rem 1.75rem",
    display: "flex",
    flexDirection: "column",
    alignItems: "center",
    gap: "0.6rem",
  },
  heroBadge: {
    fontSize: fontSizes.xs,
    fontWeight: fontWeights.bold,
    letterSpacing: "0.1em",
    textTransform: "uppercase",
    color: colors.primary,
    background: colors.successBg,
    borderRadius: "999px",
    padding: "0.3rem 0.75rem",
  },
  heroTitle: {
    margin: 0,
    color: colors.text,
    fontSize: "clamp(2rem, 5vw, 3rem)",
    fontWeight: fontWeights.bold,
    letterSpacing: "-0.03em",
  },
  heroSub: {
    margin: 0,
    maxWidth: "35rem",
    color: colors.textMuted,
    fontSize: fontSizes.base,
    lineHeight: 1.6,
  },
  heroCta: {
    marginTop: "0.5rem",
    textDecoration: "none",
    background: colors.primary,
    color: colors.card,
    borderRadius: "0.625rem",
    padding: "0.7rem 1.1rem",
    fontWeight: fontWeights.bold,
    fontSize: fontSizes.sm,
  },
  statsWrap: {
    maxWidth: "68.75rem",
    margin: "0 auto",
    padding: "0 2.5rem 1.1rem",
    display: "grid",
    gridTemplateColumns: "1fr auto 1fr auto 1fr",
    alignItems: "stretch",
  },
  statBlock: {
    background: colors.card,
    border: `1px solid ${colors.border}`,
    borderRadius: "0.75rem",
    minHeight: "5.75rem",
    display: "flex",
    flexDirection: "column",
    alignItems: "center",
    justifyContent: "center",
  },
  statDivider: {
    width: "0.75rem",
  },
  statValue: {
    margin: 0,
    color: colors.text,
    fontSize: "1.75rem",
    fontWeight: fontWeights.bold,
  },
  statLabel: {
    margin: 0,
    color: colors.textMuted,
    fontSize: fontSizes.sm,
  },
  filterRow: {
    maxWidth: "68.75rem",
    margin: "0 auto",
    padding: "0.5rem 2.5rem 1.1rem",
    display: "flex",
    gap: "0.6rem",
    overflowX: "auto",
  },
  filterChip: {
    border: `1px solid ${colors.border}`,
    background: colors.card,
    color: colors.textDark,
    borderRadius: "999px",
    padding: "0.45rem 0.75rem",
    fontSize: fontSizes.sm,
    fontWeight: fontWeights.medium,
    cursor: "pointer",
    whiteSpace: "nowrap",
    fontFamily: fonts.primary,
  },
  filterChipActive: {
    borderColor: colors.primary,
    background: colors.successBg,
    color: colors.primary,
    fontWeight: fontWeights.bold,
  },
  grid: {
    maxWidth: "81.25rem",
    margin: "0 auto",
    padding: "0 2.5rem",
    display: "grid",
    gridTemplateColumns: "repeat(auto-fill, minmax(18rem, 1fr))",
    gap: "1.25rem",
  },
  cardLink: {
    textDecoration: "none",
  },
  card: {
    background: colors.card,
    border: `1px solid ${colors.border}`,
    borderRadius: "0.875rem",
    overflow: "hidden",
    boxShadow: "0 0.625rem 1.5rem rgba(18, 39, 30, 0.08)",
  },
  cardImage: {
    width: "100%",
    height: "13.125rem",
    objectFit: "cover",
  },
  cardBody: {
    padding: "0.8rem",
  },
  cardHead: {
    display: "flex",
    justifyContent: "space-between",
    alignItems: "flex-start",
    gap: "0.5rem",
    marginBottom: "0.6rem",
  },
  authorBlock: {
    display: "flex",
    alignItems: "center",
    gap: "0.5rem",
  },
  avatar: {
    width: "1.875rem",
    height: "1.875rem",
    borderRadius: "50%",
    display: "inline-flex",
    alignItems: "center",
    justifyContent: "center",
    color: colors.text,
    fontSize: fontSizes.xs,
    fontWeight: fontWeights.bold,
  },
  authorName: {
    margin: 0,
    fontSize: fontSizes.sm,
    color: colors.text,
    fontWeight: fontWeights.bold,
  },
  blueprintName: {
    margin: 0,
    fontSize: fontSizes.xs,
    color: colors.textMuted,
  },
  categoryTag: {
    background: colors.successBg,
    color: colors.primary,
    borderRadius: "999px",
    padding: "0.2rem 0.55rem",
    fontSize: fontSizes.xs,
    fontWeight: fontWeights.bold,
    whiteSpace: "nowrap",
  },
  caption: {
    margin: "0 0 0.6rem",
    color: colors.textDark,
    fontSize: fontSizes.sm,
    lineHeight: 1.5,
  },
  cardFoot: {
    borderTop: `1px solid ${colors.borderLight}`,
    paddingTop: "0.5rem",
    display: "flex",
    justifyContent: "space-between",
  },
  likes: {
    color: colors.textMuted,
    fontSize: fontSizes.sm,
    fontWeight: fontWeights.medium,
  },
  points: {
    color: colors.primary,
    fontSize: fontSizes.sm,
    fontWeight: fontWeights.bold,
  },
};

export default GalleryPage;
