// src/theme.ts
import { createTheme, alpha } from '@mui/material/styles';

const brand = {
  neon:   '#7CFF4F',   // main brand green
  neon600:'#54E33B',   // hover/active
  neon200:'#D9FFD0',   // subtle accents
  bg:     '#0B0D0F',   // app background
  surface:'#121417',   // cards
  text:   '#E9ECEF',   // primary text
};

export const theme = createTheme({
  palette: {
    mode: 'dark',
    primary: {
      main: brand.neon,
      light: brand.neon200,
      dark: brand.neon600,
      contrastText: '#0A0A0A',
    },
    background: {
      default: brand.bg,
      paper: brand.surface,
    },
    text: {
      primary: brand.text,
      secondary: alpha(brand.text, 0.7),
    },
    divider: alpha('#FFFFFF', 0.1),
    success: { main: brand.neon },
  },
  shape: { borderRadius: 10 },
  typography: {
    fontFamily: `'Inter', system-ui, -apple-system, Segoe UI, Roboto, sans-serif`,
    h5: { fontWeight: 700, letterSpacing: 0.2 },
    button: { textTransform: 'none', fontWeight: 600, letterSpacing: 0.2 },
  },
  components: {
    MuiCssBaseline: {
      styleOverrides: `
        :root { --glow: 0 0 0 0 rgba(0,0,0,0); }
        html, body, #root { min-height: 100%; }
        body {
          background:
            radial-gradient(1200px 600px at 60% -10%, rgba(124,255,79,0.08), transparent),
            radial-gradient(1000px 500px at -10% 20%, rgba(124,255,79,0.06), transparent),
            radial-gradient(900px 450px at 50% 120%, rgba(124,255,79,0.07), transparent),
            ${brand.bg};
          /* keep the glow anchored to the viewport so it doesn’t "end" mid page */
          background-attachment: fixed, fixed, fixed, fixed;
          color-scheme: dark;
        }
      `,
    },

    // Buttons get neon rings on hover/focus
    MuiButton: {
      styleOverrides: {
        root: ({}) => ({
          borderRadius: 999,
          boxShadow: 'none',
          '&:hover': {
            boxShadow: `0 0 0 3px ${alpha(brand.neon, 0.2)}`,
            backgroundColor: alpha(brand.neon, 0.14),
          },
          '&:focus-visible': {
            boxShadow: `0 0 0 3px ${alpha(brand.neon, 0.35)}`,
          },
        }),
        containedPrimary: {
          color: '#0A0A0A',
          backgroundColor: brand.neon,
          '&:hover': { backgroundColor: brand.neon600 },
        },
        outlinedPrimary: {
          borderColor: alpha(brand.neon, 0.6),
          '&:hover': { borderColor: brand.neon, backgroundColor: alpha(brand.neon, 0.06) },
        },
      },
    },

    // Chips / ToggleButtons = pill + neon selected
    MuiToggleButtonGroup: {
      styleOverrides: {
        root: { borderRadius: 999, padding: 2, background: alpha('#fff', 0.03) },
      },
    },
    MuiToggleButton: {
      styleOverrides: {
        root: {
          border: 'none',
          color: alpha('#fff', 0.8),
          '&.Mui-selected': {
            backgroundColor: alpha(brand.neon, 0.22),
            color: brand.neon,
          },
          '&:hover': { backgroundColor: alpha(brand.neon, 0.12) },
        },
      },
    },

    // TextField focus ring = neon
    MuiOutlinedInput: {
      styleOverrides: {
        root: {
          backgroundColor: alpha('#fff', 0.02),
          '& fieldset': { borderColor: alpha('#fff', 0.12) },
          '&:hover fieldset': { borderColor: alpha(brand.neon, 0.4) },
          '&.Mui-focused fieldset': { borderColor: brand.neon, boxShadow: `0 0 0 3px ${alpha(brand.neon, 0.25)}` },
        },
        input: { color: brand.text },
      },
    },
    MuiInputLabel: {
      styleOverrides: { root: { color: alpha(brand.text, 0.7) } },
    },

    // Switch (Accepting/Published) with neon thumb when ON
    MuiSwitch: {
      styleOverrides: {
        switchBase: {
          '&.Mui-checked': {
            color: brand.neon,
            '& + .MuiSwitch-track': { backgroundColor: alpha(brand.neon, 0.35) },
          },
        },
        track: { backgroundColor: alpha('#fff', 0.2) },
      },
    },

    // Tabs indicator = neon bar/underline
    MuiTabs: {
      styleOverrides: {
        indicator: { backgroundColor: brand.neon, height: 3, borderRadius: 3 },
      },
    },

    // Cards
    MuiCard: {
      styleOverrides: {
        root: { backgroundColor: brand.surface, border: `1px solid ${alpha('#fff', 0.08)}` },
      },
    },
    MuiCardHeader: {
      styleOverrides: {
        title: { color: brand.text, fontWeight: 600 },
      },
    },
  },
});