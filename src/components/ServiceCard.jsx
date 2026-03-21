import { Card, CardContent, Typography, Box } from "@mui/material"

function ServiceCard({ service }) {
  return (
    <Card
      sx={{
        height: "100%",
        // Um fundo levemente mais claro que o da seção para dar contraste
        backgroundColor: "rgba(255, 255, 255, 0.03)", 
        backdropFilter: "blur(10px)", // Efeito de vidro
        borderRadius: 4,
        transition: "all 0.4s ease",
        border: "1px solid rgba(255, 255, 255, 0.1)", // Borda sutil
        
        "&:hover": {
          transform: "translateY(-10px)",
          backgroundColor: "rgba(255, 255, 255, 0.06)",
          borderColor: "primary.main", // Brilha na sua cor principal (Teal)
          boxShadow: (theme) => `0 20px 40px -10px ${theme.palette.primary.main}33`, // Sombra suave colorida
        }
      }}
    >
      <CardContent sx={{ p: 4 }}>
        {/* Ícone ou Detalhe Colorido */}
        <Box 
          sx={{ 
            width: 40, 
            height: 4, 
            backgroundColor: "primary.main", 
            mb: 2, 
            borderRadius: 2 
          }} 
        />
        
        <Typography 
          variant="h6" 
          fontWeight="700" 
          gutterBottom
          sx={{ color: "#fff" }}
        >
          {service.title}
        </Typography>

        <Typography 
          variant="body2" 
          sx={{ 
            color: "text.secondary",
            lineHeight: 1.7,
            fontSize: "0.95rem"
          }}
        >
          {service.description}
        </Typography>
      </CardContent>
    </Card>
  )
}

export default ServiceCard