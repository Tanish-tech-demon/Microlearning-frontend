import React from "react";
import { Typography, Card, CardContent, Grid, Button } from "@mui/material";
import { Link } from "react-router-dom";
import PeopleIcon from "@mui/icons-material/People";
import AdminPanelSettingsIcon from "@mui/icons-material/AdminPanelSettings";
import { Box } from "@mui/material";


export default function AdminDashboard() {
  return (
    <Box sx={{ p: 2 }}>
      <Typography variant="h4" sx={{ mb: 3, fontWeight: 700 }}>
        Admin Dashboard
      </Typography>

      <Grid container spacing={3}>
        <Grid item xs={12} md={4}>
          <Card sx={{ borderRadius: 3, boxShadow: 3 }}>
            <CardContent>
              <PeopleIcon color="primary" sx={{ fontSize: 40 }} />
              <Typography variant="h6" sx={{ mt: 1 }}>Users</Typography>
              <Typography variant="body2" color="text.secondary">
                Create, update roles, and remove users.
              </Typography>
              <Button
                variant="contained"
                component={Link}
                to="/admin/users"
                sx={{ mt: 2 }}
              >
                Manage Users
              </Button>
            </CardContent>
          </Card>
        </Grid>

        <Grid item xs={12} md={4}>
          <Card sx={{ borderRadius: 3, boxShadow: 3 }}>
            <CardContent>
              <AdminPanelSettingsIcon color="secondary" sx={{ fontSize: 40 }} />
              <Typography variant="h6" sx={{ mt: 1 }}>Roles & Permissions</Typography>
              <Typography variant="body2" color="text.secondary">
                Manage admin and user roles.
              </Typography>
              <Button variant="outlined" sx={{ mt: 2 }}>View Details</Button>
            </CardContent>
          </Card>
        </Grid>
      </Grid>
    </Box>
  );
}

