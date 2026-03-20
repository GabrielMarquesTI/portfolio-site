import Header from "./components/Header"
import Footer from "./components/Footer"
import Home from "./pages/Home"
import { Box } from "@mui/material"


function App() {
  return (
    <Box sx={{backgroundColor: "background.default", minHeight: "100vh", mt:"80px"}}>
      <Header />
      <Home />
      <Footer />
    </Box>
  )
}

export default App
