/**
 * Centralized Color System
 * Single source of truth for all colors.
 *
 * Usage:
 * import { themePalettes, legacyPalette } from "@/assets/colors/palette";
 */

export type ThemePreference = "system" | "light" | "dark";
export type ResolvedTheme = "light" | "dark";

export type ThemePalette = {
	background: string;
	surface: string;
	card: string;
	text: string;
	mutedText: string;
	border: string;
	primary: string;
	disabled: string;
	success: string;
	successBg: string;
	error: string;
	errorBg: string;
	blue: string;
	violet: string;
	overlayStrong: string;
	overlaySoft: string;
};

export const themePalettes: Record<ResolvedTheme, ThemePalette> = {
	light: {
		background: "#F2F2F2",
		surface: "#FAFAFA",
		card: "#FFFFFF",
		text: "#141414",
		mutedText: "#676767",
		border: "#E3E3E3",
		primary: "#ECA836",
		disabled: "#F0C777",
		success: "#4CAF50",
		successBg: "#E8F5E9",
		error: "#F44336",
		errorBg: "#FFEBEE",
		blue: "#0095F6",
		violet: "#6E3DEF",
		overlayStrong: "rgba(0, 0, 0, 0.5)",
		overlaySoft: "rgba(0, 0, 0, 0.3)",
	},
	dark: {
		background: "#0E0E0E",
		surface: "#141414",
		card: "#171717",
		text: "#FFFFFF",
		mutedText: "#B8B8B8",
		border: "#2E2E2E",
		primary: "#ECA836",
		disabled: "#B8860E",
		success: "#4CAF50",
		successBg: "#19361E",
		error: "#F44336",
		errorBg: "#3A1A1A",
		blue: "#0095F6",
		violet: "#6E3DEF",
		overlayStrong: "rgba(0, 0, 0, 0.6)",
		overlaySoft: "rgba(0, 0, 0, 0.4)",
	},
};

export const legacyPalette = {
	light: themePalettes.light,
	dark: themePalettes.dark,
};

// Neutral Colors
export const background = "#FFFFFF";
export const text = "#000000";
export const muted = "#4A4A4A";
export const border = "#E0E0E0";
export const black = "#000000";
export const white = "#FFFFFF";

// Primary Brand
export const primary = "#ECA836"; // Gold/Amber

// Grayscale
export const gray100 = "#F5F5F5";
export const gray200 = "#F9F9F9";
export const gray300 = "#D1D1D1";
export const gray400 = "#CCCCCC";
export const gray500 = "#9E9E9E";
export const gray700 = "#4A4A4A";

// Success State
export const success = "#4CAF50"; // Green
export const successBg = "#E8F5E9"; // Light Green background
export const successBorder = "#4CAF50";

// Error State
export const error = "#F44336"; // Red
export const errorBg = "#FFEBEE"; // Light Red background
export const errorBorder = "#F44336";

// Event Types
export const eventWedding = "#FFB6C1"; // Pink
export const eventCorporate = "#87CEEB"; // Light Blue
export const eventBirthday = "#DDA0DD"; // Plum
export const eventProduct = "#F0E68C"; // Khaki
export const eventConcert = "#98FB98"; // Pale Green
export const eventOpening = "#FFA07A"; // Light Salmon

// Light Backgrounds
export const backgroundLight = "#FAFAFA";
export const backgroundLighter = "#F9F9F9";
export const backgroundInput = "#F5F5F5";

// Overlays
export const overlayDark = "rgba(0, 0, 0, 0.5)";
export const overlayLight = "rgba(0, 0, 0, 0.3)";
