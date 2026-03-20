import { createTheme } from "@mui/material/styles"

const theme = createTheme({
  palette: {
    mode: "dark",

    primary: {
      main: "#147b7b"
    },

    secondary: {
      main: "#0b2840"
    },

    background: {
      default: "#0c171e",
      paper: "#0b2840"
    },

    text: {
      primary: "#ffffff",
      secondary: "#b0b0b0"
    }
  },

  shape: {
    borderRadius: 8
  },

  typography: {
    fontFamily: "Arial, sans-serif",
    h4: {
      fontWeight: 700
    },
    h3: {
      fontWeight: 700
    }
  },

  components: {
    MuiButton: {
      styleOverrides: {
        root: {
          borderRadius: 10,
          textTransform: "none",
          fontWeight: "bold",
          padding: "8px 16px"
        }
      }
    },

    MuiCard: {
      styleOverrides: {
        root: {
          borderRadius: 12,
          backgroundColor: "#0b2840",
          transition: "0.3s",
          "&:hover": {
            transform: "translateY(-5px)"
          }
        }
      }
    }
  }
})

export default theme
