import { createTheme } from "@mui/material/styles";

const theme = createTheme({
  palette: {
    mode: "dark",

    primary: {
      main: "#147b7b", // Seu Teal característico
      contrastText: "#ffffff",
    },

    secondary: {
      main: "#0b2840", // Seu Azul Marinho
    },

    background: {
      // Um azul quase preto para o fundo geral (mais profundidade)
      default: "#05111a", 
      // O seu azul marinho para destacar seções e cards
      paper: "#0b2840", 
    },

    text: {
      primary: "#ffffff",
      secondary: "#b0b0b0",
    },

    divider: "rgba(255, 255, 255, 0.12)",
  },

  shape: {
    borderRadius: 8,
  },

 typography: {
    fontFamily: "'Inter', sans-serif",
    h1: { fontWeight: 800 },
    h2: { fontWeight: 800 },
    h3: { fontWeight: 700 },
    h4: { fontWeight: 700 }, // Títulos das seções
    h5: { fontWeight: 600 },
    h6: { fontWeight: 600 },
    body1: {
      lineHeight: 1.6, // Melhora a leitura do seu "Sobre mim"
    },
    button: {
      fontWeight: 600,
      textTransform: "none", // Mantém o texto dos botões natural
    },
  },

  components: {
    MuiButton: {
      styleOverrides: {
        root: {
          borderRadius: 10,
          padding: "8px 20px",
          transition: "0.2s ease-in-out",
          "&:hover": {
            transform: "scale(1.02)",
          },
        },
      },
    },

    MuiCard: {
      styleOverrides: {
        root: {
          borderRadius: 16, // Bordas um pouco mais arredondadas ficam mais modernas
          backgroundColor: "#0b2840", // Usa o seu azul favorito
          backgroundImage: "none", // Remove o overlay cinza padrão do MUI Dark
          boxShadow: "0px 10px 30px rgba(0,0,0,0.3)",
          transition: "0.3s cubic-bezier(0.4, 0, 0.2, 1)",
          "&:hover": {
            transform: "translateY(-8px)",
            boxShadow: "0px 15px 35px rgba(20, 123, 123, 0.2)", // Brilho sutil na cor primária
          },
        },
      },
    },

    MuiPaper: {
      styleOverrides: {
        root: {
          backgroundImage: "none",
        },
      },
    },

    MuiChip: {
      styleOverrides: {
        root: {
          fontWeight: 600,
        },
      },
    },
  },
});

export default theme;