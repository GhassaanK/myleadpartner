import { buildLegacyTheme } from "sanity";

/** The funnel mark, shown top left in the editor. */
export function StudioLogo() {
  return (
    <svg viewBox="0 0 317 198" width="22" height="14" aria-hidden="true" style={{ display: "block" }}>
      <path d="M0 0H317L276 50H41Z" fill="#19eb86" />
      <path d="M56 68H262L159 198Z" fill="#19eb86" />
    </svg>
  );
}

/** Brand colours for the editor: black buttons and mint accents, like the site. */
export const studioTheme = buildLegacyTheme({
  "--black": "#0b1712",
  "--white": "#ffffff",
  "--gray": "#5c6b64",
  "--gray-base": "#5c6b64",
  "--component-bg": "#ffffff",
  "--component-text-color": "#0b1712",
  "--brand-primary": "#067345",
  "--default-button-color": "#5c6b64",
  "--default-button-primary-color": "#0b1712",
  "--default-button-success-color": "#067345",
  "--default-button-warning-color": "#b7791f",
  "--default-button-danger-color": "#c0392b",
  "--state-info-color": "#067345",
  "--state-success-color": "#067345",
  "--state-warning-color": "#b7791f",
  "--state-danger-color": "#c0392b",
  "--main-navigation-color": "#0b1712",
  "--main-navigation-color--inverted": "#ffffff",
  "--focus-color": "#19eb86",
});
