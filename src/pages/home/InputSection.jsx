import React from "react";
import { Link } from "react-router-dom";
import { colors } from "../../assets/palette";
import { fonts, fontSizes, fontWeights, typographyPresets } from "../../assets/fonts";
import { blockTheme, createButtonStyle } from "../../assets/styleHelpers";

const TRANSITION_FAST = "150ms ease";

const INPUT_CARDS = [
  {
    icon: "TYPE",
    title: "Type Materials",
    description: "Enter what you have and get blueprint matches instantly.",
    linkText: "Try text input",
    linkTo: "/scan",
  },
  {
    icon: "SCAN",
    title: "Scan Materials",
    description: "Use camera or file upload to auto-detect reusable materials.",
    linkText: "Open scanner",
    linkTo: "/scan",
  },
];

const GRASS_PIXELS = [
  { left: "0%", top: "0px", width: "7.5%", height: "30px", background: "#72a860" },
  { left: "2.5%", top: "12px", width: "3.6%", height: "14px", background: "#5f914f" },
  { left: "8%", top: "0px", width: "5.8%", height: "22px", background: "#8ab878" },
  { left: "12.6%", top: "10px", width: "7.4%", height: "20px", background: "#6aa15a" },
  { left: "20.8%", top: "0px", width: "4.2%", height: "28px", background: "#5c8f4c" },
  { left: "24.2%", top: "8px", width: "8.5%", height: "18px", background: "#7eb06d" },
  { left: "31.5%", top: "0px", width: "3.4%", height: "30px", background: "#4f7f43" },
  { left: "35.4%", top: "0px", width: "8.8%", height: "24px", background: "#6fa85d" },
  { left: "43%", top: "12px", width: "5.2%", height: "18px", background: "#86b875" },
  { left: "49%", top: "0px", width: "6.4%", height: "30px", background: "#5c914e" },
  { left: "54.8%", top: "8px", width: "4.1%", height: "16px", background: "#7bae6a" },
  { left: "59.4%", top: "0px", width: "8.2%", height: "26px", background: "#6ca35b" },
  { left: "67%", top: "10px", width: "5.4%", height: "20px", background: "#8bbb77" },
  { left: "72.8%", top: "0px", width: "4.7%", height: "30px", background: "#548546" },
  { left: "77.2%", top: "0px", width: "7.7%", height: "22px", background: "#72a860" },
  { left: "83.5%", top: "12px", width: "4.8%", height: "18px", background: "#649a53" },
  { left: "88.9%", top: "0px", width: "5.5%", height: "26px", background: "#86b875" },
  { left: "94%", top: "8px", width: "6%", height: "22px", background: "#5b8e4c" },
];

const GRASS_DROPS = [
  { left: "4.2%", width: "22px", height: "16px", background: "#5a8e4b" },
  { left: "9.4%", width: "34px", height: "28px", background: "#7aae67" },
  { left: "17.8%", width: "19px", height: "38px", background: "#3f7540" },
  { left: "26.4%", width: "31px", height: "18px", background: "#88b976" },
  { left: "32.6%", width: "22px", height: "34px", background: "#61964f" },
  { left: "43.8%", width: "28px", height: "22px", background: "#78aa65" },
  { left: "53.8%", width: "24px", height: "40px", background: "#458045" },
  { left: "64.3%", width: "36px", height: "18px", background: "#88b976" },
  { left: "70.4%", width: "21px", height: "30px", background: "#659b53" },
  { left: "79.5%", width: "30px", height: "20px", background: "#73a861" },
  { left: "86.1%", width: "23px", height: "36px", background: "#3f7540" },
  { left: "95.1%", width: "17px", height: "22px", background: "#7aae67" },
];

