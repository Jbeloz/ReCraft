import React, { useEffect, useState } from "react";
import { Link, useParams } from "react-router-dom";
import { fetchGalleryPostById, fetchGalleryPosts } from "../../api";
import { colors } from "../../assets/palette";
import { fonts, fontSizes, fontWeights } from "../../assets/fonts";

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
      <nav style={styles.breadcrumb}>
        <Link to="/" style={styles.breadcrumbLink}>Home</Link>
        <span style={styles.breadcrumbSep}>›</span>
        <Link to="/gallery" style={styles.breadcrumbLink}>Community Gallery</Link>
        <span style={styles.breadcrumbSep}>›</span>
        <span style={styles.breadcrumbCurrent}>{post.blueprint}</span>
      </nav>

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

            <button type="button" onClick={prev} style={{ ...styles.arrow, left: "10px" }}>‹</button>
            <button type="button" onClick={next} style={{ ...styles.arrow, right: "10px" }}>›</button>
          </div>

          <div style={styles.thumbRow}>
            {images.map((image, index) => (
              <button
                key={`${image}-${index}`}
                type="button"
                style={{
                  ...styles.thumbBtn,
                  borderColor: activeIndex === index ? colors.primary : colors.border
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
            <Link to="/blueprints" style={styles.blueprintLink}>View Blueprint Library</Link>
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
            <button type="button" style={styles.actionPrimary}>♥ Like</button>
            <button type="button" style={styles.actionSecondary}>Report</button>
          </div>

          <Link to="/blueprints" style={styles.tryBtn}>Try This Blueprint</Link>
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
    minHeight: "calc(100vh - 58px)",
    background: colors.background,
    fontFamily: fonts.primary,
    paddingBottom: "40px"
  },
  infoState: {
    margin: 0,
    padding: "40px 8vw",
    fontSize: fontSizes.base,
    color: colors.textMuted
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
  mainRow: {
    maxWidth: "1220px",
    margin: "0 auto",
    padding: "26px 8vw",
    display: "grid",
    gridTemplateColumns: "2fr 1fr",
    gap: "24px"
  },
  carouselWrap: {
    minWidth: 0
  },
  heroWrap: {
    position: "relative",
    height: "520px",
    borderRadius: "16px",
    overflow: "hidden",
    boxShadow: "0 18px 34px rgba(13, 33, 24, 0.18)"
  },
  heroImage: {
    width: "100%",
    height: "100%",
    objectFit: "cover"
  },
  heroOverlay: {
    position: "absolute",
    inset: 0,
    background: "linear-gradient(180deg, rgba(8,20,15,0.15) 0%, rgba(8,20,15,0.68) 82%)"
  },
  storyTag: {
    position: "absolute",
    top: "14px",
    left: "14px",
    background: "rgba(255,255,255,0.2)",
    backdropFilter: "blur(5px)",
    color: colors.card,
    border: "1px solid rgba(255,255,255,0.35)",
    borderRadius: "999px",
    padding: "6px 11px",
    fontSize: fontSizes.xs,
    fontWeight: fontWeights.bold
  },
  storyCaption: {
    position: "absolute",
    left: "20px",
    right: "20px",
    bottom: "20px"
  },
  storyTitle: {
    margin: "0 0 4px",
    color: colors.card,
    fontSize: "32px",
    fontWeight: fontWeights.bold
  },
  storyNote: {
    margin: 0,
    color: "rgba(255,255,255,0.86)",
    fontSize: fontSizes.sm
  },
  arrow: {
    position: "absolute",
    top: "50%",
    transform: "translateY(-50%)",
    width: "38px",
    height: "38px",
    borderRadius: "50%",
    border: "1px solid rgba(255,255,255,0.4)",
    background: "rgba(0,0,0,0.35)",
    color: colors.card,
    fontSize: "24px",
    cursor: "pointer"
  },
  thumbRow: {
    display: "grid",
    gridTemplateColumns: "repeat(auto-fill, minmax(120px, 1fr))",
    gap: "10px",
    marginTop: "12px"
  },
  thumbBtn: {
    border: `2px solid ${colors.border}`,
    borderRadius: "10px",
    overflow: "hidden",
    padding: 0,
    background: colors.card,
    cursor: "pointer"
  },
  thumbImage: {
    width: "100%",
    height: "74px",
    objectFit: "cover",
    display: "block"
  },
  aside: {
    display: "flex",
    flexDirection: "column",
    gap: "12px"
  },
  userCard: {
    background: colors.card,
    border: `1px solid ${colors.border}`,
    borderRadius: "12px",
    padding: "14px"
  },
  userHead: {
    display: "flex",
    alignItems: "center",
    gap: "10px",
    marginBottom: "10px"
  },
  avatar: {
    width: "44px",
    height: "44px",
    borderRadius: "50%",
    display: "inline-flex",
    alignItems: "center",
    justifyContent: "center",
    color: colors.text,
    fontWeight: fontWeights.bold
  },
  userName: {
    margin: 0,
    color: colors.text,
    fontSize: fontSizes.base,
    fontWeight: fontWeights.bold
  },
  meta: {
    margin: 0,
    color: colors.textMuted,
    fontSize: fontSizes.sm
  },
  badgeRow: {
    display: "flex",
    gap: "8px",
    marginBottom: "10px"
  },
  badge: {
    background: colors.successBg,
    color: colors.primary,
    borderRadius: "999px",
    padding: "4px 10px",
    fontSize: fontSizes.xs,
    fontWeight: fontWeights.bold
  },
  verified: {
    background: colors.infoBg,
    color: colors.info,
    borderRadius: "999px",
    padding: "4px 10px",
    fontSize: fontSizes.xs,
    fontWeight: fontWeights.bold
  },
  blueprintLink: {
    color: colors.primary,
    fontSize: fontSizes.sm,
    fontWeight: fontWeights.semibold,
    textDecoration: "none"
  },
  infoCard: {
    background: colors.card,
    border: `1px solid ${colors.border}`,
    borderRadius: "12px",
    padding: "14px"
  },
  infoTitle: {
    margin: "0 0 6px",
    color: colors.text,
    fontSize: fontSizes.sm,
    fontWeight: fontWeights.bold
  },
  infoText: {
    margin: 0,
    color: colors.textDark,
    fontSize: fontSizes.sm,
    lineHeight: 1.55
  },
  statRow: {
    display: "grid",
    gridTemplateColumns: "1fr 1fr",
    gap: "8px"
  },
  statCard: {
    background: colors.card,
    border: `1px solid ${colors.border}`,
    borderRadius: "12px",
    textAlign: "center",
    padding: "12px"
  },
  statValue: {
    margin: 0,
    fontSize: fontSizes.xl,
    color: colors.text,
    fontWeight: fontWeights.bold
  },
  statLabel: {
    margin: 0,
    fontSize: fontSizes.xs,
    color: colors.textMuted
  },
  actionRow: {
    display: "grid",
    gridTemplateColumns: "1fr 1fr",
    gap: "8px"
  },
  actionPrimary: {
    border: `1px solid ${colors.primary}`,
    background: colors.successBg,
    color: colors.primary,
    borderRadius: "10px",
    padding: "10px",
    cursor: "pointer",
    fontWeight: fontWeights.bold
  },
  actionSecondary: {
    border: `1px solid ${colors.border}`,
    background: colors.card,
    color: colors.textDark,
    borderRadius: "10px",
    padding: "10px",
    cursor: "pointer",
    fontWeight: fontWeights.semibold
  },
  tryBtn: {
    textDecoration: "none",
    textAlign: "center",
    background: colors.primary,
    color: colors.card,
    borderRadius: "10px",
    padding: "12px",
    fontWeight: fontWeights.bold
  },
  moreSection: {
    maxWidth: "1220px",
    margin: "0 auto",
    padding: "0 8vw"
  },
  moreTitle: {
    margin: "4px 0 12px",
    color: colors.text,
    fontSize: fontSizes["2xl"],
    fontWeight: fontWeights.bold
  },
  moreGrid: {
    display: "grid",
    gridTemplateColumns: "repeat(auto-fill, minmax(230px, 1fr))",
    gap: "14px"
  },
  relatedLink: {
    textDecoration: "none"
  },
  relatedCard: {
    background: colors.card,
    border: `1px solid ${colors.border}`,
    borderRadius: "12px",
    overflow: "hidden"
  },
  relatedImage: {
    width: "100%",
    height: "140px",
    objectFit: "cover"
  },
  relatedBody: {
    padding: "10px"
  },
  relatedBlueprint: {
    margin: "0 0 2px",
    color: colors.text,
    fontSize: fontSizes.sm,
    fontWeight: fontWeights.semibold
  },
  relatedUser: {
    margin: 0,
    color: colors.textMuted,
    fontSize: fontSizes.xs
  }
};

export default GalleryPostPage;
