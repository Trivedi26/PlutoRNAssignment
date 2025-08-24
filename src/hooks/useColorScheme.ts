// src/hooks/useColorScheme.ts
import {
  useColorScheme as _useColorScheme,
  ColorSchemeName,
} from "react-native";

export const Colors = {
  light: {
    text: "#000",
    background: "#fff",
    tint: "#2f95dc",
    tabIconDefault: "#ccc",
    tabIconSelected: "#2f95dc",
  },
  dark: {
    text: "#fff",
    background: "#000",
    tint: "#fff",
    tabIconDefault: "#ccc",
    tabIconSelected: "#fff",
  },
};

export function useColorScheme(): "light" | "dark" {
  const scheme: ColorSchemeName = _useColorScheme();
  return scheme === "dark" ? "dark" : "light"; // fallback for null or "no-preference"
}
