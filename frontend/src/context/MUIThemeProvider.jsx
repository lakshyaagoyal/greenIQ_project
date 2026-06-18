import React from "react";
import {
  ThemeProvider as MuiThemeProvider,
  createTheme,
} from "@mui/material/styles";
import { useTheme } from "./ThemeContext";

/**
 * MUIThemeProvider — Wraps MUI components so they respect the app's dark mode toggle.
 * Updated to match the new emerald-based design system.
 */
const MUIThemeWrapper = ({ children }) => {
  const { darkMode } = useTheme();

  const theme = React.useMemo(
    () =>
      createTheme({
        palette: {
          mode: darkMode ? "dark" : "light",
          primary: {
            main: "#059669",
            light: "#34d399",
            dark: "#047857",
            contrastText: "#ffffff",
          },
          secondary: {
            main: "#1e293b",
          },
          background: {
            default: darkMode ? "#0f172a" : "#f8fafc",
            paper: darkMode ? "#1e293b" : "#ffffff",
          },
          text: {
            primary: darkMode ? "#e2e8f0" : "#1f2937",
            secondary: darkMode ? "#94a3b8" : "#6b7280",
          },
          divider: darkMode ? "#334155" : "#e5e7eb",
          error: {
            main: "#dc2626",
          },
          success: {
            main: "#16a34a",
          },
          warning: {
            main: "#d97706",
          },
          info: {
            main: "#2563eb",
          },
        },
        shape: {
          borderRadius: 12,
        },
        typography: {
          fontFamily: [
            "Inter",
            "system-ui",
            "-apple-system",
            "sans-serif",
          ].join(","),
          button: {
            textTransform: "none",
            fontWeight: 500,
          },
        },
        components: {
          MuiTextField: {
            styleOverrides: {
              root: {
                transition: "all 150ms ease-in-out",
                "& .MuiOutlinedInput-root": {
                  backgroundColor: darkMode ? "#1e293b" : "#ffffff",
                  borderRadius: "0.75rem",
                  transition: "all 150ms ease-in-out",
                  "& fieldset": {
                    borderColor: darkMode ? "#334155" : "#e5e7eb",
                  },
                  "&:hover fieldset": {
                    borderColor: darkMode ? "#475569" : "#d1d5db",
                  },
                  "&.Mui-focused fieldset": {
                    borderColor: "#059669",
                    borderWidth: 2,
                  },
                },
                "& .MuiInputLabel-root": {
                  color: darkMode ? "#94a3b8" : "#6b7280",
                  "&.Mui-focused": {
                    color: "#059669",
                  },
                },
                "& .MuiOutlinedInput-input": {
                  color: darkMode ? "#e2e8f0" : "#1f2937",
                },
              },
            },
          },
          MuiButton: {
            styleOverrides: {
              root: {
                textTransform: "none",
                borderRadius: "0.75rem",
                fontWeight: 500,
                padding: "10px 24px",
                transition: "all 150ms ease-in-out",
                "&:hover": {
                  transform: "translateY(-0.5px)",
                },
              },
              contained: {
                boxShadow: "0 1px 3px rgba(0,0,0,0.08)",
                "&:hover": {
                  boxShadow: "0 4px 6px rgba(0,0,0,0.1)",
                },
              },
            },
          },
          MuiIconButton: {
            styleOverrides: {
              root: {
                transition: "all 150ms ease-in-out",
                borderRadius: "0.75rem",
              },
            },
          },
          MuiChip: {
            styleOverrides: {
              root: {
                borderRadius: "0.5rem",
                transition: "all 150ms ease-in-out",
              },
            },
          },
          MuiPaper: {
            styleOverrides: {
              root: {
                transition: "background-color 150ms ease-in-out, color 150ms ease-in-out, box-shadow 150ms ease-in-out",
                borderRadius: "0.75rem",
              },
              elevation1: {
                boxShadow: "0 1px 3px rgba(0,0,0,0.04), 0 1px 2px rgba(0,0,0,0.06)",
              },
            },
          },
          MuiCard: {
            styleOverrides: {
              root: {
                borderRadius: "0.75rem",
                boxShadow: "0 1px 3px rgba(0,0,0,0.04), 0 1px 2px rgba(0,0,0,0.06)",
              },
            },
          },
          MuiTableContainer: {
            styleOverrides: {
              root: {
                borderRadius: "0.75rem",
                border: `1px solid ${darkMode ? "#334155" : "#e5e7eb"}`,
              },
            },
          },
          MuiTableHead: {
            styleOverrides: {
              root: {
                "& .MuiTableCell-head": {
                  fontWeight: 600,
                  fontSize: "0.75rem",
                  textTransform: "uppercase",
                  letterSpacing: "0.05em",
                  color: darkMode ? "#94a3b8" : "#6b7280",
                  backgroundColor: darkMode ? "#1e293b" : "#f8fafc",
                  borderBottom: `2px solid ${darkMode ? "#334155" : "#e5e7eb"}`,
                },
              },
            },
          },
          MuiTableCell: {
            styleOverrides: {
              root: {
                borderBottomColor: darkMode ? "#334155" : "#e5e7eb",
                color: darkMode ? "#e2e8f0" : "#374151",
                padding: "12px 16px",
              },
            },
          },
          MuiAlert: {
            styleOverrides: {
              root: {
                borderRadius: "0.75rem",
              },
              standardSuccess: {
                backgroundColor: darkMode ? "rgba(5, 150, 105, 0.15)" : "#ecfdf5",
                color: darkMode ? "#6ee7b7" : "#065f46",
              },
              standardError: {
                backgroundColor: darkMode ? "rgba(220, 38, 38, 0.15)" : "#fef2f2",
                color: darkMode ? "#fca5a5" : "#991b1b",
              },
              standardWarning: {
                backgroundColor: darkMode ? "rgba(217, 119, 6, 0.15)" : "#fffbeb",
                color: darkMode ? "#fcd34d" : "#92400e",
              },
              standardInfo: {
                backgroundColor: darkMode ? "rgba(37, 99, 235, 0.15)" : "#eff6ff",
                color: darkMode ? "#93c5fd" : "#1e40af",
              },
            },
          },
          MuiDialog: {
            styleOverrides: {
              paper: {
                borderRadius: "1rem",
                boxShadow: "0 25px 50px -12px rgba(0,0,0,0.25)",
              },
            },
          },
          MuiTooltip: {
            styleOverrides: {
              tooltip: {
                borderRadius: "0.5rem",
                fontSize: "0.75rem",
                padding: "6px 12px",
              },
            },
          },
        },
      }),
    [darkMode]
  );

  return <MuiThemeProvider theme={theme}>{children}</MuiThemeProvider>;
};

export default MUIThemeWrapper;
