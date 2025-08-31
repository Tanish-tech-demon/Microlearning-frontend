// src/pages/Register.js
import { useState } from 'react';
import {
  Container,
  TextField,
  Button,
  Typography,
  Box,
  Stack,
  Paper,
} from '@mui/material';
import axios from 'axios';
import { useNavigate } from 'react-router-dom';

export default function Register() {
  const [name, setName] = useState('');
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const navigate = useNavigate();

  const handleRegister = async (e) => {
    e.preventDefault();
    try {
  // Use relative path so requests go through the reverse proxy (nginx)
  await axios.post('/api/register', {
        name,
        email,
        password,
      });
  alert('Registration successful');
      navigate('/');
    } catch (error) {
  const msg = error?.response?.data?.message || error?.response?.data || error.message;
  alert('Registration failed: ' + JSON.stringify(msg));
    }
  };

  return (
    <Container maxWidth="sm">
      <Paper elevation={3} sx={{ padding: 4, marginTop: 8 }}>
        <Typography variant="h4" align="center" gutterBottom>
          Register
        </Typography>
        <Box component="form" onSubmit={handleRegister} sx={{ mt: 2 }}>
          <TextField
            label="Name"
            type="text"
            fullWidth
            margin="normal"
            value={name}
            onChange={(e) => setName(e.target.value)}
            required
          />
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
            <Button
              type="submit"
              variant="contained"
              color="primary"
              fullWidth
              sx={{ mt: 2 }}
            >
              Register
            </Button>
            <Button
              variant="outlined"
              fullWidth
              onClick={() => navigate('/login')}
            >
              login
            </Button>
          </Stack>
        </Box>
      </Paper>
    </Container>
  );
}

