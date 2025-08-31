// frontend/src/pages/Login.js
import React, { useState } from 'react';
import {
  Container, TextField, Button, Typography, Box, Paper, Stack,
} from '@mui/material';
import axios from 'axios';
import { useNavigate } from 'react-router-dom';

export default function Login() {
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const navigate = useNavigate();

  async function handleLogin(e) {
    e.preventDefault();
    try {
      const res = await axios.post('/api/login', { email, password }, { withCredentials: true });
      // Expect backend to return token and user id:
      // { token: '...', userId: '...', user: {...} }
      if (res.data?.token) {
        localStorage.setItem('authToken', res.data.token);
      }
      if (res.data?.userId) {
        localStorage.setItem('userId', res.data.userId);
      } else if (res.data?.user && res.data.user._id) {
        localStorage.setItem('userId', res.data.user._id);
      }
      navigate('/dashboard');
    } catch (err) {
      console.error('Login error', err?.response?.data || err);
      alert(err?.response?.data?.message || 'Login failed');
    }
  }

  return (
    <Container maxWidth="sm">
      <Paper elevation={3} sx={{ padding: 4, marginTop: 8 }}>
        <Typography variant="h4" align="center" gutterBottom>
          Login
        </Typography>

        <Box component="form" onSubmit={handleLogin} sx={{ mt: 2 }}>
          <TextField
            label="Email"
            type="email"
            fullWidth
            margin="normal"
            value={email}
            onChange={(e) => setEmail(e.target.value)}
            required
          />
          <TextField
            label="Password"
            type="password"
            fullWidth
            margin="normal"
            value={password}
            onChange={(e) => setPassword(e.target.value)}
            required
          />

          <Stack direction="column" spacing={2} sx={{ mt: 3 }}>
            <Button type="submit" variant="contained" fullWidth>
              Login
            </Button>

            <Button
              variant="outlined"
              fullWidth
              onClick={() => navigate('/register')}
            >
              Register
            </Button>
          </Stack>
        </Box>
      </Paper>
    </Container>
  );
}

