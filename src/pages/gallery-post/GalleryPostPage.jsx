import React, { useEffect, useState } from "react";
import { Link, useParams } from "react-router-dom";
import { fetchGalleryPostById, fetchGalleryPosts } from "../../api";
import { colors } from "../../assets/palette";
import { fonts, fontSizes, fontWeights } from "../../assets/fonts";
import Breadcrumb from "../../components/layout/Breadcrumb";

function GalleryPostPage() {
  const { id } = useParams();
  const [post, setPost] = useState(null);
  const [allPosts, setAllPosts] = useState([]);
  const [loading, setLoading] = useState(true);
  const [activeIndex, setActiveIndex] = useState(0);

  useEffect(() => {
    setLoading(true);
    fetchGalleryPostById(id).then((data) => {
      setPost(data);
      setActiveIndex(0);
      setLoading(false);
    });
    fetchGalleryPosts().then((data) => setAllPosts(data));
  }, [id]);

  if (loading) {
    return (
      <main style={styles.page}>
        <p style={styles.infoState}>Loading post...</p>
      </main>
    );
  }

  if (!post) {
    return (
      <main style={styles.page}>
        <p style={styles.infoState}>Post not found.</p>
      </main>
    );
  }

  const images = post.galleryImages && post.galleryImages.length > 0 ? post.galleryImages : [post.afterImg];
  const currentImage = images[activeIndex];
  const relatedPosts = allPosts.filter((item) => item.id !== post.id).slice(0, 3);

  const next = () => setActiveIndex((prev) => (prev + 1) % images.length);
  const prev = () => setActiveIndex((prev) => (prev - 1 + images.length) % images.length);

  return (
    <main style={styles.page}>
      <Breadcrumb
        items={[
          { label: "Home", path: "/" },
          { label: "Community Gallery", path: "/gallery" },
          { label: post.blueprint },
        ]}
      />

      <section style={styles.mainRow}>
        <article style={styles.carouselWrap}>
          <div style={styles.heroWrap}>
            <img src={currentImage} alt={post.blueprint} style={styles.heroImage} />
            <div style={styles.heroOverlay} />
            <span style={styles.storyTag}>{post.category}</span>
            <div style={styles.storyCaption}>
              <h1 style={styles.storyTitle}>{post.blueprint}</h1>
              <p style={styles.storyNote}>{post.note}</p>
            </div>

            <button type="button" onClick={prev} style={{ ...styles.arrow, left: "0.625rem" }}>
              ‹
            </button>
            <button type="button" onClick={next} style={{ ...styles.arrow, right: "0.625rem" }}>
              ›
            </button>
          </div>

          <div style={styles.thumbRow}>
            {images.map((image, index) => (
              <button
                key={`${image}-${index}`}
                type="button"
                style={{
                  ...styles.thumbBtn,
                  borderColor: activeIndex === index ? colors.primary : colors.border,
                }}
                onClick={() => setActiveIndex(index)}
              >
                <img src={image} alt={`Slide ${index + 1}`} style={styles.thumbImage} />
              </button>
            ))}
          </div>
        </article>

        <aside style={styles.aside}>
          <div style={styles.userCard}>
            <div style={styles.userHead}>
              <span style={{ ...styles.avatar, background: post.avatarBg }}>{post.avatar}</span>
              <div>
                <p style={styles.userName}>{post.user}</p>
                <p style={styles.meta}>Community Builder</p>
              </div>
            </div>
            <div style={styles.badgeRow}>
              <span style={styles.badge}>{post.category}</span>
              {post.verified ? <span style={styles.verified}>Verified</span> : null}
            </div>
            <Link to="/blueprints" style={styles.blueprintLink}>
              View Blueprint Library
            </Link>
          </div>

          <div style={styles.infoCard}>
            <p style={styles.infoTitle}>Builder Note</p>
            <p style={styles.infoText}>{post.caption}</p>
          </div>

          <div style={styles.statRow}>
            <div style={styles.statCard}>
              <p style={styles.statValue}>{post.likes}</p>
              <p style={styles.statLabel}>Likes</p>
            </div>
            <div style={styles.statCard}>
              <p style={styles.statValue}>{post.ecoPoints}</p>
              <p style={styles.statLabel}>Eco Points</p>
            </div>
          </div>

          <div style={styles.actionRow}>
            <button type="button" style={styles.actionPrimary}>
              ♥ Like
            </button>
            <button type="button" style={styles.actionSecondary}>
              Report
            </button>
          </div>

          <Link to="/blueprints" style={styles.tryBtn}>
            Try This Blueprint
          </Link>
        </aside>
      </section>

      <section style={styles.moreSection}>
        <h2 style={styles.moreTitle}>More from the Community</h2>
        <div style={styles.moreGrid}>
          {relatedPosts.map((item) => (
            <Link key={item.id} to={`/gallery/${item.id}`} style={styles.relatedLink}>
              <article style={styles.relatedCard}>
                <img src={item.afterImg} alt={item.blueprint} style={styles.relatedImage} />
                <div style={styles.relatedBody}>
                  <p style={styles.relatedBlueprint}>{item.blueprint}</p>
                  <p style={styles.relatedUser}>by {item.user}</p>
                </div>
              </article>
            </Link>
          ))}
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
    paddingBottom: "2.5rem",
  },
  infoState: {
    margin: 0,
    padding: "2.5rem 2.5rem",
    fontSize: fontSizes.base,
    color: colors.textMuted,
  },
  mainRow: {
    maxWidth: "76.25rem",
    margin: "0 auto",
    padding: "1.625rem 2.5rem",
    display: "grid",
    gridTemplateColumns: "2fr 1fr",
    gap: "1.5rem",
  },
  carouselWrap: {
    minWidth: 0,
  },
  heroWrap: {
    position: "relative",
    height: "32.5rem",
    borderRadius: "1rem",
    overflow: "hidden",
    boxShadow: "0 1.125rem 2.125rem rgba(13, 33, 24, 0.18)",
  },
  heroImage: {
    width: "100%",
    height: "100%",
    objectFit: "cover",
  },
  heroOverlay: {
    position: "absolute",
    inset: 0,
    background: "linear-gradient(180deg, rgba(8,20,15,0.15) 0%, rgba(8,20,15,0.68) 82%)",
  },
  storyTag: {
    position: "absolute",
    top: "0.875rem",
    left: "0.875rem",
    background: "rgba(255,255,255,0.2)",
    backdropFilter: "blur(5px)",
    color: colors.card,
    border: "1px solid rgba(255,255,255,0.35)",
    borderRadius: "999px",
    padding: "0.375rem 0.6875rem",
    fontSize: fontSizes.xs,
    fontWeight: fontWeights.bold,
  },
  storyCaption: {
    position: "absolute",
    left: "1.25rem",
    right: "1.25rem",
    bottom: "1.25rem",
  },
  storyTitle: {
    margin: "0 0 0.25rem",
    color: colors.card,
    fontSize: fontSizes["2xl"],
    fontWeight: fontWeights.bold,
  },
  storyNote: {
    margin: 0,
    color: "rgba(255,255,255,0.86)",
    fontSize: fontSizes.sm,
  },
  arrow: {
    position: "absolute",
    top: "50%",
    transform: "translateY(-50%)",
    width: "2.375rem",
    height: "2.375rem",
    borderRadius: "50%",
    border: "1px solid rgba(255,255,255,0.4)",
    background: "rgba(0,0,0,0.35)",
    color: colors.card,
    fontSize: fontSizes["2xl"],
    cursor: "pointer",
  },
  thumbRow: {
    display: "grid",
    gridTemplateColumns: "repeat(auto-fill, minmax(7.5rem, 1fr))",
    gap: "0.625rem",
    marginTop: "0.75rem",
  },
  thumbBtn: {
    border: `2px solid ${colors.border}`,
    borderRadius: "0.625rem",
    overflow: "hidden",
    padding: 0,
    background: colors.card,
    cursor: "pointer",
  },
  thumbImage: {
    width: "100%",
    height: "4.625rem",
    objectFit: "cover",
    display: "block",
  },
  aside: {
    display: "flex",
    flexDirection: "column",
    gap: "0.75rem",
  },
  userCard: {
    background: colors.card,
    border: `1px solid ${colors.border}`,
    borderRadius: "0.75rem",
    padding: "0.875rem",
  },
  userHead: {
    display: "flex",
    alignItems: "center",
    gap: "0.625rem",
    marginBottom: "0.625rem",
  },
  avatar: {
    width: "2.75rem",
    height: "2.75rem",
    borderRadius: "50%",
    display: "inline-flex",
    alignItems: "center",
    justifyContent: "center",
    color: colors.text,
    fontWeight: fontWeights.bold,
    fontSize: fontSizes.base,
  },
  userName: {
    margin: 0,
    color: colors.text,
    fontSize: fontSizes.base,
    fontWeight: fontWeights.bold,
  },
  meta: {
    margin: 0,
    color: colors.textMuted,
    fontSize: fontSizes.sm,
  },
  badgeRow: {
    display: "flex",
    gap: "0.5rem",
    marginBottom: "0.625rem",
  },
  badge: {
    background: colors.successBg,
    color: colors.primary,
    borderRadius: "999px",
    padding: "0.25rem 0.625rem",
    fontSize: fontSizes.xs,
    fontWeight: fontWeights.bold,
  },
  verified: {
    background: colors.infoBg,
    color: colors.info,
    borderRadius: "999px",
    padding: "0.25rem 0.625rem",
    fontSize: fontSizes.xs,
    fontWeight: fontWeights.bold,
  },
  blueprintLink: {
    color: colors.primary,
    fontSize: fontSizes.sm,
    fontWeight: fontWeights.semibold,
    textDecoration: "none",
  },
  infoCard: {
    background: colors.card,
    border: `1px solid ${colors.border}`,
    borderRadius: "0.75rem",
    padding: "0.875rem",
  },
  infoTitle: {
    margin: "0 0 0.375rem",
    color: colors.text,
    fontSize: fontSizes.sm,
    fontWeight: fontWeights.bold,
  },
  infoText: {
    margin: 0,
    color: colors.textDark,
    fontSize: fontSizes.sm,
    lineHeight: 1.55,
  },
  statRow: {
    display: "grid",
    gridTemplateColumns: "1fr 1fr",
    gap: "0.5rem",
  },
  statCard: {
    background: colors.card,
    border: `1px solid ${colors.border}`,
    borderRadius: "0.75rem",
    textAlign: "center",
    padding: "0.75rem",
  },
  statValue: {
    margin: 0,
    fontSize: fontSizes.xl,
    color: colors.text,
    fontWeight: fontWeights.bold,
  },
  statLabel: {
    margin: 0,
    fontSize: fontSizes.xs,
    color: colors.textMuted,
  },
  actionRow: {
    display: "grid",
    gridTemplateColumns: "1fr 1fr",
    gap: "0.5rem",
  },
  actionPrimary: {
    border: `1px solid ${colors.primary}`,
    background: colors.successBg,
    color: colors.primary,
    borderRadius: "0.625rem",
    padding: "0.625rem",
    cursor: "pointer",
    fontWeight: fontWeights.bold,
    fontSize: fontSizes.sm,
  },
  actionSecondary: {
    border: `1px solid ${colors.border}`,
    background: colors.card,
    color: colors.textDark,
    borderRadius: "0.625rem",
    padding: "0.625rem",
    cursor: "pointer",
    fontWeight: fontWeights.semibold,
    fontSize: fontSizes.sm,
  },
  tryBtn: {
    textDecoration: "none",
    textAlign: "center",
    background: colors.primary,
    color: colors.card,
    borderRadius: "0.625rem",
    padding: "0.75rem",
    fontWeight: fontWeights.bold,
    fontSize: fontSizes.sm,
  },
  moreSection: {
    maxWidth: "76.25rem",
    margin: "0 auto",
    padding: "0 2.5rem",
  },
  moreTitle: {
    margin: "0.25rem 0 0.75rem",
    color: colors.text,
    fontSize: fontSizes["2xl"],
    fontWeight: fontWeights.bold,
  },
  moreGrid: {
    display: "grid",
    gridTemplateColumns: "repeat(auto-fill, minmax(14.375rem, 1fr))",
    gap: "0.875rem",
  },
  relatedLink: {
    textDecoration: "none",
  },
  relatedCard: {
    background: colors.card,
    border: `1px solid ${colors.border}`,
    borderRadius: "0.75rem",
    overflow: "hidden",
  },
  relatedImage: {
    width: "100%",
    height: "8.75rem",
    objectFit: "cover",
  },
  relatedBody: {
    padding: "0.625rem",
  },
  relatedBlueprint: {
    margin: "0 0 0.125rem",
    color: colors.text,
    fontSize: fontSizes.sm,
    fontWeight: fontWeights.semibold,
  },
  relatedUser: {
    margin: 0,
    color: colors.textMuted,
    fontSize: fontSizes.xs,
  },
};

export default GalleryPostPage;
