import React from "react";
import {
  Box,
  Button,
  Typography,
  Container,
  Stack,
  Paper,
} from "@mui/material";
import { Link } from "react-router-dom";

export default function Home() {
  return (
    <Box
      sx={{
        minHeight: "100vh",
        background: "linear-gradient(120deg, #000000 0%, #434343 100%)",
        display: "flex",
        alignItems: "center",
        justifyContent: "center",
        color: "white",
      }}
    >
      <Container>
        <Paper
          elevation={10}
          sx={{
            p: 6,
            textAlign: "center",
            borderRadius: "30px",
            background:
              "linear-gradient(145deg, rgba(255,255,255,0.08), rgba(255,255,255,0.02))",
            backdropFilter: "blur(15px)",
            border: "1px solid rgba(255,255,255,0.2)",
            color: "white",
            boxShadow:
              "0 8px 32px 0 rgba(0, 0, 0, 0.6), inset 0 0 20px rgba(255, 255, 255, 0.05)",
            transition: "transform 0.3s ease",
            "&:hover": {
              transform: "scale(1.02)",
            },
          }}
        >
          <Typography
            variant="h2"
            gutterBottom
            sx={{
              fontWeight: "bold",
              background: "linear-gradient(90deg, #FFD700, #FFA500)",
              WebkitBackgroundClip: "text",
              WebkitTextFillColor: "transparent",
            }}
          >
            🏍 Bike Info Portal
          </Typography>

          <Typography
            variant="h6"
            sx={{
              mb: 5,
              color: "rgba(255,255,255,0.8)",
              fontStyle: "italic",
            }}
          >
            Explore, Compare, and Discover Premium Bikes with Style
          </Typography>

          <Stack direction="row" spacing={3} justifyContent="center">
            <Button
              component={Link}
              to="/login"
              variant="contained"
              sx={{
                background:
                  "linear-gradient(90deg, #ff8c00, #ff6a00)",
                fontWeight: "bold",
                px: 4,
                py: 1.5,
                borderRadius: "50px",
                fontSize: "1rem",
                textTransform: "none",
                "&:hover": { background: "linear-gradient(90deg, #ff6a00, #ff8c00)" },
              }}
            >
              🔑 Login
            </Button>

            <Button
              component={Link}
              to="/register"
              variant="contained"
              sx={{
                background:
                  "linear-gradient(90deg, #4caf50, #2e7d32)",
                fontWeight: "bold",
                px: 4,
                py: 1.5,
                borderRadius: "50px",
                fontSize: "1rem",
                textTransform: "none",
                "&:hover": { background: "linear-gradient(90deg, #2e7d32, #4caf50)" },
              }}
            >
              📝 Register
            </Button>
          </Stack>
        </Paper>
      </Container>
    </Box>
  );
}
