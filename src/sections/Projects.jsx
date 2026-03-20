import { Container, Typography, Grid, Box } from "@mui/material"
import ProjectCard from "../components/ProjectCard"
import { projects } from "../data/projects"

function Projects() {
  return (
    <Box id="projects" sx={{ py: 10 }}>
      <Container>

        <Typography variant="h4" fontWeight="bold" gutterBottom>
          Projetos
        </Typography>

        <Typography variant="body1" color="text.secondary" sx={{ mb: 4 }}>
          Alguns dos projetos que desenvolvi focados em performance, design e usabilidade.
        </Typography>

        <Grid container spacing={3}>
          {projects.map((project) => (
            <Grid item xs={12} md={6} key={project.id}>
              <ProjectCard project={project} />
            </Grid>
          ))}
        </Grid>

      </Container>
    </Box>
  )
}

export default Projects
