import { Container, Typography, Box, Grid } from "@mui/material";
import { services } from "../data/services";
import ServiceCard from "../components/ServiceCard";

function Services() {
  return (
    <Box 
      id="services" 
      sx={{ 
        // Padronização do espaçamento
        py: { xs: 8, md: 15 }, 
        // Cor de fundo escura (Zebra com o About)
        backgroundColor: "background.paper" 
      }}
    >
      <Container>

        <Typography variant="h4" fontWeight="bold" gutterBottom>
          Serviços
        </Typography>

        <Typography variant="body1" color="text.secondary" sx={{ mb: 6 }}>
          Soluções que ofereço para ajudar seu negócio a crescer no digital.
        </Typography>

        <Grid container spacing={4}>
          {services.map((service) => (
            <Grid item xs={12} sm={6} md={4} key={service.id}>
              <ServiceCard service={service} />
            </Grid>
          ))}
        </Grid>

      </Container>
    </Box>
  );
}

export default Services;