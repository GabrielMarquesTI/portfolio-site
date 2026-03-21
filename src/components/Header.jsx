import { useState } from "react";
import { 
  AppBar, Toolbar, Typography, Button, Container, Box, 
  IconButton, Drawer, List, ListItem, ListItemButton, ListItemText, styled 
} from "@mui/material";
import MenuIcon from "@mui/icons-material/Menu";
import useMediaQuery from "@mui/material/useMediaQuery";
import { useTheme } from "@mui/material/styles";

// Componente para evitar que o Header fixo sobreponha o conteúdo 
const Offset = styled('div')(({ theme }) => theme.mixins.toolbar);

function Header() {
  const [mobileOpen, setMobileOpen] = useState(false);
  const theme = useTheme();
  const isMobile = useMediaQuery(theme.breakpoints.down("md")); // Define o ponto de quebra 

  const handleDrawerToggle = () => {
    setMobileOpen(!mobileOpen);
  };

  const menuItems = [
    { text: "Home", href: "#home" },
    { text: "Sobre", href: "#about" },
    { text: "Projetos", href: "#projects" },
    { text: "Serviços", href: "#services" },
    { text: "Contato", href: "#contact" },
  ];

  // Conteúdo do Menu Lateral (Mobile) 
  const drawer = (
    <Box onClick={handleDrawerToggle} sx={{ textAlign: "center", width: 250 }}>
      <Typography variant="h6" sx={{ my: 2 }}>
        Dev.Marques
      </Typography>
      <List>
        {menuItems.map((item) => (
          <ListItem key={item.text} disablePadding>
            <ListItemButton component="a" href={item.href} sx={{ textAlign: "center" }}>
              <ListItemText primary={item.text} />
            </ListItemButton>
          </ListItem>
        ))}
      </List>
    </Box>
  );

  return (
    <>
      <AppBar position="fixed" color="default" elevation={1} sx={{ backgroundColor: "background.paper" }}>
        <Container>
          <Toolbar sx={{ display: "flex", justifyContent: "space-between" }}>
            
            {/* LOGO */}
            <Typography variant="h6" sx={{ fontWeight: 'bold' }}>
              Dev.Marques
            </Typography>

            {/* MENU DESKTOP [cite: 51] */}
            {!isMobile ? (
              <Box sx={{ display: "flex", gap: 2 }}>
                {menuItems.map((item) => (
                  <Button key={item.text} color="inherit" href={item.href}>
                    {item.text}
                  </Button>
                ))}
              </Box>
            ) : (
              /* BOTÃO HAMBURGER (Aparece apenas no Mobile)  */
              <IconButton color="inherit" edge="start" onClick={handleDrawerToggle}>
                <MenuIcon />
              </IconButton>
            )}

          </Toolbar>
        </Container>
      </AppBar>

      {/* DRAWER (Menu Lateral) [cite: 38, 76] */}
      <Drawer
        anchor="right"
        open={mobileOpen}
        onClose={handleDrawerToggle}
        ModalProps={{ keepMounted: true }} // Melhora o desempenho no mobile
      >
        {drawer}
      </Drawer>

      {/* COMPENSAÇÃO DE ALTURA  */}
      <Offset />
    </>
  );
}

export default Header;