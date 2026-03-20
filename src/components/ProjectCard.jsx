import { Card, CardContent, Typography, Button, Box, Chip } from "@mui/material"

function ProjectCard({ project }) {
  return (
    <Card sx={{ 
        height: "100%",
        transition: "0.3s",
        "&:hover": {
            transform: "translateY(-5px)"
     }
      }}>
      <CardContent>

        <Typography variant="h6" gutterBottom>
          {project.title}
        </Typography>

        <Typography variant="body2" color="text.secondary" sx={{ mb: 2 }}>
          {project.description}
        </Typography>

        {/* TECNOLOGIAS */}
        <Box sx={{ mb: 2, display: "flex", gap: 1, flexWrap: "wrap" }}>
          {project.tech.map((tech, index) => (
            <Chip key={index} label={tech} size="small" />
          ))}
        </Box>

        <Button variant="contained" size="small" href={project.link}>
          Ver mais
        </Button>

      </CardContent>
    </Card>
  )
}

export default ProjectCard
