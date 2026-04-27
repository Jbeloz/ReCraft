import React, { useEffect, useMemo, useState } from "react";
import { Link, useNavigate } from "react-router-dom";
import { fetchGalleryPosts } from "../../api";
import { clearUser, loadUser, syncUserFromSession } from "../../api/users";
import { colors } from "../../assets/palette";
import { fonts, fontSizes, fontWeights } from "../../assets/fonts";

const BADGES = [
  { id: "starter", label: "Starter Maker", earned: true },
  { id: "upcycler", label: "Creative Upcycler", earned: true },
  { id: "garden", label: "Garden Builder", earned: false },
  { id: "textile", label: "Textile Pro", earned: false }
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

  if (!user) {
    return (
      <main style={styles.page}>
        <div style={styles.emptyCard}>
          <h1 style={styles.emptyTitle}>Your profile is empty</h1>
          <p style={styles.emptySub}>Sign in to track your eco points, badges, and builds.</p>
          <Link to="/auth" style={styles.emptyCta}>Go to Sign In</Link>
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
      <nav style={styles.breadcrumb}>
        <Link to="/" style={styles.breadcrumbLink}>Home</Link>
        <span style={styles.breadcrumbSep}>›</span>
        <span style={styles.breadcrumbCurrent}>Profile</span>
      </nav>

      <section style={styles.headerCard}>
        <div style={styles.headerLeft}>
          <span style={styles.avatar}>{user.initials || "US"}</span>
          <div>
            <h1 style={styles.name}>{user.name}</h1>
            <p style={styles.email}>{user.email}</p>
            <span style={styles.levelBadge}>Level {level}</span>
          </div>
        </div>
        <button type="button" style={styles.logoutBtn} onClick={handleLogout}>Sign Out</button>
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
                opacity: badge.earned ? 1 : 0.5
              }}
            >
              <p style={styles.badgeName}>{badge.label}</p>
              <p style={styles.badgeState}>{badge.earned ? "Earned" : "Locked"}</p>
            </article>
          ))}
        </div>
      </section>

      <section style={styles.section}>
        <div style={styles.buildsHead}>
          <h2 style={styles.sectionTitle}>My Builds</h2>
          <Link to="/gallery" style={styles.linkBtn}>See All</Link>
        </div>
        <div style={styles.buildsGrid}>
          {posts.slice(0, 3).map((post) => (
            <Link key={post.id} to={`/gallery/${post.id}`} style={styles.buildCardLink}>
              <article style={styles.buildCard}>
                <img src={post.afterImg} alt={post.blueprint} style={styles.buildImage} />
                <div style={styles.buildBody}>
                  <p style={styles.buildTitle}>{post.blueprint}</p>
                  <p style={styles.buildMeta}>♥ {post.likes} • +{post.ecoPoints} pts</p>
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
    paddingBottom: "36px",
    fontFamily: fonts.primary
  },
  emptyCard: {
    maxWidth: "700px",
    margin: "36px auto",
    background: colors.card,
    border: `1px solid ${colors.border}`,
    borderRadius: "16px",
    padding: "26px",
    textAlign: "center"
  },
  emptyTitle: {
    margin: "0 0 8px",
    color: colors.text,
    fontSize: fontSizes["3xl"],
    fontWeight: fontWeights.bold
  },
  emptySub: {
    margin: "0 0 14px",
    color: colors.textMuted,
    fontSize: fontSizes.base
  },
  emptyCta: {
    textDecoration: "none",
    background: colors.primary,
    color: colors.card,
    borderRadius: "10px",
    padding: "10px 16px",
    display: "inline-block",
    fontWeight: fontWeights.bold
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
  headerCard: {
    maxWidth: "1100px",
    margin: "20px auto 0",
    padding: "0 8vw",
    display: "flex",
    alignItems: "center",
    justifyContent: "space-between",
    background: colors.card,
    border: `1px solid ${colors.border}`,
    borderRadius: "16px",
    minHeight: "128px"
  },
  headerLeft: {
    display: "flex",
    alignItems: "center",
    gap: "14px"
  },
  avatar: {
    width: "78px",
    height: "78px",
    borderRadius: "50%",
    background: "linear-gradient(145deg, #61bf8f 0%, #2f7a57 100%)",
    color: colors.card,
    fontSize: "28px",
    fontWeight: fontWeights.bold,
    display: "inline-flex",
    alignItems: "center",
    justifyContent: "center"
  },
  name: {
    margin: "0 0 2px",
    color: colors.text,
    fontSize: fontSizes["2xl"],
    fontWeight: fontWeights.bold
  },
  email: {
    margin: "0 0 6px",
    color: colors.textMuted,
    fontSize: fontSizes.sm
  },
  levelBadge: {
    background: colors.successBg,
    color: colors.primary,
    borderRadius: "999px",
    padding: "4px 10px",
    fontSize: fontSizes.xs,
    fontWeight: fontWeights.bold
  },
  logoutBtn: {
    border: `1px solid ${colors.border}`,
    background: colors.backgroundLight,
    color: colors.textDark,
    borderRadius: "10px",
    padding: "10px 14px",
    cursor: "pointer",
    fontWeight: fontWeights.semibold,
    fontFamily: fonts.primary
  },
  statsCard: {
    maxWidth: "1100px",
    margin: "14px auto 0",
    padding: "14px 8vw",
    background: colors.card,
    border: `1px solid ${colors.border}`,
    borderRadius: "14px"
  },
  statGrid: {
    display: "grid",
    gridTemplateColumns: "repeat(4, minmax(0, 1fr))",
    gap: "8px"
  },
  statBlock: {
    textAlign: "center",
    padding: "10px"
  },
  statValue: {
    margin: 0,
    color: colors.text,
    fontSize: fontSizes["2xl"],
    fontWeight: fontWeights.bold
  },
  statLabel: {
    margin: 0,
    color: colors.textMuted,
    fontSize: fontSizes.sm
  },
  progressWrap: {
    marginTop: "8px",
    width: "100%",
    height: "8px",
    borderRadius: "999px",
    background: colors.borderLight,
    overflow: "hidden"
  },
  progressFill: {
    height: "100%",
    borderRadius: "999px",
    background: colors.primary
  },
  section: {
    maxWidth: "1100px",
    margin: "16px auto 0",
    padding: "0 8vw"
  },
  sectionTitle: {
    margin: "0 0 10px",
    color: colors.text,
    fontSize: fontSizes.xl,
    fontWeight: fontWeights.bold
  },
  badgesGrid: {
    display: "grid",
    gridTemplateColumns: "repeat(auto-fill, minmax(220px, 1fr))",
    gap: "10px"
  },
  badgeCard: {
    background: colors.card,
    border: `1px solid ${colors.border}`,
    borderRadius: "12px",
    padding: "12px"
  },
  badgeName: {
    margin: "0 0 4px",
    color: colors.text,
    fontSize: fontSizes.sm,
    fontWeight: fontWeights.semibold
  },
  badgeState: {
    margin: 0,
    color: colors.textMuted,
    fontSize: fontSizes.xs
  },
  buildsHead: {
    display: "flex",
    alignItems: "center",
    justifyContent: "space-between",
    marginBottom: "8px"
  },
  linkBtn: {
    textDecoration: "none",
    color: colors.primary,
    fontSize: fontSizes.sm,
    fontWeight: fontWeights.semibold
  },
  buildsGrid: {
    display: "grid",
    gridTemplateColumns: "repeat(auto-fill, minmax(260px, 1fr))",
    gap: "12px"
  },
  buildCardLink: {
    textDecoration: "none"
  },
  buildCard: {
    background: colors.card,
    border: `1px solid ${colors.border}`,
    borderRadius: "12px",
    overflow: "hidden"
  },
  buildImage: {
    width: "100%",
    height: "155px",
    objectFit: "cover"
  },
  buildBody: {
    padding: "10px"
  },
  buildTitle: {
    margin: "0 0 2px",
    color: colors.text,
    fontSize: fontSizes.sm,
    fontWeight: fontWeights.semibold
  },
  buildMeta: {
    margin: 0,
    color: colors.textMuted,
    fontSize: fontSizes.xs
  }
};

export default ProfilePage;
