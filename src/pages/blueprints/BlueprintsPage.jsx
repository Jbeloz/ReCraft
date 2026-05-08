import React, { useEffect, useMemo, useState } from "react";
import { Link, useSearchParams } from "react-router-dom";
import { fetchAllBlueprints } from "../../api";
import { colors } from "../../assets/palette";
import { fonts, fontSizes, fontWeights, typographyPresets } from "../../assets/fonts";
import { blockTheme, createButtonStyle } from "../../assets/styleHelpers";
import Breadcrumb from "../../components/layout/Breadcrumb";

const DIFFICULTIES = ["All", "Easy", "Medium", "Hard"];
const TIME_OPTIONS = [
  { label: "Any time", value: "Any" },
  { label: "Under 30 min", value: "30" },
  { label: "Under 1 hr", value: "60" },
  { label: "Under 2 hrs", value: "120" },
  { label: "Under 4 hrs", value: "240" },
];

function getParam(searchParams, key, fallback = "") {
  return searchParams.get(key) || fallback;
}

function BlueprintsPage() {
  const [searchParams, setSearchParams] = useSearchParams();
  const [query, setQuery] = useState(() => getParam(searchParams, "q"));
  const [materials, setMaterials] = useState(() => getParam(searchParams, "materials"));
  const [category, setCategory] = useState(() => getParam(searchParams, "category", "All"));
  const [difficulty, setDifficulty] = useState(() => getParam(searchParams, "difficulty", "All"));
  const [source, setSource] = useState(() => getParam(searchParams, "source", "All"));
  const [timeMax, setTimeMax] = useState(() => getParam(searchParams, "timeMax", "Any"));
  const [sort, setSort] = useState(() => getParam(searchParams, "sort", "recommended"));
  const [blueprints, setBlueprints] = useState([]);
  const [catalog, setCatalog] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState("");

  useEffect(() => {
    let mounted = true;
    fetchAllBlueprints()
      .then((items) => {
        if (mounted) setCatalog(items);
      })
      .catch(() => {
        if (mounted) setCatalog([]);
      });
    return () => {
      mounted = false;
    };
  }, []);

  useEffect(() => {
    const params = new URLSearchParams();
    if (query.trim()) params.set("q", query.trim());
    if (materials.trim()) params.set("materials", materials.trim());
    if (category !== "All") params.set("category", category);
    if (difficulty !== "All") params.set("difficulty", difficulty);
    if (source !== "All") params.set("source", source);
    if (timeMax !== "Any") params.set("timeMax", timeMax);
    if (sort !== "recommended") params.set("sort", sort);
    setSearchParams(params, { replace: true });
  }, [query, materials, category, difficulty, source, timeMax, sort, setSearchParams]);

  useEffect(() => {
    let mounted = true;
    setLoading(true);
    setError("");

    fetchAllBlueprints({ q: query, materials, category, difficulty, source, timeMax, sort })
      .then((items) => {
        if (!mounted) return;
        setBlueprints(items);
        setLoading(false);
      })
      .catch((fetchError) => {
        if (!mounted) return;
        setError(fetchError?.message || "Could not load blueprints.");
        setBlueprints([]);
        setLoading(false);
      });

    return () => {
      mounted = false;
    };
  }, [query, materials, category, difficulty, source, timeMax, sort]);

  const categoryOptions = useMemo(
    () => ["All", ...Array.from(new Set(catalog.map((item) => item.category))).sort()],
    [catalog]
  );

  const sourceOptions = useMemo(
    () => ["All", ...Array.from(new Set(catalog.map((item) => item.sourceName))).sort()],
    [catalog]
  );

  const materialChips = useMemo(() => {
    const counts = new Map();
    catalog.forEach((item) => {
      item.materials.forEach((material) => counts.set(material, (counts.get(material) || 0) + 1));
    });
    return Array.from(counts.entries())
      .sort((a, b) => b[1] - a[1])
      .slice(0, 10)
      .map(([material]) => material);
  }, [catalog]);

  const clearFilters = () => {
    setQuery("");
    setMaterials("");
    setCategory("All");
    setDifficulty("All");
    setSource("All");
    setTimeMax("Any");
    setSort("recommended");
  };

  const addMaterial = (material) => {
    const existing = materials
      .split(",")
      .map((item) => item.trim())
      .filter(Boolean);
    if (existing.includes(material)) return;
    setMaterials([...existing, material].join(", "));
  };

  return (
    <main style={styles.page}>
      <Breadcrumb items={[{ label: "Home", path: "/" }, { label: "Blueprint Finder" }]} />

      <section style={styles.heroSection}>
        <div style={styles.heroInner}>
          <span style={styles.sectionTag}>BLUEPRINT FINDER</span>
          <h1 style={styles.title}>Search by material, project, or source</h1>
          <p style={styles.subtitle}>
            Compare curated upcycling metadata and open the original source for full tutorial details.
          </p>

          <div className="rc-blueprint-search-grid" style={styles.searchGrid}>
            <label style={styles.fieldLabel}>
              Project search
              <input
                value={query}
                onChange={(event) => setQuery(event.target.value)}
                placeholder="planter, shelf, lantern, tote..."
                style={styles.input}
              />
            </label>
            <label style={styles.fieldLabel}>
              Materials
              <input
                value={materials}
                onChange={(event) => setMaterials(event.target.value)}
                placeholder="cardboard, glass jar, denim..."
                style={styles.input}
              />
            </label>
          </div>

          <div style={styles.materialRow}>
            {materialChips.map((material) => (
              <button key={material} type="button" style={styles.quickChip} onClick={() => addMaterial(material)}>
                {material}
              </button>
            ))}
          </div>
        </div>
      </section>

      <section style={styles.contentSection}>
        <div className="rc-blueprint-content-grid" style={styles.contentInner}>
          <aside className="rc-blueprint-sidebar" style={styles.sidebar}>
            <div style={styles.filterBlock}>
              <p style={styles.filterTitle}>Category</p>
              <select value={category} onChange={(event) => setCategory(event.target.value)} style={styles.select}>
                {categoryOptions.map((option) => (
                  <option key={option} value={option}>
                    {option}
                  </option>
                ))}
              </select>
            </div>

            <div style={styles.filterBlock}>
              <p style={styles.filterTitle}>Difficulty</p>
              <div style={styles.chipGrid}>
                {DIFFICULTIES.map((option) => (
                  <button
                    key={option}
                    type="button"
                    onClick={() => setDifficulty(option)}
                    style={styles.filterChip(difficulty === option)}
                  >
                    {option}
                  </button>
                ))}
              </div>
            </div>

            <div style={styles.filterBlock}>
              <p style={styles.filterTitle}>Source</p>
              <select value={source} onChange={(event) => setSource(event.target.value)} style={styles.select}>
                {sourceOptions.map((option) => (
                  <option key={option} value={option}>
                    {option}
                  </option>
                ))}
              </select>
            </div>

            <div style={styles.filterBlock}>
              <p style={styles.filterTitle}>Max Time</p>
              <select value={timeMax} onChange={(event) => setTimeMax(event.target.value)} style={styles.select}>
                {TIME_OPTIONS.map((option) => (
                  <option key={option.value} value={option.value}>
                    {option.label}
                  </option>
                ))}
              </select>
            </div>

            <button type="button" style={styles.clearButton} onClick={clearFilters}>
              Reset Filters
            </button>
          </aside>

          <div style={styles.resultsArea}>
            <div className="rc-blueprint-toolbar" style={styles.toolbar}>
              <div>
                <p style={styles.countText}>{loading ? "Searching..." : `${blueprints.length} blueprint matches`}</p>
                <p style={styles.policyText}>Metadata-only entries link out to original sources.</p>
              </div>
              <select value={sort} onChange={(event) => setSort(event.target.value)} style={styles.sortSelect}>
                <option value="recommended">Sort: Recommended</option>
                <option value="quickest">Sort: Quickest</option>
                <option value="difficulty">Sort: Easiest First</option>
                <option value="source">Sort: Source</option>
                <option value="name">Sort: Name</option>
              </select>
            </div>

            {error ? <p style={styles.errorText}>{error}</p> : null}

            {!loading && blueprints.length === 0 ? (
              <div style={styles.emptyState}>
                <p style={styles.emptyTitle}>No blueprint matches yet.</p>
                <p style={styles.emptyText}>Try fewer materials, another project term, or reset filters.</p>
              </div>
            ) : (
              <div style={styles.grid}>
                {blueprints.map((item) => (
                  <article key={item.id} style={styles.card}>
                    <img src={item.thumbnailUrl} alt={item.title} style={styles.cardImage} />
                    <div style={styles.cardBody}>
                      <div style={styles.cardTopline}>
                        <span style={styles.sourceBadge}>{item.sourceName}</span>
                        <span style={styles.metaText}>{item.difficulty} / {item.time}</span>
                      </div>
                      <h2 style={styles.cardTitle}>{item.title}</h2>
                      <p style={styles.summary}>{item.summary}</p>
                      <div style={styles.tagWrap}>
                        {item.materials.slice(0, 4).map((material) => (
                          <span key={material} style={styles.materialTag}>
                            {material}
                          </span>
                        ))}
                      </div>
                      <div style={styles.reasonBox}>
                        {(item.matchReasons || ["Curated for upcycling discovery"]).slice(0, 2).map((reason) => (
                          <p key={reason} style={styles.reasonText}>
                            {reason}
                          </p>
                        ))}
                      </div>
                      <div style={styles.cardActions}>
                        <Link to={`/blueprint/${item.id}`} style={styles.detailsLink}>
                          View Details
                        </Link>
                        {item.sourceUrl ? (
                          <a href={item.sourceUrl} target="_blank" rel="noreferrer" style={styles.sourceLink}>
                            Open Source Tutorial
                          </a>
                        ) : null}
                      </div>
                    </div>
                  </article>
                ))}
              </div>
            )}
          </div>
        </div>
      </section>
    </main>
  );
}

