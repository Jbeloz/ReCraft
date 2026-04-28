import React from "react";
import { Link } from "react-router-dom";
import { colors } from "../../assets/palette";
import { fonts, fontSizes, fontWeights } from "../../assets/fonts";

/**
 * Reusable Breadcrumb component.
 * Renders a full-bleed pale green bar with constrained inner content.
 *
 * Usage:
 *   <Breadcrumb items={[{ label: "Home", path: "/" }, { label: "Blueprints" }]} />
 *
 * The last item (without a `path`) renders as plain text (current page).
 */
function Breadcrumb({ items }) {
  if (!items || items.length === 0) return null;

  return (
    <nav style={styles.bar}>
      <div style={styles.inner}>
        {items.map((item, index) => {
          const isLast = index === items.length - 1;

          return (
            <React.Fragment key={item.label}>
              {index > 0 && <span style={styles.sep}>›</span>}
              {item.path && !isLast ? (
                <Link to={item.path} style={styles.link}>
                  {item.label}
                </Link>
              ) : (
                <span style={styles.current}>{item.label}</span>
              )}
            </React.Fragment>
          );
        })}
      </div>
    </nav>
  );
}

const styles = {
  bar: {
    width: "100%",
    background: colors.backgroundLight,
    borderBottom: `1px solid ${colors.border}`,
  },
  inner: {
    maxWidth: "1200px",
    margin: "0 auto",
    padding: "0.7rem 2.5rem",
    display: "flex",
    alignItems: "center",
    gap: "0.4rem",
    fontFamily: fonts.primary,
  },
  link: {
    textDecoration: "none",
    color: colors.primary,
    fontSize: fontSizes.sm,
    fontWeight: fontWeights.medium,
  },
  sep: {
    color: colors.textLight,
    fontSize: fontSizes.sm,
  },
  current: {
    color: colors.textDark,
    fontSize: fontSizes.sm,
    fontWeight: fontWeights.semibold,
  },
};

export default Breadcrumb;
