import React from "react";

function PlaceholderPage({ title, subtitle, children }) {
  return (
    <main style={styles.page}>
      <div style={styles.card}>
        <p style={styles.badge}>Phase 1 In Progress</p>
        <h1 style={styles.title}>{title}</h1>
        <p style={styles.subtitle}>{subtitle}</p>
        {children}
      </div>
    </main>
  );
}

const styles = {
  page: {
    minHeight: "calc(100vh - 58px)",
    background: "#eaf2ee",
    padding: "32px 8vw"
  },
  card: {
    maxWidth: "780px",
    background: "#ffffff",
    border: "1px solid #d6e3dc",
    borderRadius: "16px",
    padding: "24px",
    boxShadow: "0 8px 24px rgba(16, 40, 28, 0.08)"
  },
  badge: {
    display: "inline-block",
    margin: 0,
    marginBottom: "10px",
    fontSize: "11px",
    fontWeight: 700,
    color: "#2f7a57",
    background: "#dff3e8",
    borderRadius: "999px",
    padding: "4px 10px",
    letterSpacing: "0.08em",
    textTransform: "uppercase"
  },
  title: {
    margin: "0 0 8px",
    fontSize: "34px",
    lineHeight: 1.1,
    color: "#17211c"
  },
  subtitle: {
    margin: 0,
    color: "#42554b",
    fontSize: "15px"
  }
};

export default PlaceholderPage;
