import React from "react";
import { Link } from "react-router-dom";
import { colors } from "../../assets/palette";
import { fonts, fontSizes, fontWeights, typographyPresets } from "../../assets/fonts";
import { blockTheme, createButtonStyle } from "../../assets/styleHelpers";
import heroImage from "../../assets/images/hero-voxel-recraft.png";

const TRANSITION_FAST = "150ms ease";

function GalleryPreviewSection({ posts }) {
  if (!posts || posts.length === 0) {
    return (
      <section style={styles.section}>
        <div style={styles.inner}>
          <span style={styles.sectionTag}>COMMUNITY GALLERY</span>
          <h2 style={styles.sectionTitle}>Recent upcycles from the community</h2>
          <p style={styles.emptyText}>No gallery posts yet.</p>
        </div>
      </section>
    );
  }

  return (
    <section style={styles.section}>
      <div style={styles.inner}>
        <div style={styles.sectionHeader}>
          <div>
            <span style={styles.sectionTag}>COMMUNITY GALLERY</span>
            <h2 style={styles.sectionTitle}>Recent upcycles from the community</h2>
            <p style={styles.sectionSub}>Real people, real trash turned into real treasure</p>
          </div>
          <Link to="/gallery" style={styles.viewAllLink}>
            View all
          </Link>
        </div>
        <div style={styles.grid}>
          {posts.map((post) => (
            <Link key={post.id} to={`/gallery/${post.id}`} style={styles.cardLink}>
              <article style={styles.card}>
                <img
                  src={post.afterImg || heroImage}
                  alt={post.project}
                  style={styles.cardImage}
                />
                <div style={styles.cardBody}>
                  <h3 style={styles.cardUser}>{post.project}</h3>
                  <p style={styles.cardItem}>by {post.author}</p>
                  <p style={styles.pointsText}>{post.likes} likes</p>
                </div>
              </article>
            </Link>
          ))}
        </div>
      </div>
    </section>
  );
}

const styles = {
  section: {
    width: "100%",
    padding: "44px 0",
  },
  inner: {
    maxWidth: "1200px",
    margin: "0 auto",
    padding: "0 40px",
  },
  sectionHeader: {
    display: "flex",
    alignItems: "flex-start",
    justifyContent: "space-between",
    marginBottom: "26px",
    flexWrap: "wrap",
    gap: "12px",
  },
  sectionTag: {
    ...typographyPresets.sectionTag,
    display: "block",
    marginBottom: "6px",
  },
  sectionTitle: {
    ...typographyPresets.sectionTitle,
    margin: "0 0 6px",
  },
  sectionSub: {
    ...typographyPresets.sectionSub,
    margin: 0,
  },
  viewAllLink: {
    ...createButtonStyle("ghost"),
    color: colors.primary,
    fontSize: fontSizes.sm,
    fontWeight: fontWeights.bold,
    textDecoration: "none",
    fontFamily: fonts.primary,
    transition: `color ${TRANSITION_FAST}`,
  },
  grid: {
    display: "grid",
    gap: "14px",
    gridTemplateColumns: "repeat(auto-fit, minmax(260px, 1fr))",
  },
  cardLink: {
    textDecoration: "none",
    display: "block",
  },
  card: {
    background: colors.card,
    border: blockTheme.border,
    borderRadius: blockTheme.radius,
    boxShadow: blockTheme.shadow,
    overflow: "hidden",
    transition: `box-shadow ${TRANSITION_FAST}, transform ${TRANSITION_FAST}`,
  },
  cardImage: {
    width: "100%",
    height: "180px",
    objectFit: "cover",
    display: "block",
  },
  cardBody: {
    padding: "12px",
  },
  cardUser: {
    margin: "0 0 2px",
    color: colors.black,
    fontSize: fontSizes.sm,
    fontWeight: fontWeights.semibold,
    fontFamily: fonts.primary,
  },
  cardItem: {
    margin: "0 0 2px",
    color: colors.textLight,
    fontSize: fontSizes.xs,
    fontFamily: fonts.primary,
  },
  pointsText: {
    margin: 0,
    color: colors.warmAccent,
    fontSize: fontSizes.xs,
    fontWeight: fontWeights.bold,
    fontFamily: fonts.primary,
  },
  emptyText: {
    color: colors.textLight,
    fontSize: fontSizes.sm,
    fontFamily: fonts.primary,
  },
};

export default GalleryPreviewSection;
