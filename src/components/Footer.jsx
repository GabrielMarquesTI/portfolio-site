import { Box, Container, Typography, Link, Stack } from "@mui/material";
import GitHubIcon from "@mui/icons-material/GitHub";
import LinkedInIcon from "@mui/icons-material/LinkedIn";

function Footer() {
  const currentYear = new Date().getFullYear();

  return (
    <Box 
      component="footer" 
      sx={{ 
        py: 5, 
        borderTop: '1px solid', 
        borderColor: 'divider',
        backgroundColor: 'background.paper',
      }}
    >
      <Container>
        <Stack 
          direction={{ xs: 'column', md: 'row' }} 
          justifyContent="space-between" 
          alignItems="center" 
          spacing={2}
        >
          {/* COPYRIGHT */}
          <Typography variant="body2" color="text.secondary">
            © {currentYear} Gabriel.Dev — Soluções em Automação e Web
          </Typography>

          {/* REDES SOCIAIS COM ÍCONES */}
          <Stack direction="row" spacing={3}>
            <Link 
              href="https://github.com/GabrielMarquesTI" 
              target="_blank" 
              color="inherit" 
              sx={{ display: 'flex', alignItems: 'center', gap: 1, textDecoration: 'none', '&:hover': { color: 'primary.main' } }}
            >
              <GitHubIcon fontSize="small" />
              <Typography variant="body2">GitHub</Typography>
            </Link>

            <Link 
              href="https://linkedin.com/in/gabrielmarquesti" 
              target="_blank" 
              color="inherit" 
              sx={{ display: 'flex', alignItems: 'center', gap: 1, textDecoration: 'none', '&:hover': { color: 'primary.main' } }}
            >
              <LinkedInIcon fontSize="small" />
              <Typography variant="body2">LinkedIn</Typography>
            </Link>
          </Stack>
        </Stack>
      </Container>
    </Box>
  );
}

export default Footer;