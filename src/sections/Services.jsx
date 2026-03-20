import { Container, Typography, Grid, Box } from "@mui/material"
import { services } from "../data/services"
import ServiceCard from "../components/ServiceCard"

function Services() {
  return (
    <Box id="services" sx={{ py: 10 }}>
      <Container>

        <Typography variant="h4" fontWeight="bold" gutterBottom>
          Serviços
        </Typography>

        <Typography variant="body1" color="text.secondary" sx={{ mb: 4 }}>
          Soluções que ofereço para ajudar seu negócio a crescer no digital.
        </Typography>

        <Grid container spacing={3}>
          {services.map((service) => (
            <Grid item xs={12} md={4} key={service.id}>
              <ServiceCard service={service} />
            </Grid>
          ))}
        </Grid>

      </Container>
    </Box>
  )
}

export default Services
