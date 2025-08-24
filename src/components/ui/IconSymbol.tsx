import { Ionicons } from "@expo/vector-icons"; // you can change to MaterialIcons etc.
import React from "react";

type IconSymbolProps = {
  name: keyof typeof Ionicons.glyphMap; // e.g. "home", "settings"
  size?: number;
  color?: string;
};

export default function IconSymbol({
  name,
  size = 24,
  color = "black",
}: IconSymbolProps) {
  return <Ionicons name={name} size={size} color={color} />;
}
