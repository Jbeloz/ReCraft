import React, { useEffect, useRef, useState } from "react";
import { Link, useNavigate, useSearchParams } from "react-router-dom";
import { fetchBlueprintById, submitGalleryPost } from "../../api";
import { hasSupabaseConfig } from "../../api/supabaseClient";
import { loadUser } from "../../api/users";
import { colors } from "../../assets/palette";
import { fonts, fontSizes, fontWeights, typographyPresets } from "../../assets/fonts";
import { blockTheme, createButtonStyle } from "../../assets/styleHelpers";
import Breadcrumb from "../../components/layout/Breadcrumb";

function NewGalleryPostPage() {
  const navigate = useNavigate();
  const [searchParams] = useSearchParams();
  const blueprintId = searchParams.get("blueprintId");

  const [blueprint, setBlueprint] = useState(null);
  const [blueprintTitle, setBlueprintTitle] = useState("");
  const [category, setCategory] = useState("Home Decor");
  const [beforeFile, setBeforeFile] = useState(null);
  const [afterFile, setAfterFile] = useState(null);
  const [caption, setCaption] = useState("");
  const [beforePreview, setBeforePreview] = useState("");
  const [afterPreview, setAfterPreview] = useState("");
  const [submitting, setSubmitting] = useState(false);
  const [error, setError] = useState("");
  const [success, setSuccess] = useState(false);
  const [user] = useState(() => loadUser());
  const beforeRef = useRef(null);
  const afterRef = useRef(null);

  const ecoPointsPreview = (() => {
    if (!blueprint) return 0;
    const diffMap = { Easy: 10, Medium: 25, Hard: 50 };
    const base = diffMap[blueprint.difficulty] || 10;
    const timeBonus = Math.ceil((blueprint.estimatedTimeMinutes || 60) / 12);
    return base + timeBonus;
  })();

  useEffect(() => {
    if (blueprintId) {
      fetchBlueprintById(blueprintId)
        .then((bp) => {
          if (bp) {
            setBlueprint(bp);
            setBlueprintTitle(bp.title);
            setCategory(bp.category || "Home Decor");
          }
        })
        .catch(() => {});
    }
  }, [blueprintId]);

  const handleFileChange = (kind, file) => {
    if (!file) return;
    const url = URL.createObjectURL(file);
    if (kind === "before") {
      setBeforeFile(file);
      setBeforePreview(url);
    } else {
      setAfterFile(file);
      setAfterPreview(url);
    }
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    setError("");

    if (!user) {
      setError("You must be signed in to post to the Community Gallery.");
      return;
    }

    if (!hasSupabaseConfig) {
      setError("Posting to the Community Gallery requires Supabase to be configured. Please set up your Supabase project to enable gallery submissions.");
      return;
    }

    if (!afterFile) {
      setError("An after-image of your completed build is required.");
      return;
    }

    if (!blueprintTitle.trim()) {
      setError("A blueprint title is required.");
      return;
    }

    setSubmitting(true);

    try {
      const result = await submitGalleryPost({
        blueprint_title: blueprintTitle.trim(),
        category,
        beforeFile,
        afterFile,
        caption: caption.trim(),
        note: caption.trim(),
        eco_points: ecoPointsPreview,
      });

      setSuccess(true);
      if (result?.id) {
        navigate(`/gallery/${result.id}`, { replace: true });
      } else {
        navigate("/gallery", { replace: true });
      }
    } catch (submitError) {
      setError(submitError?.message || "Failed to submit your post. Please try again.");
    } finally {
      setSubmitting(false);
    }
  };

  return (
    <main style={styles.page}>
      <Breadcrumb
        items={[
          { label: "Home", path: "/" },
          { label: "Community Gallery", path: "/gallery" },
          { label: "Share Your Build" },
        ]}
      />

      <header style={styles.header}>
        <h1 style={styles.title}>Share Your Build</h1>
        <p style={styles.subtitle}>
          Post your completed build to the Community Gallery. Show the before and after so others can see your upcycling in action.
        </p>
      </header>

      {success ? (
        <section style={styles.formWrap}>
          <div style={styles.successCard}>
            <p style={styles.successText}>Your build has been shared!</p>
            <Link to="/gallery" style={styles.primaryBtn}>View Gallery</Link>
          </div>
        </section>
      ) : (
        <section style={styles.formWrap}>
          {!user ? (
            <div style={styles.stateCard}>
              <h2 style={styles.stateTitle}>Sign in required</h2>
              <p style={styles.stateBody}>
                You need to be signed in to share your build with the Community Gallery.
              </p>
              <Link to="/auth" style={styles.primaryBtn}>
                Sign In or Sign Up
              </Link>
            </div>
          ) : !hasSupabaseConfig ? (
            <div style={styles.stateCard}>
              <h2 style={styles.stateTitle}>Account setup needed</h2>
              <p style={styles.stateBody}>
                Posting to the Community Gallery requires Supabase to be configured with a gallery_posts table and a gallery-images storage bucket. Please follow the project setup guide to enable gallery submissions.
              </p>
            </div>
          ) : (
            <form onSubmit={handleSubmit} style={styles.form}>
              {error ? (
                <div style={styles.errorBanner}>
                  <p style={styles.errorText}>{error}</p>
                </div>
              ) : null}

              <div style={styles.fieldGroup}>
                <label style={styles.fieldLabel}>
                  Blueprint Title
                  <input
                    type="text"
                    value={blueprintTitle}
                    onChange={(e) => setBlueprintTitle(e.target.value)}
                    placeholder="Enter the blueprint name"
                    style={styles.input}
                    required
                  />
                </label>
              </div>

              <div style={styles.fieldGroup}>
                <label style={styles.fieldLabel}>
                  Category
                  <select
                    value={category}
                    disabled
                    style={styles.selectLocked}
                  >
                    <option value={category}>{category}</option>
                  </select>
                  {blueprint && (
                    <span style={styles.lockedHint}>Locked — from your selected blueprint</span>
                  )}
                </label>
              </div>

              <div style={styles.imageGrid}>
                <div style={styles.imageField}>
                  <p style={styles.fieldLabel}>Before Image</p>
                  <button
                    type="button"
                    style={styles.uploadArea}
                    onClick={() => beforeRef.current?.click()}
                  >
                    {beforePreview ? (
                      <img src={beforePreview} alt="Before" style={styles.previewImage} />
                    ) : (
                      <div style={styles.uploadPlaceholder}>
                        <span style={styles.uploadIcon}>+</span>
                        <span style={styles.uploadText}>Add before photo</span>
                      </div>
                    )}
                  </button>
                  <input
                    ref={beforeRef}
                    type="file"
                    accept="image/*"
                    style={{ display: "none" }}
                    onChange={(e) => handleFileChange("before", e.target.files?.[0])}
                  />
                </div>

                <div style={styles.imageField}>
                  <p style={styles.fieldLabel}>
                    After Image <span style={styles.requiredStar}>*</span>
                  </p>
                  <button
                    type="button"
                    style={{
                      ...styles.uploadArea,
                      ...(!afterPreview ? styles.uploadAreaRequired : {}),
                    }}
                    onClick={() => afterRef.current?.click()}
                  >
                    {afterPreview ? (
                      <img src={afterPreview} alt="After" style={styles.previewImage} />
                    ) : (
                      <div style={styles.uploadPlaceholder}>
                        <span style={styles.uploadIcon}>+</span>
                        <span style={styles.uploadText}>Add after photo *</span>
                      </div>
                    )}
                  </button>
                  <input
                    ref={afterRef}
                    type="file"
                    accept="image/*"
                    style={{ display: "none" }}
                    onChange={(e) => handleFileChange("after", e.target.files?.[0])}
                  />
                </div>
              </div>

              <div style={styles.fieldGroup}>
                <label style={styles.fieldLabel}>
                  Build Note
                  <textarea
                    value={caption}
                    onChange={(e) => setCaption(e.target.value)}
                    placeholder="Share a note about your build process, what you learned, or tips for others..."
                    style={styles.textarea}
                    rows={4}
                  />
                </label>
              </div>

              {blueprint ? (
                <div style={styles.ecoPointsCard}>
                  <span style={styles.ecoPointsIcon}>E</span>
                  <div>
                    <p style={styles.ecoPointsLabel}>Eco-Points Preview</p>
                    <p style={styles.ecoPointsValue}>
                      You will earn <strong>+{ecoPointsPreview}</strong> Eco-Points for this post
                    </p>
                  </div>
                </div>
              ) : null}

              <div style={styles.submitRow}>
                <button
                  type="submit"
                  style={{
                    ...styles.primaryBtn,
                    opacity: submitting ? 0.7 : 1,
                  }}
                  disabled={submitting}
                >
                  {submitting ? "Posting..." : "Post To Community"}
                </button>
                <Link to="/gallery" style={styles.cancelLink}>
                  Cancel
                </Link>
              </div>
            </form>
          )}
        </section>
      )}
    </main>
  );
}