const styles = {
  page: {
    minHeight: "calc(100vh - 56px)",
    background: colors.background,
    fontFamily: fonts.primary,
  },
  heroSection: {
    borderBottom: blockTheme.border,
    background: colors.card,
  },
  heroInner: {
    maxWidth: "1200px",
    margin: "0 auto",
    padding: "32px 40px 26px",
  },
  sectionTag: {
    ...typographyPresets.sectionTag,
    display: "block",
    marginBottom: "8px",
  },
  title: {
    ...typographyPresets.sectionTitle,
    margin: "0 0 8px",
    fontSize: "2.25rem",
  },
  subtitle: {
    ...typographyPresets.sectionSub,
    margin: "0 0 18px",
    maxWidth: "680px",
  },
  searchGrid: {
    display: "grid",
    gridTemplateColumns: "minmax(0, 1.2fr) minmax(260px, 0.8fr)",
    gap: "12px",
  },
  fieldLabel: {
    display: "grid",
    gap: "6px",
    color: colors.textDark,
    fontSize: fontSizes.xs,
    fontWeight: fontWeights.bold,
    textTransform: "uppercase",
    fontFamily: fonts.display,
  },
  input: {
    minHeight: "46px",
    border: blockTheme.border,
    background: colors.backgroundLight,
    color: colors.textDark,
    padding: "0 12px",
    fontSize: fontSizes.sm,
    fontFamily: fonts.primary,
    outline: "none",
  },
  materialRow: {
    display: "flex",
    flexWrap: "wrap",
    gap: "8px",
    marginTop: "12px",
  },
  quickChip: {
    border: `2px solid ${colors.border}`,
    background: colors.mintSoft,
    color: colors.brandDeep,
    padding: "6px 8px",
    fontSize: fontSizes.xxs,
    fontWeight: fontWeights.bold,
    fontFamily: fonts.display,
    cursor: "pointer",
    textTransform: "uppercase",
  },
  contentSection: {
    padding: "20px 0 44px",
  },
  contentInner: {
    maxWidth: "1200px",
    margin: "0 auto",
    padding: "0 40px",
    display: "grid",
    gridTemplateColumns: "240px minmax(0, 1fr)",
    gap: "16px",
    alignItems: "start",
  },
  sidebar: {
    position: "sticky",
    top: "72px",
    background: colors.panel,
    border: blockTheme.border,
    boxShadow: blockTheme.shadow,
    padding: "14px",
  },
  filterBlock: {
    marginBottom: "14px",
  },
  filterTitle: {
    margin: "0 0 6px",
    color: colors.textDark,
    fontFamily: fonts.display,
    fontSize: fontSizes.xs,
    fontWeight: fontWeights.bold,
    textTransform: "uppercase",
  },
  select: {
    width: "100%",
    minHeight: "40px",
    border: blockTheme.borderSoft,
    background: colors.card,
    color: colors.textDark,
    padding: "0 8px",
    fontFamily: fonts.primary,
    fontSize: fontSizes.sm,
  },
  chipGrid: {
    display: "grid",
    gridTemplateColumns: "1fr 1fr",
    gap: "7px",
  },
  filterChip: (active) => ({
    border: active ? blockTheme.border : blockTheme.borderSoft,
    background: active ? colors.primary : colors.card,
    color: active ? colors.white : colors.textDark,
    padding: "7px",
    fontFamily: fonts.display,
    fontSize: fontSizes.xxs,
    fontWeight: fontWeights.bold,
    cursor: "pointer",
    textTransform: "uppercase",
  }),
  clearButton: {
    ...createButtonStyle("ghost"),
    width: "100%",
  },
  resultsArea: {
    minWidth: 0,
  },
  toolbar: {
    display: "flex",
    justifyContent: "space-between",
    gap: "12px",
    alignItems: "center",
    marginBottom: "12px",
  },
  countText: {
    margin: 0,
    color: colors.textDark,
    fontWeight: fontWeights.bold,
    fontSize: fontSizes.sm,
  },
  policyText: {
    margin: "2px 0 0",
    color: colors.textMuted,
    fontSize: fontSizes.xs,
  },
  sortSelect: {
    minHeight: "40px",
    border: blockTheme.border,
    background: colors.card,
    color: colors.textDark,
    padding: "0 8px",
    fontFamily: fonts.primary,
    fontSize: fontSizes.sm,
  },
  grid: {
    display: "grid",
    gridTemplateColumns: "repeat(auto-fill, minmax(280px, 1fr))",
    gap: "14px",
  },
  card: {
    background: colors.card,
    border: blockTheme.border,
    boxShadow: blockTheme.shadow,
    display: "grid",
    gridTemplateRows: "150px 1fr",
    minHeight: "430px",
  },
  cardImage: {
    width: "100%",
    height: "150px",
    objectFit: "cover",
    borderBottom: blockTheme.border,
  },
  cardBody: {
    padding: "12px",
    display: "flex",
    flexDirection: "column",
    minHeight: 0,
  },
  cardTopline: {
    display: "flex",
    justifyContent: "space-between",
    gap: "8px",
    alignItems: "center",
    marginBottom: "8px",
  },
  sourceBadge: {
    ...typographyPresets.badge,
    background: colors.mintSoft,
    color: colors.brandDeep,
    border: blockTheme.borderSoft,
    padding: "4px 6px",
  },
  metaText: {
    color: colors.textMuted,
    fontSize: fontSizes.xs,
    fontWeight: fontWeights.bold,
  },
  cardTitle: {
    ...typographyPresets.cardTitle,
    margin: "0 0 7px",
    fontSize: fontSizes.lg,
    lineHeight: 1.2,
  },
  summary: {
    margin: "0 0 10px",
    color: colors.textMuted,
    fontSize: fontSizes.xs,
    lineHeight: 1.45,
  },
  tagWrap: {
    display: "flex",
    flexWrap: "wrap",
    gap: "6px",
    marginBottom: "10px",
  },
  materialTag: {
    background: colors.backgroundLight,
    border: blockTheme.borderSoft,
    color: colors.textDark,
    padding: "3px 6px",
    fontSize: fontSizes.xxs,
    fontWeight: fontWeights.bold,
  },
  reasonBox: {
    marginTop: "auto",
    marginBottom: "10px",
    border: blockTheme.borderSoft,
    background: colors.panel,
    padding: "7px",
  },
  reasonText: {
    margin: "0 0 3px",
    color: colors.textDark,
    fontSize: fontSizes.xs,
    lineHeight: 1.35,
  },
  cardActions: {
    display: "grid",
    gridTemplateColumns: "1fr",
    gap: "7px",
  },
  detailsLink: {
    ...createButtonStyle("ghost"),
    color: colors.textDark,
    textDecoration: "none",
    fontSize: fontSizes.xs,
  },
  sourceLink: {
    ...createButtonStyle("primary"),
    color: colors.white,
    textDecoration: "none",
    fontSize: fontSizes.xs,
  },
  errorText: {
    margin: "0 0 12px",
    color: colors.error,
    fontWeight: fontWeights.bold,
  },
  emptyState: {
    background: colors.card,
    border: blockTheme.border,
    boxShadow: blockTheme.shadow,
    padding: "24px",
    textAlign: "center",
  },
  emptyTitle: {
    margin: "0 0 6px",
    color: colors.textDark,
    fontWeight: fontWeights.bold,
  },
  emptyText: {
    margin: 0,
    color: colors.textMuted,
    fontSize: fontSizes.sm,
  },
};

export default BlueprintsPage;
