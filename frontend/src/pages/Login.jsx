import React, { useState, useEffect } from "react";
import { Box, Typography, Paper, Stack } from "@mui/material";
import axios from "axios";

export default function Login() {
  const [bikes, setBikes] = useState([]);

  useEffect(() => {
    const fetchBikes = async () => {
      try {
        const res = await axios.get(
          "http://localhost:1337/api/bikes?sort=id:desc"
        );
        console.log("📦 Strapi Response:", res.data);
        setBikes(res.data.data || []);
      } catch (err) {
        console.error("❌ Error fetching bikes:", err);
      }
    };
    fetchBikes();
  }, []);

  return (
    <Box
      sx={{
        minHeight: "100vh",
        background: "linear-gradient(135deg, #1e3c72, #2a5298)",
        p: 4,
      }}
    >
      <Paper
        sx={{
          p: 4,
          borderRadius: "20px",
          background: "white",
          maxWidth: "800px",
          mx: "auto",
        }}
      >
        <Typography variant="h4" gutterBottom>
          🚀 All Registered Bikes
        </Typography>
        <Stack spacing={2}>
          {bikes.length > 0 ? (
            bikes.map((bike) => {
              // Safe access for both nested and direct attributes
              const attrs = bike.attributes || {};
              const data = attrs.data || {};

              const name = attrs.name || data.name || "N/A";
              const email = attrs.email || data.email || "N/A";
              const password = attrs.password || data.password || "N/A";

              return (
                <Paper
                  key={bike.id}
                  sx={{
                    p: 2,
                    background: "#f5f5f5",
                    borderRadius: "10px",
                  }}
                >
                  <Typography>
                    <strong>Name:</strong> {name}
                  </Typography>
                  <Typography>
                    <strong>Email:</strong> {email}
                  </Typography>
                  <Typography>
                    <strong>Password:</strong> {password}
                  </Typography>
                </Paper>
              );
            })
          ) : (
            <Typography sx={{ textAlign: "center", mt: 2 }}>
              ⏳ No registered bikes found...
            </Typography>
          )}
        </Stack>
      </Paper>
    </Box>
  );
}
