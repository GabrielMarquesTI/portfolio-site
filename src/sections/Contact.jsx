import { Container, Typography, Grid, TextField, Button, Box } from "@mui/material"

function Contact() {

  const handleSubmit = (e) => {
    e.preventDefault()
    alert("Mensagem enviada! (simulação)")
  }

  return (
    <Box id="contact" sx={{ py: 10 }}>
      <Container>

        <Typography variant="h4" fontWeight="bold" gutterBottom>
          Contato
        </Typography>

        <Typography variant="body1" color="text.secondary" sx={{ mb: 4 }}>
          Vamos conversar sobre seu projeto? Me chame pelo WhatsApp ou envie uma mensagem.
        </Typography>

        <Grid container spacing={4}>

          {/* FORMULÁRIO */}
          <Grid item xs={12} md={6}>
            <Box component="form" onSubmit={handleSubmit}>

              <TextField
                fullWidth
                label="Nome"
                margin="normal"
                required
              />

              <TextField
                fullWidth
                label="Email"
                type="email"
                margin="normal"
                required
              />

              <TextField
                fullWidth
                label="Mensagem"
                multiline
                rows={4}
                margin="normal"
                required
              />

              <Button
                type="submit"
                variant="contained"
                fullWidth
                sx={{ mt: 2 }}
              >
                Enviar mensagem
              </Button>

            </Box>
          </Grid>

          {/* WHATSAPP */}
          <Grid item xs={12} md={6}>
            <Box
              sx={{
                height: "100%",
                display: "flex",
                flexDirection: "column",
                justifyContent: "center",
                gap: 2
              }}
            >

              <Typography variant="h6">
                Fale comigo direto no WhatsApp
              </Typography>

              <Typography variant="body2" color="text.secondary">
                Respondo mais rápido por lá 🚀
              </Typography>

              <Button
                variant="contained"
                color="success"
                href="https://wa.me/5511999999999"
                target="_blank"
              >
                Chamar no WhatsApp
              </Button>

            </Box>
          </Grid>

        </Grid>

      </Container>
    </Box>
  )
}

export default Contact
