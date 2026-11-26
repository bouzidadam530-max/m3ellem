/**
 * Semantic design tokens for the mobile app.
 *
 * These tokens mirror the naming conventions used in web artifacts (index.css)
 * so that multi-artifact projects share a cohesive visual identity.
 *
 * Replace the placeholder values below with values that match the project's
 * brand. If a sibling web artifact exists, read its index.css and convert the
 * HSL values to hex so both artifacts use the same palette.
 *
 * To add dark mode, add a `dark` key with the same token names.
 * The useColors() hook will automatically pick it up.
 */

const colors = {
  light: {
    // Legacy aliases (kept for backward compatibility)
    text: '#101612',
    tint: '#16834A',

    // Core surfaces
    background: '#FFFFFF',
    foreground: '#101612',

    // Cards / elevated surfaces
    card: '#FFFFFF',
    cardForeground: '#101612',

    // Primary action color (buttons, links, active states)
    primary: '#16834A',
    primaryForeground: '#FFFFFF',

    // Secondary / less-emphasis interactive surfaces
    secondary: '#F0F7F2',
    secondaryForeground: '#1E3E2A',

    // Muted / subdued elements (dividers, timestamps, placeholders)
    muted: '#F5F7F5',
    mutedForeground: '#6C756F',

    // Accent highlights (badges, selected items, focus rings)
    accent: '#EAF5ED',
    accentForeground: '#14532D',

    // Destructive actions (delete, error states)
    destructive: '#DC2626',
    destructiveForeground: '#FFFFFF',

    // Marketplace accents and image treatments
    star: '#D59A1C',
    scrim: 'rgba(0, 0, 0, 0.12)',
    primaryOverlay: 'rgba(255, 255, 255, 0.15)',

    // Borders and input outlines
    border: '#E5EBE7',
    input: '#DDE7E0',
  },

  // Border radius (in px). Sync from the sibling web artifact's --radius
  // CSS variable. This value applies to cards, buttons, inputs, and modals.
  radius: 18,
};

export default colors;