const DIRT_PIXELS = [
  { left: "0.7%", top: "7px", width: "42px", height: "24px", background: "#806236" },
  { left: "5.5%", top: "24px", width: "52px", height: "22px", background: "#54483a" },
  { left: "12.3%", top: "11px", width: "38px", height: "32px", background: "#6e5933" },
  { left: "18.2%", top: "32px", width: "56px", height: "18px", background: "#8a6e3d" },
  { left: "24.7%", top: "4px", width: "46px", height: "27px", background: "#5a4c3a" },
  { left: "30.6%", top: "24px", width: "34px", height: "24px", background: "#765f35" },
  { left: "36.2%", top: "8px", width: "60px", height: "20px", background: "#8b7043" },
  { left: "44.4%", top: "30px", width: "50px", height: "20px", background: "#5e503b" },
  { left: "51.1%", top: "12px", width: "42px", height: "28px", background: "#7c663d" },
  { left: "58%", top: "33px", width: "66px", height: "17px", background: "#927744" },
  { left: "65.5%", top: "5px", width: "40px", height: "24px", background: "#5b4c37" },
  { left: "72.1%", top: "21px", width: "57px", height: "24px", background: "#7a6137" },
  { left: "80.8%", top: "11px", width: "36px", height: "31px", background: "#8d7240" },
  { left: "86.6%", top: "34px", width: "52px", height: "16px", background: "#5a4934" },
  { left: "92.4%", top: "7px", width: "58px", height: "25px", background: "#745d36" },
];

const SECTION_DIRT_PIXELS = [
  { left: "3%", top: "112px", width: "48px", height: "42px", background: "#735a35", opacity: 0.45 },
  { left: "11%", top: "188px", width: "84px", height: "38px", background: "#4f4738", opacity: 0.28 },
  { left: "22%", top: "94px", width: "62px", height: "70px", background: "#856c3e", opacity: 0.3 },
  { left: "39%", top: "158px", width: "72px", height: "44px", background: "#594b37", opacity: 0.26 },
  { left: "57%", top: "116px", width: "92px", height: "48px", background: "#80673d", opacity: 0.32 },
  { left: "70%", top: "216px", width: "54px", height: "42px", background: "#4c4334", opacity: 0.3 },
  { left: "84%", top: "138px", width: "74px", height: "54px", background: "#8e7241", opacity: 0.26 },
  { left: "93%", top: "244px", width: "44px", height: "58px", background: "#5d4d34", opacity: 0.24 },
];

function InputSection() {
  return (
    <section style={styles.section}>
      <div style={styles.sectionTexture} aria-hidden="true">
        {SECTION_DIRT_PIXELS.map((pixel, index) => (
          <span key={`section-dirt-${index}`} style={{ ...styles.sectionDirtPixel, ...pixel }} />
        ))}
      </div>
      <div style={styles.pixelGrass} aria-hidden="true">
        <div style={styles.grassLayer}>
          {GRASS_PIXELS.map((pixel, index) => (
            <span key={`grass-pixel-${index}`} style={{ ...styles.grassPixel, ...pixel }} />
          ))}
        </div>
        <div style={styles.dirtLayer}>
          {GRASS_DROPS.map((drop, index) => (
            <span key={`grass-drop-${index}`} style={{ ...styles.grassDrop, ...drop }} />
          ))}
          {DIRT_PIXELS.map((pixel, index) => (
            <span key={`dirt-pixel-${index}`} style={{ ...styles.dirtPixel, ...pixel }} />
          ))}
        </div>
      </div>
      <div style={styles.inner}>
        <span style={styles.sectionTag}>INPUT / SEARCH</span>
        <h2 style={styles.sectionTitle}>Choose your path</h2>
        <p style={styles.sectionSub}>Type in what you have or scan materials directly</p>
        <div style={styles.grid}>
          {INPUT_CARDS.map((card) => (
            <article
              key={card.title}
              style={styles.card}
              onMouseEnter={(e) => {
                e.currentTarget.style.transform = "translateY(-2px)";
                e.currentTarget.style.boxShadow = `6px 6px 0 ${colors.borderDark}`;
              }}
              onMouseLeave={(e) => {
                e.currentTarget.style.transform = "translateY(0)";
                e.currentTarget.style.boxShadow = blockTheme.shadow;
              }}
            >
              <div style={styles.iconWrapper}>{card.icon}</div>
              <h3 style={styles.cardTitle}>{card.title}</h3>
              <p style={styles.cardText}>{card.description}</p>
              <Link
                to={card.linkTo}
                style={styles.button}
                onMouseEnter={(e) => {
                  e.currentTarget.style.background = colors.primaryDark;
                }}
                onMouseLeave={(e) => {
                  e.currentTarget.style.background = colors.primary;
                }}
              >
                {card.linkText}
              </Link>
            </article>
          ))}
        </div>
      </div>
    </section>
  );
}

