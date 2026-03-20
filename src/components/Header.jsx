import { AppBar, Toolbar, Typography, Button, Container, Box } from "@mui/material"

function Header() {
  return (
    <AppBar position="fixed" color="default" elevation={1}>
      <Container>
        <Toolbar sx={{ display: "flex", justifyContent: "space-between" }}>

          {/* LOGO */}
          <Typography variant="h6" >
            Gabriel.Dev
          </Typography>

          {/* MENU */}
           <Box sx={{ display: "flex", gap: 2 }}>
            <Button color="inherit" href="#home">Home</Button>
            <Button color="inherit" href="#about">Sobre</Button>
            <Button color="inherit" href="#projects">Projetos</Button>
            <Button color="inherit" href="#services">Serviços</Button>
            <Button color="inherit" href="#contact">Contato</Button>
          </Box>

        </Toolbar>
      </Container>
    </AppBar>
  )
}

export default Header
