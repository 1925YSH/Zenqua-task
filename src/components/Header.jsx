import React, { useState } from "react";
import {
  AppBar,
  Toolbar,
  Box,
  Typography,
  IconButton,
  Avatar,
  Stack,
  Chip,
  Drawer,
  List,
  ListItem,
  ListItemText,
} from "@mui/material";
import MenuIcon from "@mui/icons-material/Menu";
import ArrowDropDownIcon from "@mui/icons-material/ArrowDropDown";

const NavItem = ({ label, active }) => (
  <Stack
    direction="row"
    alignItems="center"
    spacing={0.5}
    sx={{
      px: 1.75,
      py: 0.75,
      borderRadius: "20px",
      bgcolor: active ? "#eaf1ff" : "transparent",
      color: active ? "#1a5ad7" : "#0e1726",
      fontWeight: active ? 700 : 500,
      cursor: "pointer",
      transition: "all 0.2s ease",
      "&:hover": { bgcolor: "#eff3ff" },
    }}
  >
    <Typography variant="body2">{label}</Typography>
    <ArrowDropDownIcon fontSize="small" />
  </Stack>
);

export default function Header() {
  const [mobileOpen, setMobileOpen] = useState(false);

  const handleDrawerToggle = () => {
    setMobileOpen(!mobileOpen);
  };

  const drawer = (
    <Box sx={{ width: 240, p: 2 }}>
      <Typography
        variant="subtitle2"
        sx={{ letterSpacing: 2, fontWeight: 800, mb: 2 }}
      >
        ROSTER GRID
      </Typography>
      <List>
        {[
          "Dashboard",
          "Roster",
          "Communications",
          "CRM",
          "Contracts",
          "Settings",
          "More",
        ].map((text, index) => (
          <ListItem button key={index}>
            <ListItemText primary={text} />
          </ListItem>
        ))}
      </List>
    </Box>
  );

  return (
    <>
      <AppBar
        position="sticky"
        elevation={0}
        sx={{
          background: "#fff",
          color: "#0e1726",
          borderBottom: "1px solid #eef1f5",
          px: { xs: 1, sm: 2 },
        }}
      >
        <Toolbar
          sx={{
            minHeight: 72,
            justifyContent: "space-between",
            px: { xs: 2, sm: 4 },
            my: 0,
          }}
        >
          {/* Left Section (Logo + Hamburger) */}
          <Stack direction="row" alignItems="center" spacing={1.5}>
  <IconButton
    edge="start"
    sx={{ display: { xs: "block", md: "none" } }}
    onClick={handleDrawerToggle}
  >
    <MenuIcon />
  </IconButton>

  {/* 🔵 Square Logo */}
  <Box
    sx={{
      width: 36,
      height: 36,
      bgcolor: "#1a5ad7",
      borderRadius: "8px",
      display: "flex",
      alignItems: "center",
      justifyContent: "center",
      color: "#fff",
      fontWeight: 800,
      fontSize: 20,
    }}
  >
    #
  </Box>

  {/* ROSTER GRID Text */}
  <Box>
    <Typography
      variant="subtitle2"
      sx={{ letterSpacing: 2, fontWeight: 800 }}
    >
      ROSTER
    </Typography>
    <Typography
      variant="subtitle2"
      sx={{ letterSpacing: 2, fontWeight: 800, mt: "-6px" }}
    >
      GRID
    </Typography>
  </Box>
</Stack>

          {/* Center Nav Items (hidden on mobile) */}
          <Stack
            direction="row"
            alignItems="center"
            spacing={1}
            sx={{
              display: { xs: "none", md: "flex" },
              bgcolor: "#f1f3f6",
              px: 1.5,
              py: 0.5,
              borderRadius: "30px",
            }}
          >
            <NavItem label="Dashboard"  />
            <NavItem label="Roster" />
            <NavItem label="Communications" />
            <Chip
              label="CRM"
              color="primary"
              variant="filled"
              sx={{
                fontWeight: 700,
                borderRadius: "20px",
                px: 1.5,
              }}
            />
            <NavItem label="Contracts" />
            <NavItem label="Settings" />
            <NavItem label="More" />
          </Stack>

          {/* Right Section */}
          <Stack direction="row" spacing={2} alignItems="center">
            <Typography
              variant="body2"
              sx={{ display: { xs: "none", sm: "block" }, fontWeight: 600 }}
            >
              Michael
            </Typography>
            <Avatar sx={{ bgcolor: "#e54b4b", fontWeight: 700 }}>M</Avatar>
          </Stack>
        </Toolbar>
      </AppBar>

      {/* Sidebar Drawer for Mobile */}
      <Drawer
        anchor="left"
        open={mobileOpen}
        onClose={handleDrawerToggle}
        ModalProps={{ keepMounted: true }}
      >
        {drawer}
      </Drawer>
    </>
  );
}
