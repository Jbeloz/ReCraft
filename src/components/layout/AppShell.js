import React from "react";
import { colors } from "../../assets/palette";

function AppShell({ children }) {
  return <div style={styles.shell}>{children}</div>;
}

const styles = {
  shell: {
    minHeight: "100vh",
    background: colors.background,
    display: "flex",
    flexDirection: "column",
    width: "100%",
  },
};

export default AppShell;
