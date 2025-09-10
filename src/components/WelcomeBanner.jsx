import React from "react";
import { Box, Button, Stack, Typography } from "@mui/material";
import clientImage from "../assets/client-cover.png";

export default function WelcomeBanner() {
  return (
    <Box className="app-gradient" sx={{ px: { xs: 2, md: 4 }, py: { xs: 4, md: 6 } }}>
      <Stack className="welcome-stack" direction="row" alignItems="center" justifyContent="space-between" sx={{ gap: 6 }}>
        {/* Left text */}
        <Box sx={{ flex: 1 }}>
          <Typography variant="body2" sx={{ color: "#97a1b2", mb: 1 }}>Welcome!</Typography>
          <Typography variant="h3" sx={{ fontWeight: 800, lineHeight: 1.15, mb: 2 }}>
            Manage your <Box component="span" sx={{ color: "#2f6fe4" }}>Deals</Box>
          </Typography>
          <Button variant="contained" size="small" sx={{ borderRadius: 2, textTransform: "none", fontWeight: 700 }}>
            Get Started
          </Button>
        </Box>

        {/* Right illustration */}
        <Box sx={{
          flex: 1, maxWidth: 560, alignSelf: "stretch",
          background: "#eef4ff", borderRadius: "32px",
          p: 1.5, display: { xs: "none", md: "block" }
        }}>
          <Box sx={{
            backgroundImage: `url(${clientImage})`,
            backgroundRepeat: "no-repeat",
            backgroundSize: "cover",
            backgroundPosition: "center",
            height: 320, borderRadius: "24px"
          }} />
        </Box>
      </Stack>
    </Box>
  );
}
