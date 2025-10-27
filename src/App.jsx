import React from "react";
import Calculator from "./Calculator";
import { Container, Box, Typography } from "@mui/material";

function App() {
  return (
    <Box
      sx={{
        minHeight: "100vh",
        display: "flex",
        alignItems: "center",
        justifyContent: "center",
        backgroundImage: `url('https://quickbooks.intuit.com/oidam/intuit/sbseg/en_us/Blog/Graphic/1099-vs-w2-header-image-us-en.png')`,
        backgroundSize: "cover",
        backgroundPosition: "center",
        backgroundRepeat: "no-repeat",
      }}
    >
      <Container maxWidth="xs">
        <Box
          sx={{
            p: 4,
            bgcolor: "rgba(255, 255, 255, 0.9)", // transparent white overlay
            borderRadius: 3,
            boxShadow: 5,
            textAlign: "center", // centers all text
          }}
        >
          <Typography
            variant="h4"
            gutterBottom
            sx={{ fontWeight: "bold", color: "#1565c0" }}
          >
            💰 Discount Calculator
          </Typography>

          <Calculator />
        </Box>
      </Container>
    </Box>
  );
}

export default App;
