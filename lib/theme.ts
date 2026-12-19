export type Theme = "dark" | "light";

export const THEME_KEY = "fz-theme";

// Browser bar color on phones, same as --bg in globals.css.
export const THEME_COLORS: Record<Theme, string> = {
  dark: "#000000",
  light: "#fbfbfc",
};

// Runs in <head> before paint, so a saved light theme never flashes dark.
export const themeScript = `(function(){try{var t=localStorage.getItem("${THEME_KEY}")==="light"?"light":"dark";document.documentElement.setAttribute("data-theme",t);var m=document.querySelector('meta[name="theme-color"]');if(m)m.setAttribute("content",t==="light"?"${THEME_COLORS.light}":"${THEME_COLORS.dark}")}catch(e){}})()`;

export function applyTheme(theme: Theme) {
  document.documentElement.dataset.theme = theme;
  document
    .querySelector('meta[name="theme-color"]')
    ?.setAttribute("content", THEME_COLORS[theme]);
  try {
    localStorage.setItem(THEME_KEY, theme);
  } catch {}
}
