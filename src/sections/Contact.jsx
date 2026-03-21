import { Container, Typography, TextField, Button, Box } from "@mui/material"
import WhatsAppIcon from '@mui/icons-material/WhatsApp';

function Contact() {

  const handleSubmit = (e) => {
    e.preventDefault()
    alert("Mensagem enviada! (simulação)")
  }

  return (
    <Box 
      id="contact" 
      sx={{ 
        py: { xs: 8, md: 15 }, 
        backgroundColor: "background.default" 
      }}
    >
      <Container>

        <Typography variant="h4" fontWeight="bold" gutterBottom sx={{ mb: 1 }}>
          Contato
        </Typography>

        <Typography variant="body1" color="text.secondary" sx={{ mb: 6 }}>
          Vamos conversar sobre seu projeto? Me chame pelo WhatsApp ou envie uma mensagem.
        </Typography>

        {/* --- ESSA É A PARTE QUE SUBSTITUI O GRID E NÃO DÁ ERRO --- */}
        <Box 
          sx={{ 
            display: "flex", 
            flexDirection: { xs: "column", md: "row" }, // Mobile: Coluna | Desk: Linha
            gap: 6, 
            alignItems: "stretch" 
          }}
        >

          {/* LADO ESQUERDO: FORMULÁRIO */}
          <Box sx={{ flex: { xs: 1, md: 1.5 } }}>
            <Box component="form" onSubmit={handleSubmit}>
              <TextField fullWidth label="Nome" margin="normal" required />
              <TextField fullWidth label="Email" type="email" margin="normal" required />
              <TextField fullWidth label="Mensagem" multiline rows={4} margin="normal" required />
              
              <Button
                type="submit"
                variant="contained"
                size="large"
                fullWidth
                sx={{ mt: 3, py: 1.5 }}
              >
                Enviar mensagem
              </Button>
            </Box>
          </Box>

          {/* LADO DIREITO: WHATSAPP */}
          <Box sx={{ flex: { xs: 1, md: 1 } }}>
  <Box
    sx={{
      height: "100%",
      p: 4, // Você pode diminuir para 3 se quiser o card ainda mais "justo"
      borderRadius: 4,
      backgroundColor: "background.paper",
      border: "1px solid",
      borderColor: "divider",
      display: "flex",
      flexDirection: "column",
      justifyContent: "center",
      textAlign: { xs: 'center', md: 'left' }
    }}
  >
              <Typography variant="h5" fontWeight="bold" gutterBottom>
                Fale comigo direto no WhatsApp
              </Typography>

              <Typography variant="body1" color="text.secondary" sx={{ mb: 4 }}>
                Respondo mais rápido por lá 🚀.
              </Typography>

              <Button
                variant="contained"
                size="large"
                href="https://wa.me/5511968671332"
                target="_blank"
                startIcon={<WhatsAppIcon />}
                sx={{ 
                  py: 1.5,
                  backgroundColor: "#25D366",
                  "&:hover": { backgroundColor: "#128C7E" }
                }}
              >
                Chamar no WhatsApp
              </Button>
            </Box>
          </Box>

        </Box>
      </Container>
    </Box>
  )
}

export default Contact