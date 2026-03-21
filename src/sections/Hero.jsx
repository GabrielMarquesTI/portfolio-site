import { Container, Typography, Button, Box } from "@mui/material";

function Hero() {
  return (
    <Box 
      id="home" 
      sx={{ 
        py: { xs: 10, md: 20 }, 
        display: "flex", 
        flexDirection: "column",
        alignItems: "center",
        justifyContent: "center",
        textAlign: "center",
        minHeight: "80vh"
      }}
    >
      <Container maxWidth="md">
        
        {/* TITULO PRINCIPAL - CURTO E DIRETO */}
        <Typography 
          variant="h2" 
          component="h1" 
          fontWeight="900" 
          gutterBottom
          sx={{ fontSize: { xs: "3rem", md: "5rem" }, textTransform: "capitalize", letterSpacing: -1 }}
        >
          Sua empresa no automático.
        </Typography>

        {/* SUBTITULO - EXPLICAÇÃO RÁPIDA */}
        <Typography 
          variant="h5" 
          color="text.secondary" 
          sx={{ mb: 4, maxWidth: "600px", mx: "auto" }}
        >
          Desenvolvendo sistemas e automações inteligentes 
          para o seu negocio.
        </Typography>

        {/* BOTOES DE AÇÃO */}
        <Box sx={{ display: "flex", gap: 2, justifyContent: "center", flexWrap: "wrap" }}>
          <Button 
            variant="contained" 
            size="large" 
            href="#projects"
            sx={{ borderRadius: 2, px: 4, fontWeight: "bold" }}
          >
            Ver Soluções
          </Button>
          <Button 
            variant="outlined" 
            size="large" 
            href="#contact"
            sx={{ borderRadius: 2, px: 4 }}
          >
            Orçamento
          </Button>
        </Box>

      </Container>
    </Box>
  );
}

export default Hero;