const styles = {
  section: {
    width: "100%",
    padding: "118px 0 44px",
    position: "relative",
    overflow: "hidden",
    backgroundColor: "#67593f",
    backgroundImage:
      "linear-gradient(90deg, rgba(41, 31, 18, 0.18) 1px, transparent 1px), linear-gradient(180deg, rgba(255, 243, 205, 0.05) 1px, transparent 1px)",
    backgroundSize: "40px 40px, 40px 40px",
    backgroundPosition: "11px 0, 0 17px",
    borderBottom: `3px solid ${colors.borderDark}`,
  },
  sectionTexture: {
    position: "absolute",
    inset: 0,
    zIndex: 0,
    pointerEvents: "none",
  },
  sectionDirtPixel: {
    position: "absolute",
    imageRendering: "pixelated",
  },
  pixelGrass: {
    position: "absolute",
    top: 0,
    left: 0,
    right: 0,
    zIndex: 1,
    height: "86px",
    background: "#6d5530",
    borderTop: `3px solid ${colors.borderDark}`,
    borderBottom: `3px solid ${colors.borderDark}`,
    boxShadow: "0 5px 0 rgba(31, 27, 20, 0.28)",
  },
  grassLayer: {
    height: "30px",
    backgroundColor: "#60944f",
    position: "relative",
    overflow: "hidden",
  },
  grassPixel: {
    position: "absolute",
    imageRendering: "pixelated",
  },
  dirtLayer: {
    position: "relative",
    height: "56px",
    overflow: "hidden",
    backgroundColor: "#6d5733",
    backgroundImage:
      "linear-gradient(90deg, rgba(42, 33, 23, 0.14) 1px, transparent 1px), linear-gradient(180deg, rgba(255, 231, 164, 0.05) 1px, transparent 1px)",
    backgroundSize: "22px 22px, 22px 22px",
    backgroundPosition: "7px 0, 0 9px",
  },
  grassDrop: {
    position: "absolute",
    top: 0,
    zIndex: 2,
  },
  dirtPixel: {
    position: "absolute",
    zIndex: 1,
    opacity: 0.72,
    imageRendering: "pixelated",
  },
  inner: {
    maxWidth: "1200px",
    margin: "0 auto",
    padding: "0 40px",
    position: "relative",
    zIndex: 2,
  },
  sectionTag: {
    ...typographyPresets.sectionTag,
    display: "block",
    marginBottom: "6px",
    color: colors.mint,
    textShadow: `2px 2px 0 ${colors.borderDark}`,
  },
  sectionTitle: {
    ...typographyPresets.sectionTitle,
    margin: "0 0 6px",
    color: colors.card,
    textShadow: `3px 3px 0 ${colors.borderDark}`,
  },
  sectionSub: {
    ...typographyPresets.sectionSub,
    margin: "0 0 26px",
    color: "#f8edc9",
  },
  grid: {
    display: "grid",
    gap: "16px",
    gridTemplateColumns: "repeat(auto-fit, minmax(280px, 1fr))",
  },
  card: {
    background: colors.card,
    border: blockTheme.border,
    borderRadius: blockTheme.radius,
    padding: "20px",
    textAlign: "center",
    transition: `box-shadow ${TRANSITION_FAST}, transform ${TRANSITION_FAST}`,
    boxShadow: blockTheme.shadow,
  },
  iconWrapper: {
    display: "inline-flex",
    alignItems: "center",
    justifyContent: "center",
    minWidth: "48px",
    height: "28px",
    marginBottom: "12px",
    padding: "0 10px",
    borderRadius: blockTheme.radius,
    border: blockTheme.borderSoft,
    background: colors.mintSoft,
    color: colors.brandDeep,
    fontSize: fontSizes.xxs,
    fontWeight: fontWeights.black,
    fontFamily: fonts.display,
  },
  cardTitle: {
    ...typographyPresets.cardTitle,
    margin: "0 0 6px",
    fontSize: fontSizes.lg,
    fontWeight: fontWeights.bold,
  },
  cardText: {
    margin: "0 0 16px",
    color: colors.textMuted,
    fontSize: fontSizes.xs,
    lineHeight: 1.6,
    fontFamily: fonts.primary,
  },
  button: {
    ...createButtonStyle("primary"),
    display: "inline-block",
    color: colors.white,
    textDecoration: "none",
    transition: `background ${TRANSITION_FAST}`,
  },
};

export default InputSection;
