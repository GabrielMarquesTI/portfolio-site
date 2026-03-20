import { Card, CardContent, Typography } from "@mui/material"

function ServiceCard({ service }) {
  return (
    <Card
      sx={{
        height: "100%",
        transition: "0.3s",
        "&:hover": {
          transform: "translateY(-5px)"
        }
      }}
    >
      <CardContent>
        <Typography variant="h6" gutterBottom>
          {service.title}
        </Typography>

        <Typography variant="body2" color="text.secondary">
          {service.description}
        </Typography>
      </CardContent>
    </Card>
  )
}

export default ServiceCard
