import React, { useEffect, useMemo, useState } from "react";
import { Link, useSearchParams } from "react-router-dom";
import { fetchAllBlueprints } from "../../api";
import { colors } from "../../assets/palette";
import { fonts, fontSizes, fontWeights } from "../../assets/fonts";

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
      <section style={styles.header}>
        <p style={styles.breadcrumb}>Home &gt; Blueprints</p>
        <h1 style={styles.title}>Find Your Next Creation</h1>
        <p style={styles.subtitle}>{filteredBlueprints.length} blueprint options ready to explore.</p>
        <input
          value={query}
          onChange={(event) => setQuery(event.target.value)}
          placeholder="Search by material or project name"
          style={styles.search}
        />
      </section>

      <section style={styles.contentWrap}>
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
                      {item.difficulty} • {item.time} • {item.builds} builds
                    </p>
                  </article>
                </Link>
              ))}
            </div>
          )}
        </div>
      </section>
    </main>
  );
}

const styles = {
  page: {
    minHeight: "calc(100vh - 58px)",
    background: colors.background,
    padding: "24px 8vw 40px",
    fontFamily: fonts.primary
  },
  header: {
    background: "linear-gradient(135deg, #ecf8f1 0%, #d9eee2 100%)",
    border: `1px solid ${colors.border}`,
    borderRadius: "16px",
    padding: "20px",
    marginBottom: "14px"
  },
  breadcrumb: {
    margin: "0 0 6px",
    color: colors.textMuted,
    fontSize: fontSizes.xs
  },
  title: {
    margin: "0 0 6px",
    color: colors.text,
    fontSize: "40px",
    lineHeight: 1,
    fontWeight: fontWeights.bold
  },
  subtitle: {
    margin: "0 0 12px",
    color: colors.textMuted,
    fontSize: fontSizes.sm
  },
  search: {
    width: "100%",
    maxWidth: "760px",
    border: `1px solid ${colors.border}`,
    borderRadius: "10px",
    padding: "11px 12px",
    fontSize: fontSizes.sm,
    fontFamily: fonts.primary,
    boxSizing: "border-box"
  },
  contentWrap: {
    display: "grid",
    gap: "14px",
    gridTemplateColumns: "300px minmax(0, 1fr)",
    alignItems: "start"
  },
  sidebar: {
    position: "sticky",
    top: "72px",
    background: colors.card,
    border: `1px solid ${colors.border}`,
    borderRadius: "14px",
    boxShadow: "0 8px 20px rgba(16, 40, 28, 0.08)",
    padding: "14px"
  },
  filterBlock: {
    marginBottom: "12px"
  },
  filterTitle: {
    margin: "0 0 8px",
    color: colors.text,
    fontSize: fontSizes.base,
    fontWeight: fontWeights.semibold
  },
  filterChips: {
    display: "flex",
    flexWrap: "wrap",
    gap: "8px"
  },
  filterChip: (active) => ({
    border: `1px solid ${active ? colors.primary : colors.border}`,
    background: active ? colors.primary : "#f6fbf8",
    color: active ? colors.white : colors.textDark,
    borderRadius: "999px",
    fontSize: fontSizes.xs,
    fontWeight: fontWeights.semibold,
    padding: "6px 10px",
    cursor: "pointer"
  }),
  gridArea: {
    minWidth: 0
  },
  toolbar: {
    display: "flex",
    justifyContent: "space-between",
    alignItems: "center",
    marginBottom: "10px"
  },
  countText: {
    margin: 0,
    color: colors.textMuted,
    fontSize: fontSizes.sm
  },
  sortSelect: {
    border: `1px solid ${colors.border}`,
    borderRadius: "8px",
    padding: "8px 10px",
    fontSize: fontSizes.xs,
    fontFamily: fonts.primary
  },
  grid: {
    display: "grid",
    gap: "12px",
    gridTemplateColumns: "repeat(auto-fill, minmax(260px, 1fr))"
  },
  cardLink: {
    textDecoration: "none"
  },
  card: {
    background: colors.card,
    border: `1px solid ${colors.border}`,
    borderRadius: "14px",
    boxShadow: "0 8px 20px rgba(16, 40, 28, 0.08)",
    overflow: "hidden"
  },
  cardImage: {
    height: "168px",
    backgroundSize: "cover",
    backgroundPosition: "center"
  },
  meta: {
    margin: "10px 12px 4px",
    color: colors.primary,
    fontSize: fontSizes.xs,
    fontWeight: fontWeights.bold
  },
  cardTitle: {
    margin: "0 12px 6px",
    color: colors.text,
    fontSize: fontSizes.lg,
    fontWeight: fontWeights.semibold
  },
  cardText: {
    margin: "0 12px 6px",
    color: colors.textMuted,
    fontSize: fontSizes.sm
  },
  cardSubMeta: {
    margin: "0 12px 12px",
    color: colors.textDark,
    fontSize: fontSizes.xs
  },
  emptyState: {
    border: `1px dashed ${colors.border}`,
    background: "#f8fcfa",
    borderRadius: "14px",
    textAlign: "center",
    padding: "28px"
  },
  emptyTitle: {
    margin: "0 0 4px",
    color: colors.text,
    fontWeight: fontWeights.semibold
  },
  emptyText: {
    margin: 0,
    color: colors.textMuted,
    fontSize: fontSizes.sm
  }
};

export default BlueprintsPage;
