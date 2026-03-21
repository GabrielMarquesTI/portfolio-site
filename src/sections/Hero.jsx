import { Container, Typography, Button, Box } from "@mui/material";

function Hero() {
  return (
    <Box 
      id="home" 
      sx={{ 
        // 1. Reduzimos drasticamente o padding vertical
        py: { xs: 12, md: 15 }, 
        display: "flex", 
        flexDirection: "column",
        alignItems: "center",
        justifyContent: "center",
        textAlign: "center",
        // 2. Removemos o minHeight de 80vh para o conteúdo subir
        backgroundColor: "background.default"
      }}
    >
      <Container maxWidth="md">
        
        {/* TITULO PRINCIPAL */}
        <Typography 
          variant="h2" 
          component="h1" 
          fontWeight="900" 
          gutterBottom
          sx={{ 
            fontSize: { xs: "3rem", md: "4.5rem" }, // Reduzi um pouco de 5rem para não empurrar muito pra baixo
            textTransform: "none", // Mudamos para none conforme conversamos antes
            letterSpacing: -1.5,
            lineHeight: 1.1,
            mb: 2
          }}
        >
          Sua Empresa no <Box component="span" sx={{ color: "primary.main" }}>Automático.</Box>
        </Typography>

        {/* SUBTITULO */}
        <Typography 
          variant="h5" 
          color="text.secondary" 
          sx={{ 
            mb: 6, 
            maxWidth: "650px", 
            mx: "auto",
            lineHeight: 1.6,
            fontWeight: 400
          }}
        >
          Desenvolvendo sistemas e automações inteligentes 
          para o seu negócio.
        </Typography>

        {/* BOTOES DE AÇÃO */}
        <Box sx={{ display: "flex", gap: 2, justifyContent: "center", flexWrap: "wrap" }}>
          <Button 
            variant="contained" 
            size="large" 
            href="#projects"
            sx={{ 
              borderRadius: 2, 
              px: 4, 
              py: 1.5, // Botão um pouco mais gordinho fica mais moderno
              fontWeight: "bold",
              textTransform: "none" 
            }}
          >
            Ver Soluções
          </Button>
          <Button 
            variant="outlined" 
            size="large" 
            href="#contact"
            sx={{ 
              borderRadius: 2, 
              px: 4, 
              py: 1.5,
              fontWeight: "bold",
              textTransform: "none" 
            }}
          >
            Contato
          </Button>
        </Box>

      </Container>
    </Box>
  );
}

export default Hero;