const styles = {
  page: {
    minHeight: "calc(100vh - 56px)",
    background: colors.background,
    fontFamily: fonts.primary,
    paddingBottom: "44px",
  },
  header: {
    maxWidth: "700px",
    margin: "0 auto",
    padding: "32px 40px 16px",
    textAlign: "center",
  },
  title: {
    ...typographyPresets.heroTitle,
    margin: "0 0 8px",
    fontSize: "2.25rem",
    color: colors.text,
  },
  subtitle: {
    ...typographyPresets.bodyText,
    margin: 0,
    color: colors.textMuted,
    fontSize: fontSizes.base,
  },
  formWrap: {
    maxWidth: "700px",
    margin: "0 auto",
    padding: "0 40px",
  },
  form: {
    display: "grid",
    gap: "18px",
  },
  fieldGroup: {
    display: "grid",
    gap: "6px",
  },
  fieldLabel: {
    color: colors.textDark,
    fontSize: fontSizes.xs,
    fontWeight: fontWeights.bold,
    fontFamily: fonts.display,
    textTransform: "uppercase",
  },
  input: {
    minHeight: "44px",
    border: blockTheme.border,
    background: colors.card,
    color: colors.textDark,
    padding: "0 12px",
    fontSize: fontSizes.sm,
    fontFamily: fonts.primary,
    outline: "none",
    width: "100%",
    boxSizing: "border-box",
  },
  select: {
    minHeight: "44px",
    border: blockTheme.border,
    background: colors.card,
    color: colors.textDark,
    padding: "0 10px",
    fontSize: fontSizes.sm,
    fontFamily: fonts.primary,
    outline: "none",
    width: "100%",
  },
  selectLocked: {
    minHeight: "44px",
    border: blockTheme.border,
    background: colors.panel,
    color: colors.textMuted,
    padding: "0 10px",
    fontSize: fontSizes.sm,
    fontFamily: fonts.primary,
    outline: "none",
    width: "100%",
    cursor: "not-allowed",
    opacity: 0.75,
  },
  lockedHint: {
    display: "block",
    fontSize: fontSizes.xxs,
    color: colors.textLight,
    fontFamily: fonts.display,
    textTransform: "uppercase",
    marginTop: "4px",
  },
  textarea: {
    minHeight: "100px",
    border: blockTheme.border,
    background: colors.card,
    color: colors.textDark,
    padding: "10px 12px",
    fontSize: fontSizes.sm,
    fontFamily: fonts.primary,
    outline: "none",
    resize: "vertical",
    width: "100%",
    boxSizing: "border-box",
  },
  imageGrid: {
    display: "grid",
    gridTemplateColumns: "1fr 1fr",
    gap: "14px",
  },
  imageField: {
    display: "grid",
    gap: "6px",
  },
  uploadArea: {
    border: blockTheme.border,
    background: colors.card,
    cursor: "pointer",
    height: "160px",
    display: "flex",
    alignItems: "center",
    justifyContent: "center",
    overflow: "hidden",
    padding: 0,
    width: "100%",
  },
  uploadAreaRequired: {
    borderColor: colors.primary,
    borderStyle: "dashed",
  },
  previewImage: {
    width: "100%",
    height: "100%",
    objectFit: "cover",
    display: "block",
  },
  uploadPlaceholder: {
    display: "flex",
    flexDirection: "column",
    alignItems: "center",
    gap: "6px",
    color: colors.textMuted,
  },
  uploadIcon: {
    fontSize: "2rem",
    fontWeight: fontWeights.bold,
    lineHeight: 1,
  },
  uploadText: {
    fontSize: fontSizes.xs,
    fontFamily: fonts.display,
    textTransform: "uppercase",
  },
  requiredStar: {
    color: colors.warmAccent,
  },
  ecoPointsCard: {
    background: colors.successBg,
    border: `2px solid ${colors.success}`,
    boxShadow: `3px 3px 0 ${colors.borderDark}`,
    padding: "12px 14px",
    display: "flex",
    alignItems: "center",
    gap: "12px",
  },
  ecoPointsIcon: {
    width: "36px",
    height: "36px",
    display: "inline-flex",
    alignItems: "center",
    justifyContent: "center",
    background: colors.success,
    color: colors.white,
    fontFamily: fonts.display,
    fontSize: fontSizes.lg,
    fontWeight: fontWeights.bold,
    flexShrink: 0,
  },
  ecoPointsLabel: {
    margin: 0,
    color: colors.text,
    fontFamily: fonts.display,
    fontSize: fontSizes.xs,
    fontWeight: fontWeights.bold,
    textTransform: "uppercase",
    letterSpacing: "0.06em",
  },
  ecoPointsValue: {
    margin: "4px 0 0",
    color: colors.textDark,
    fontSize: fontSizes.sm,
  },
  submitRow: {
    display: "flex",
    alignItems: "center",
    gap: "14px",
    paddingTop: "8px",
  },
  primaryBtn: {
    ...createButtonStyle("primary"),
    color: colors.white,
    textDecoration: "none",
  },
  cancelLink: {
    ...createButtonStyle("ghost"),
    color: colors.textMuted,
    textDecoration: "none",
  },
  errorBanner: {
    background: colors.errorBg,
    border: `2px solid ${colors.error}`,
    padding: "10px 14px",
  },
  errorText: {
    margin: 0,
    color: colors.error,
    fontWeight: fontWeights.bold,
    fontSize: fontSizes.sm,
  },
  successCard: {
    background: colors.successBg,
    border: blockTheme.border,
    boxShadow: blockTheme.shadow,
    padding: "32px",
    textAlign: "center",
    display: "flex",
    flexDirection: "column",
    alignItems: "center",
    gap: "14px",
  },
  successText: {
    margin: 0,
    color: colors.text,
    fontWeight: fontWeights.bold,
    fontSize: fontSizes.lg,
  },
  stateCard: {
    background: colors.mintSoft,
    border: blockTheme.border,
    boxShadow: blockTheme.shadow,
    padding: "32px",
    textAlign: "center",
    display: "flex",
    flexDirection: "column",
    alignItems: "center",
    gap: "14px",
  },
  stateTitle: {
    ...typographyPresets.sectionTitle,
    margin: 0,
    fontSize: "1.45rem",
  },
  stateBody: {
    ...typographyPresets.bodyText,
    margin: 0,
    maxWidth: "480px",
    textAlign: "center",
  },
};

export default NewGalleryPostPage;
