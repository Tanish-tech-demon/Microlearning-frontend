import React from "react";
import {
  Drawer,
  List,
  ListItemButton,
  ListItemIcon,
  ListItemText,
  Toolbar,
  Typography,
  Box,
  Divider,
  Button,
} from "@mui/material";
import { Link, useLocation } from "react-router-dom";
import DashboardIcon from "@mui/icons-material/Dashboard";
import PersonIcon from "@mui/icons-material/Person";
import AdminPanelSettingsIcon from "@mui/icons-material/AdminPanelSettings";
import PeopleIcon from "@mui/icons-material/People";
import SchoolIcon from "@mui/icons-material/School";

const mainPages = [
  { name: "Dashboard", path: "/dashboard", icon: <DashboardIcon /> },
  { name: "Profile", path: "/profile", icon: <PersonIcon /> },
];

function getRole() {
  const token = localStorage.getItem("authToken");
  if (!token) return null;
  try {
    const base64Url = token.split(".")[1];
    const base64 = base64Url.replace(/-/g, "+").replace(/_/g, "/");
    const payload = JSON.parse(atob(base64));
    return payload.role;
  } catch {
    return null;
  }
}

const microlearningTopics = [
  { name: "React Basics", path: "/microlearning/react", icon: <SchoolIcon /> },
  { name: "JavaScript ES6+", path: "/microlearning/js", icon: <SchoolIcon /> },
  { name: "UI/UX Principles", path: "/microlearning/uiux", icon: <SchoolIcon /> },
  { name: "Performance Optimization", path: "/microlearning/performance", icon: <SchoolIcon /> },
];

export default function Sidebar() {
  const role = getRole();
  const location = useLocation();

  return (
    <Drawer
      variant="permanent"
      anchor="left"
      sx={{
        width: 250,
        flexShrink: 0,
        "& .MuiDrawer-paper": {
          width: 250,
          boxSizing: "border-box",
          backgroundColor: "#f9fafb",
          borderRight: "1px solid #e0e0e0",
        },
      }}
    >
      <Toolbar />
      <Box sx={{ overflow: "auto", display: "flex", flexDirection: "column", height: "100%" }}>
        {/* Title */}
        <Box sx={{ textAlign: "center", py: 2, borderBottom: "1px solid #eee" }}>
          <Typography variant="h6" fontWeight={700} color="primary">
            MicroLearning
          </Typography>
        </Box>

        {/* Main Navigation */}
        <List>
          {mainPages.map((page) => (
            <ListItemButton
              key={page.name}
              component={Link}
              to={page.path}
              selected={location.pathname === page.path}
            >
              <ListItemIcon>{page.icon}</ListItemIcon>
              <ListItemText primary={page.name} />
            </ListItemButton>
          ))}
        </List>

        {/* Admin Section */}
        {role === "admin" && (
          <>
            <Divider sx={{ my: 2 }} />
            <Typography variant="subtitle2" sx={{ px: 2, mb: 1, fontWeight: 600 }}>
              Admin
            </Typography>
            <List>
              <ListItemButton component={Link} to="/admin" selected={location.pathname === "/admin"}>
                <ListItemIcon><AdminPanelSettingsIcon /></ListItemIcon>
                <ListItemText primary="Admin Dashboard" />
              </ListItemButton>
              <ListItemButton component={Link} to="/admin/users" selected={location.pathname === "/admin/users"}>
                <ListItemIcon><PeopleIcon /></ListItemIcon>
                <ListItemText primary="Manage Users" />
              </ListItemButton>
            </List>
          </>
        )}

        <Divider sx={{ my: 2 }} />

        {/* Microlearning */}
        <Typography variant="subtitle2" sx={{ px: 2, mb: 1, fontWeight: 600 }}>
          Microlearning
        </Typography>
        <List>
          {microlearningTopics.map((topic) => (
            <ListItemButton
              key={topic.name}
              component={Link}
              to={topic.path}
              selected={location.pathname === topic.path}
            >
              <ListItemIcon>{topic.icon}</ListItemIcon>
              <ListItemText primary={topic.name} />
            </ListItemButton>
          ))}
        </List>

        <Box sx={{ flexGrow: 1 }} />

        {/* Logout */}
        <Box sx={{ px: 2, pb: 2 }}>
          <Button
            variant="contained"
            color="error"
            fullWidth
            sx={{ fontWeight: 600 }}
            onClick={() => {
              localStorage.removeItem("authToken");
              localStorage.removeItem("userId");
              window.location.href = "/login";
            }}
          >
            Logout
          </Button>
        </Box>
      </Box>
    </Drawer>
  );
}

