import React, { useEffect, useMemo, useState } from "react";
import { Link, useSearchParams } from "react-router-dom";
import { fetchAllBlueprints } from "../../api";
import { colors } from "../../assets/palette";
import { fonts, fontSizes, fontWeights } from "../../assets/fonts";
import Breadcrumb from "../../components/layout/Breadcrumb";

const categoryOptions = ["All", "Home Decor", "Gardening", "Textile", "Lighting"];
const difficultyOptions = ["All", "Easy", "Medium", "Hard"];

function BlueprintsPage() {
  const [searchParams, setSearchParams] = useSearchParams();
  const initialQuery = searchParams.get("q") || "";

  const [query, setQuery] = useState(initialQuery);
  const [selectedCategory, setSelectedCategory] = useState("All");
  const [selectedDifficulty, setSelectedDifficulty] = useState("All");
  const [sortBy, setSortBy] = useState("recommended");
  const [blueprints, setBlueprints] = useState([]);

  useEffect(() => {
    fetchAllBlueprints().then(setBlueprints);
  }, []);

  useEffect(() => {
    const params = new URLSearchParams(searchParams);
    if (query.trim()) {
      params.set("q", query);
    } else {
      params.delete("q");
    }
    setSearchParams(params, { replace: true });
  }, [query, searchParams, setSearchParams]);

  const filteredBlueprints = useMemo(() => {
    const normalizedQuery = query.toLowerCase().trim();

    const base = blueprints.filter((item) => {
      const matchesQuery =
        !normalizedQuery ||
        item.title.toLowerCase().includes(normalizedQuery) ||
        item.materials.toLowerCase().includes(normalizedQuery) ||
        item.description.toLowerCase().includes(normalizedQuery);

      const matchesCategory = selectedCategory === "All" || item.category === selectedCategory;
      const matchesDifficulty = selectedDifficulty === "All" || item.difficulty === selectedDifficulty;

      return matchesQuery && matchesCategory && matchesDifficulty;
    });

    if (sortBy === "time") {
      return [...base].sort((a, b) => parseInt(a.time, 10) - parseInt(b.time, 10));
    }

    if (sortBy === "builds") {
      return [...base].sort((a, b) => b.builds - a.builds);
    }

    return base;
  }, [blueprints, query, selectedCategory, selectedDifficulty, sortBy]);

  return (
    <main style={styles.page}>
      <Breadcrumb items={[{ label: "Home", path: "/" }, { label: "Blueprints" }]} />

      <section style={styles.heroSection}>
        <div style={styles.heroInner}>
          <h1 style={styles.title}>Find Your Next Creation</h1>
          <p style={styles.subtitle}>{filteredBlueprints.length} blueprint options ready to explore.</p>
          <input
            value={query}
            onChange={(event) => setQuery(event.target.value)}
            placeholder="Search by material or project name"
            style={styles.search}
          />
        </div>
      </section>

      <section style={styles.contentSection}>
        <div style={styles.contentInner}>
          <aside style={styles.sidebar}>
            <div style={styles.filterBlock}>
              <p style={styles.filterTitle}>Category</p>
              <div style={styles.filterChips}>
                {categoryOptions.map((option) => (
                  <button
                    key={option}
                    type="button"
                    onClick={() => setSelectedCategory(option)}
                    style={styles.filterChip(selectedCategory === option)}
                  >
                    {option}
                  </button>
                ))}
              </div>
            </div>

            <div style={styles.filterBlock}>
              <p style={styles.filterTitle}>Difficulty</p>
              <div style={styles.filterChips}>
                {difficultyOptions.map((option) => (
                  <button
                    key={option}
                    type="button"
                    onClick={() => setSelectedDifficulty(option)}
                    style={styles.filterChip(selectedDifficulty === option)}
                  >
                    {option}
                  </button>
                ))}
              </div>
            </div>
          </aside>

          <div style={styles.gridArea}>
            <div style={styles.toolbar}>
              <p style={styles.countText}>{filteredBlueprints.length} results</p>
              <select value={sortBy} onChange={(event) => setSortBy(event.target.value)} style={styles.sortSelect}>
                <option value="recommended">Sort: Recommended</option>
                <option value="builds">Sort: Most Built</option>
                <option value="time">Sort: Quickest Time</option>
              </select>
            </div>

            {filteredBlueprints.length === 0 ? (
              <div style={styles.emptyState}>
                <p style={styles.emptyTitle}>No blueprints match your filters.</p>
                <p style={styles.emptyText}>Try another material term or reset category/difficulty.</p>
              </div>
            ) : (
              <div style={styles.grid}>
                {filteredBlueprints.map((item) => (
                  <Link key={item.id} to={`/blueprint/${item.id}`} style={styles.cardLink}>
                    <article style={styles.card}>
                      <div style={{ ...styles.cardImage, backgroundImage: `url(${item.image})` }} />
                      <p style={styles.meta}>{item.category}</p>
                      <h3 style={styles.cardTitle}>{item.title}</h3>
                      <p style={styles.cardText}>{item.materials}</p>
                      <p style={styles.cardSubMeta}>
                        {item.difficulty} &bull; {item.time} &bull; {item.builds} builds
                      </p>
                    </article>
                  </Link>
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
    minHeight: "calc(100vh - 4rem)",
    background: colors.background,
    fontFamily: fonts.primary,
  },
  heroSection: {
    width: "100%",
    background: "linear-gradient(135deg, #ecf8f1 0%, #d9eee2 100%)",
    borderBottom: `1px solid ${colors.border}`,
  },
  heroInner: {
    maxWidth: "1200px",
    margin: "0 auto",
    padding: "2rem 2.5rem 1.8rem",
  },
  title: {
    margin: "0 0 0.3rem",
    color: colors.text,
    fontSize: "2rem",
    lineHeight: 1,
    fontWeight: fontWeights.bold,
    letterSpacing: "-0.02em",
  },
  subtitle: {
    margin: "0 0 0.8rem",
    color: colors.textMuted,
    fontSize: fontSizes.sm,
  },
  search: {
    width: "100%",
    maxWidth: "48rem",
    border: `1px solid ${colors.border}`,
    borderRadius: "0.625rem",
    padding: "0.7rem 0.75rem",
    fontSize: fontSizes.sm,
    fontFamily: fonts.primary,
    boxSizing: "border-box",
    outline: "none",
  },
  contentSection: {
    width: "100%",
    padding: "1.2rem 0 2.5rem",
  },
  contentInner: {
    maxWidth: "1200px",
    margin: "0 auto",
    padding: "0 2.5rem",
    display: "grid",
    gap: "1rem",
    gridTemplateColumns: "18rem minmax(0, 1fr)",
    alignItems: "start",
  },
  sidebar: {
    position: "sticky",
    top: "4.5rem",
    background: colors.card,
    border: `1px solid ${colors.border}`,
    borderRadius: "0.875rem",
    boxShadow: "0 0.5rem 1.25rem rgba(16, 40, 28, 0.08)",
    padding: "0.9rem",
  },
  filterBlock: {
    marginBottom: "0.8rem",
  },
  filterTitle: {
    margin: "0 0 0.5rem",
    color: colors.text,
    fontSize: fontSizes.base,
    fontWeight: fontWeights.semibold,
  },
  filterChips: {
    display: "flex",
    flexWrap: "wrap",
    gap: "0.5rem",
  },
  filterChip: (active) => ({
    border: `1px solid ${active ? colors.primary : colors.border}`,
    background: active ? colors.primary : "#f6fbf8",
    color: active ? colors.white : colors.textDark,
    borderRadius: "999px",
    fontSize: fontSizes.xs,
    fontWeight: fontWeights.semibold,
    padding: "0.35rem 0.6rem",
    cursor: "pointer",
    fontFamily: fonts.primary,
  }),
  gridArea: {
    minWidth: 0,
  },
  toolbar: {
    display: "flex",
    justifyContent: "space-between",
    alignItems: "center",
    marginBottom: "0.7rem",
  },
  countText: {
    margin: 0,
    color: colors.textMuted,
    fontSize: fontSizes.sm,
  },
  sortSelect: {
    border: `1px solid ${colors.border}`,
    borderRadius: "0.5rem",
    padding: "0.5rem 0.6rem",
    fontSize: fontSizes.xs,
    fontFamily: fonts.primary,
  },
  grid: {
    display: "grid",
    gap: "0.8rem",
    gridTemplateColumns: "repeat(auto-fill, minmax(16rem, 1fr))",
  },
  cardLink: {
    textDecoration: "none",
  },
  card: {
    background: colors.card,
    border: `1px solid ${colors.border}`,
    borderRadius: "0.875rem",
    boxShadow: "0 0.5rem 1.25rem rgba(16, 40, 28, 0.08)",
    overflow: "hidden",
    transition: "box-shadow 150ms ease, transform 150ms ease",
  },
  cardImage: {
    height: "10.5rem",
    backgroundSize: "cover",
    backgroundPosition: "center",
  },
  meta: {
    margin: "0.6rem 0.75rem 0.25rem",
    color: colors.primary,
    fontSize: fontSizes.xs,
    fontWeight: fontWeights.bold,
  },
  cardTitle: {
    margin: "0 0.75rem 0.35rem",
    color: colors.text,
    fontSize: fontSizes.lg,
    fontWeight: fontWeights.semibold,
  },
  cardText: {
    margin: "0 0.75rem 0.35rem",
    color: colors.textMuted,
    fontSize: fontSizes.sm,
  },
  cardSubMeta: {
    margin: "0 0.75rem 0.75rem",
    color: colors.textDark,
    fontSize: fontSizes.xs,
  },
  emptyState: {
    border: `1px dashed ${colors.border}`,
    background: "#f8fcfa",
    borderRadius: "0.875rem",
    textAlign: "center",
    padding: "1.8rem",
  },
  emptyTitle: {
    margin: "0 0 0.25rem",
    color: colors.text,
    fontWeight: fontWeights.semibold,
    fontSize: fontSizes.lg,
  },
  emptyText: {
    margin: 0,
    color: colors.textMuted,
    fontSize: fontSizes.sm,
  },
};

export default BlueprintsPage;
