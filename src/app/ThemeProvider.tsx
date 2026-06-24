"use client";

import { Theme } from "@astryxdesign/core";
import { defaultTheme } from "@astryxdesign/theme-default/built";

export function ThemeProvider({ children }: { children: React.ReactNode }) {
  return <Theme theme={defaultTheme}>{children}</Theme>;
}
