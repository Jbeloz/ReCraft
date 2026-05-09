import React, { useEffect, useMemo, useState } from "react";
import { Link, useNavigate } from "react-router-dom";
import { fetchGalleryPosts } from "../../api";
import { clearUser, loadUser, syncUserFromSession } from "../../api/users";
import { colors } from "../../assets/palette";
import { fonts, fontSizes, fontWeights } from "../../assets/fonts";
import Breadcrumb from "../../components/layout/Breadcrumb";

const BADGES = [
  { id: "starter", label: "Starter Maker", requirement: ({ ecoPoints }) => ecoPoints >= 0 },
  { id: "upcycler", label: "Creative Upcycler", requirement: ({ ecoPoints }) => ecoPoints >= 100 },
  { id: "gallery", label: "Gallery Builder", requirement: ({ posts }) => posts.length >= 1 },
  { id: "master", label: "Block Master", requirement: ({ ecoPoints, posts }) => ecoPoints >= 500 && posts.length >= 3 },
];

function ProfilePage() {
  const [user, setUser] = useState(() => loadUser());
  const [posts, setPosts] = useState([]);
  const navigate = useNavigate();

  useEffect(() => {
    fetchGalleryPosts().then((data) => setPosts(data));
  }, []);

  useEffect(() => {
    let mounted = true;

    const hydrateUser = async () => {
      const resolvedUser = await syncUserFromSession();
      if (mounted) {
        setUser(resolvedUser);
      }
    };

    hydrateUser();

    return () => {
      mounted = false;
    };
  }, []);

  const level = useMemo(() => {
    if (!user) return 1;
    return Math.max(1, Math.floor((user.ecoPoints || 0) / 100) + 1);
  }, [user]);

  const progress = user ? (user.ecoPoints || 0) % 100 : 0;
  const earnedContext = { ecoPoints: user?.ecoPoints || 0, posts };

  if (!user) {
    return (
      <main style={styles.page}>
        <div style={styles.emptyCard}>
          <h1 style={styles.emptyTitle}>Your profile is empty</h1>
          <p style={styles.emptySub}>Sign in to track your eco points, badges, and builds.</p>
          <Link to="/auth" style={styles.emptyCta}>
            Go to Sign In
          </Link>
        </div>
      </main>
    );
  }

  const handleLogout = async () => {
    try {
      await clearUser();
    } catch {
      // Keep UX responsive even if remote sign-out fails.
    }
    setUser(null);
    navigate("/");
  };

  return (
    <main style={styles.page}>
      <Breadcrumb items={[{ label: "Home", path: "/" }, { label: "Profile" }]} />

      <section style={styles.headerCard}>
        <div style={styles.headerLeft}>
          <span style={styles.avatar}>{user.initials || "US"}</span>
          <div>
            <h1 style={styles.name}>{user.name}</h1>
            <p style={styles.email}>{user.email}</p>
            <span style={styles.levelBadge}>Level {level}</span>
          </div>
        </div>
        <button type="button" style={styles.logoutBtn} onClick={handleLogout}>
          Sign Out
        </button>
      </section>

      <section style={styles.statsCard}>
        <div style={styles.statGrid}>
          <div style={styles.statBlock}>
            <p style={styles.statValue}>{user.ecoPoints || 0}</p>
            <p style={styles.statLabel}>Eco Points</p>
          </div>
          <div style={styles.statBlock}>
            <p style={styles.statValue}>{posts.length}</p>
            <p style={styles.statLabel}>Builds</p>
          </div>
          <div style={styles.statBlock}>
            <p style={styles.statValue}>{posts.length}</p>
            <p style={styles.statLabel}>Gallery Posts</p>
          </div>
          <div style={styles.statBlock}>
            <p style={styles.statValue}>{level}</p>
            <p style={styles.statLabel}>Level</p>
          </div>
        </div>
        <div style={styles.progressWrap}>
          <div style={{ ...styles.progressFill, width: `${progress}%` }} />
        </div>
      </section>

      <section style={styles.section}>
        <h2 style={styles.sectionTitle}>Badges</h2>
        <div style={styles.badgesGrid}>
          {BADGES.map((badge) => (
            <article
              key={badge.id}
              style={{
                ...styles.badgeCard,
                opacity: badge.requirement(earnedContext) ? 1 : 0.5,
              }}
            >
              <p style={styles.badgeName}>{badge.label}</p>
              <p style={styles.badgeState}>{badge.requirement(earnedContext) ? "Earned" : "Locked"}</p>
            </article>
          ))}
        </div>
      </section>

      <section style={styles.section}>
        <div style={styles.buildsHead}>
          <h2 style={styles.sectionTitle}>My Builds</h2>
          <Link to="/gallery" style={styles.linkBtn}>
            See All
          </Link>
        </div>
        <div style={styles.buildsGrid}>
          {posts.slice(0, 3).map((post) => (
            <Link
              key={post.id}
              to={`/gallery/${post.id}`}
              style={styles.buildCardLink}
            >
              <article style={styles.buildCard}>
                <img src={post.afterImg} alt={post.blueprint} style={styles.buildImage} />
                <div style={styles.buildBody}>
                  <p style={styles.buildTitle}>{post.blueprint}</p>
                  <p style={styles.buildMeta}>
                    ♥ {post.likes} • +{post.ecoPoints} pts
                  </p>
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
    paddingBottom: "2.25rem",
    fontFamily: fonts.primary,
  },
  emptyCard: {
    maxWidth: "43.75rem",
    margin: "2.25rem auto",
    background: colors.card,
    border: `1px solid ${colors.border}`,
    borderRadius: "1rem",
    padding: "1.625rem",
    textAlign: "center",
  },
  emptyTitle: {
    margin: "0 0 0.5rem",
    color: colors.text,
    fontSize: fontSizes["3xl"],
    fontWeight: fontWeights.bold,
  },
  emptySub: {
    margin: "0 0 0.875rem",
    color: colors.textMuted,
    fontSize: fontSizes.base,
  },
  emptyCta: {
    textDecoration: "none",
    background: colors.primary,
    color: colors.card,
    borderRadius: "0.625rem",
    padding: "0.625rem 1rem",
    display: "inline-block",
    fontWeight: fontWeights.bold,
    fontSize: fontSizes.sm,
  },
  headerCard: {
    maxWidth: "68.75rem",
    margin: "1.25rem auto 0",
    padding: "0 2.5rem",
    display: "flex",
    alignItems: "center",
    justifyContent: "space-between",
    background: colors.card,
    border: `1px solid ${colors.border}`,
    borderRadius: "1rem",
    minHeight: "8rem",
  },
  headerLeft: {
    display: "flex",
    alignItems: "center",
    gap: "0.875rem",
  },
  avatar: {
    width: "4.875rem",
    height: "4.875rem",
    borderRadius: "50%",
    background: "linear-gradient(145deg, #61bf8f 0%, #2f7a57 100%)",
    color: colors.card,
    fontSize: fontSizes["2xl"],
    fontWeight: fontWeights.bold,
    display: "inline-flex",
    alignItems: "center",
    justifyContent: "center",
  },
  name: {
    margin: "0 0 0.125rem",
    color: colors.text,
    fontSize: fontSizes["2xl"],
    fontWeight: fontWeights.bold,
  },
  email: {
    margin: "0 0 0.375rem",
    color: colors.textMuted,
    fontSize: fontSizes.sm,
  },
  levelBadge: {
    background: colors.successBg,
    color: colors.primary,
    borderRadius: "999px",
    padding: "0.25rem 0.625rem",
    fontSize: fontSizes.xs,
    fontWeight: fontWeights.bold,
  },
  logoutBtn: {
    border: `1px solid ${colors.border}`,
    background: colors.backgroundLight,
    color: colors.textDark,
    borderRadius: "0.625rem",
    padding: "0.625rem 0.875rem",
    cursor: "pointer",
    fontWeight: fontWeights.semibold,
    fontFamily: fonts.primary,
    fontSize: fontSizes.sm,
  },
  statsCard: {
    maxWidth: "68.75rem",
    margin: "0.875rem auto 0",
    padding: "0.875rem 2.5rem",
    background: colors.card,
    border: `1px solid ${colors.border}`,
    borderRadius: "0.875rem",
  },
  statGrid: {
    display: "grid",
    gridTemplateColumns: "repeat(4, minmax(0, 1fr))",
    gap: "0.5rem",
  },
  statBlock: {
    textAlign: "center",
    padding: "0.625rem",
  },
  statValue: {
    margin: 0,
    color: colors.text,
    fontSize: fontSizes["2xl"],
    fontWeight: fontWeights.bold,
  },
  statLabel: {
    margin: 0,
    color: colors.textMuted,
    fontSize: fontSizes.sm,
  },
  progressWrap: {
    marginTop: "0.5rem",
    width: "100%",
    height: "0.5rem",
    borderRadius: "999px",
    background: colors.borderLight,
    overflow: "hidden",
  },
  progressFill: {
    height: "100%",
    borderRadius: "999px",
    background: colors.primary,
  },
  section: {
    maxWidth: "68.75rem",
    margin: "1rem auto 0",
    padding: "0 2.5rem",
  },
  sectionTitle: {
    margin: "0 0 0.625rem",
    color: colors.text,
    fontSize: fontSizes.xl,
    fontWeight: fontWeights.bold,
  },
  badgesGrid: {
    display: "grid",
    gridTemplateColumns: "repeat(auto-fill, minmax(13.75rem, 1fr))",
    gap: "0.625rem",
  },
  badgeCard: {
    background: colors.card,
    border: `1px solid ${colors.border}`,
    borderRadius: "0.75rem",
    padding: "0.75rem",
  },
  badgeName: {
    margin: "0 0 0.25rem",
    color: colors.text,
    fontSize: fontSizes.sm,
    fontWeight: fontWeights.semibold,
  },
  badgeState: {
    margin: 0,
    color: colors.textMuted,
    fontSize: fontSizes.xs,
  },
  buildsHead: {
    display: "flex",
    alignItems: "center",
    justifyContent: "space-between",
    marginBottom: "0.5rem",
  },
  linkBtn: {
    textDecoration: "none",
    color: colors.primary,
    fontSize: fontSizes.sm,
    fontWeight: fontWeights.semibold,
  },
  buildsGrid: {
    display: "grid",
    gridTemplateColumns: "repeat(auto-fill, minmax(16.25rem, 1fr))",
    gap: "0.75rem",
  },
  buildCardLink: {
    textDecoration: "none",
  },
  buildCard: {
    background: colors.card,
    border: `1px solid ${colors.border}`,
    borderRadius: "0.75rem",
    overflow: "hidden",
  },
  buildImage: {
    width: "100%",
    height: "9.6875rem",
    objectFit: "cover",
  },
  buildBody: {
    padding: "0.625rem",
  },
  buildTitle: {
    margin: "0 0 0.125rem",
    color: colors.text,
    fontSize: fontSizes.sm,
    fontWeight: fontWeights.semibold,
  },
  buildMeta: {
    margin: 0,
    color: colors.textMuted,
    fontSize: fontSizes.xs,
  },
};

export default ProfilePage;
