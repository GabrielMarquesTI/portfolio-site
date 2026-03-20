import { Container, Grid, Typography, Button, Box } from "@mui/material"

function Hero() {
  return (
    <Box id="home" sx={{ py: 10, mt: 8 }}>
      <Container>
        <Grid container spacing={4} alignItems="center">

          {/* TEXTO */}
          <Grid xs={12} md={6}>
            <Typography variant="h3" fontWeight="bold" color="text.primary" gutterBottom>
              Desenvolvedor Web
            </Typography>

            <Typography variant="h6" color="text.secondary">
              Eu crio sites modernos, rápidos e responsivos para ajudar
              empresas a crescerem no digital.
            </Typography>

            <Button variant="contained" color="primary" sx={{ mt: 2 }}>
              Ver projetos
            </Button>
          </Grid>

          {/* IMAGEM */}
          <Grid xs={12} md={6}>
            <Box
              sx={{
                width: "100%",
                height: 300,
                backgroundColor: "background.paper",
                borderRadius: 2
              }}
            />
          </Grid>

        </Grid>
      </Container>
    </Box>
  )
}

export default Hero
