import { Container, Grid, Typography, Box, Chip, Paper } from "@mui/material";
// Importamos o Grid normal, mas vamos usar a sintaxe que o v6 exige
import minhaFoto from "../styles/imagens/perfil.jpg";

function About() {
  return (
    <Box 
      id="about" 
      sx={{ 
        py: { xs: 8, md: 15 }, 
        backgroundColor: "background.paper" 
      }}
    >
      <Container>
        {/* O segredo para ficar lado a lado é o container ocupar 100% */}
        <Grid container spacing={6} alignItems="center">

          {/* FOTO: md={5} faz ela ocupar quase metade da linha no desk */}
          <Grid size={{ xs: 12, md: 5 }}>
            <Paper
              elevation={6}
              sx={{
                width: "100%",
                aspectRatio: { xs: "1/1", md: "3/4" }, 
                borderRadius: 4,
                overflow: "hidden",
                backgroundColor: "background.default",
                // Aqui você diminui a foto se achar grande:
                maxWidth: { md: 380 }, 
                margin: "0 auto"
              }}
            >
              <Box
                component="img"
                src={minhaFoto}
                alt="Gabriel - Desenvolvedor Web"
                sx={{ 
                  width: "100%", 
                  height: "100%", 
                  objectFit: "cover",
                  display: "block"
                }}
              />
            </Paper>
          </Grid>

          {/* TEXTO: md={7} faz ele ocupar o restante da linha */}
          <Grid size={{ xs: 12, md: 7 }}>
            <Typography variant="h4" fontWeight="bold" gutterBottom>
              Sobre mim
            </Typography>

            <Typography variant="body1" color="text.secondary" sx={{ mb: 2 }}>
              Sou desenvolvedor web com foco na criação de sites modernos,
              responsivos e voltados para resultados. Tenho experiência em
              suporte técnico, o que me permite entender melhor as dores dos
              usuários e entregar soluções mais eficientes.
            </Typography>

            <Typography variant="body1" color="text.secondary" sx={{ mb: 3 }}>
              Meu objetivo é ajudar empresas e profissionais a terem presença
              digital de qualidade, com sites rápidos, bem estruturados e
              visualmente profissionais.
            </Typography>

            <Box sx={{ display: "flex", gap: 1, flexWrap: "wrap" }}>
              {["Python", "Django", "React", "JavaScript", "HTML", "CSS", ].map((tech) => (
                <Chip 
                  key={tech} 
                  label={tech} 
                  variant="outlined" 
                  color="primary" 
                  sx={{ fontWeight: "800"}} 
                />
              ))}
            </Box>
          </Grid>

        </Grid>
      </Container>
    </Box>
  );
}

export default About;