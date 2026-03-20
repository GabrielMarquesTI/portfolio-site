import { AppBar, Toolbar, Typography, Button, Container } from "@mui/material"

function Header() {
  return (
    <AppBar position="fixed" color="default" elevation={1}>
      <Container>
        <Toolbar sx={{ display: "flex", justifyContent: "space-between" }}>

          {/* LOGO */}
          <Typography variant="h6">
            Gabriel.Dev
          </Typography>

          {/* MENU */}
          <div>
            <Button href="#home">Home</Button>
            <Button href="#about">Sobre</Button>
            <Button href="#projects">Projetos</Button>
            <Button href="#services">Serviços</Button>
            <Button href="#contact">Contato</Button>
          </div>

        </Toolbar>
      </Container>
    </AppBar>
  )
}

export default Header
