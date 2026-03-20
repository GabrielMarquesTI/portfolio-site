import { Container, Grid, Typography, Box, Chip } from "@mui/material"

function About() {
  return (
    <Box id="about" sx={{ py: 10}}>
      <Container>
        <Grid container spacing={4} alignItems="center">

          {/* TEXTO */}
          <Grid item xs={12} md={6}>
            <Typography variant="h4" fontWeight="bold" gutterBottom>
              Sobre mim
            </Typography>

            <Typography variant="body1" color="text.secondary" sx={{ mb: 2}}>
              Sou desenvolvedor web com foco na criação de sites modernos,
              responsivos e voltados para resultados. Tenho experiência em
              suporte técnico, o que me permite entender melhor as dores dos
              usuários e entregar soluções mais eficientes.
            </Typography>

            <Typography variant="body1" color="text.secondary" sx={{ mb: 2}}>
              Meu objetivo é ajudar empresas e profissionais a terem presença
              digital de qualidade, com sites rápidos, bem estruturados e
              visualmente profissionais.
            </Typography>

            {/* TECNOLOGIAS */}
            <Box sx={{ mt: 2, display: "flex", gap: 1, flexWrap: "wrap" }}>
              <Chip label="React" />
              <Chip label="JavaScript" />
              <Chip label="HTML" />
              <Chip label="CSS" />
              <Chip label="Python" />
            </Box>
          </Grid>

          {/* IMAGEM / BLOCO VISUAL */}
          <Grid item xs={12} md={6}>
            <Box
              sx={{
                width: "100%",
                height: 300,
                backgroundColor: "#1f1f1f",
                borderRadius: 2
              }}
            />
          </Grid>

        </Grid>
      </Container>
    </Box>
  )
}

export default About
