// frontend/src/pages/Profile.js
import React, { useEffect, useState } from 'react';
import {
  Container, Typography, Paper, CircularProgress, Box, Divider,
} from '@mui/material';
import axios from 'axios';

export default function Profile() {
  const [userData, setUserData] = useState(null);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    async function fetchProfile() {
      try {
        const userId = localStorage.getItem('userId');
        if (!userId) {
          throw new Error('User ID not found. Please login again.');
        }
        const token = localStorage.getItem('authToken');
        const headers = token ? { Authorization: `Bearer ${token}` } : {};
        const res = await axios.post('/api/getUserDetails', { userId }, { headers, withCredentials: true });
        if (res.data && (res.data.data || res.data.user)) {
          const u = res.data.data || res.data.user;
          setUserData(u);
        } else {
          throw new Error(res.data?.message || 'Invalid response from server');
        }
      } catch (err) {
        console.error('Error loading profile', err?.response?.data || err.message || err);
        alert('Failed to load profile: ' + (err?.response?.data?.message || err.message || 'Unknown'));
      } finally {
        setLoading(false);
      }
    }
    fetchProfile();
  }, []);


    if (loading) {
        return (
            <Container sx={{ textAlign: 'center', mt: 8 }}>
                <CircularProgress />
            </Container>
        );
    }

    if (!userData) {
        return (
            <Container sx={{ textAlign: 'center', mt: 8 }}>
                <Typography variant="h6" color="error">
                    Failed to load profile.
                </Typography>
            </Container>
        );
    }

    return (
        <Container maxWidth="sm" sx={{ mt: 6 }}>
            <Paper elevation={3} sx={{ p: 4 }}>
                <Typography variant="h4" gutterBottom>
                    👤 Profile
                </Typography>

                <Divider sx={{ my: 2 }} />

                <Box sx={{ mb: 2 }}>
                    <Typography variant="subtitle2" color="text.secondary">
                        Name
                    </Typography>
                    <Typography variant="body1">{userData.name}</Typography>
                </Box>

                <Box sx={{ mb: 2 }}>
                    <Typography variant="subtitle2" color="text.secondary">
                        Email
                    </Typography>
                    <Typography variant="body1">{userData.email}</Typography>
                </Box>

                <Box sx={{ mb: 2 }}>
                    <Typography variant="subtitle2" color="text.secondary">
                        Role
                    </Typography>
                    <Typography variant="body1">{userData.role}</Typography>
                </Box>

                <Box sx={{ mb: 2 }}>
                    <Typography variant="subtitle2" color="text.secondary">
                        Joined At
                    </Typography>
                    <Typography variant="body1">
                        {new Date(userData.createdAt).toLocaleString()}
                    </Typography>
                </Box>
            </Paper>
        </Container>
    );
}

