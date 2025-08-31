// src/pages/Dashboard.js
import React from 'react';
import { Box, Container, Typography, Divider, Paper } from '@mui/material';

export default function Dashboard() {
  return (
    <Box sx={{  minHeight: '100vh', py: { xs: 4, sm: 6 } }}>
      <Container maxWidth="md">
        {/* Dashboard Title Bar */}
        <Box
          sx={{
            mb: 4,
            px: 3,
            py: 2,
            backgroundColor: '#fff',
            borderRadius: 2,
            boxShadow: '1px 5px 19px 7px rgba(0,0,0,0.05)',
            textAlign: 'center',
          }}
        >
          <Typography variant="h4" fontWeight={700} color="text.primary">
            🎯 Microlearning Dashboard
          </Typography>
          <Typography variant="subtitle1" color="text.secondary">
            Learn efficiently. Retain more. Grow faster.
          </Typography>
        </Box>

        {/* Main Content Area */}
        <Paper elevation={3} sx={{ px: { xs: 3, sm: 5 }, py: 4, borderRadius: 3 }}>
          <Typography variant="h3" gutterBottom fontWeight={600}>
            📚 Understanding Microlearning
          </Typography>

          <Typography variant="body1" paragraph>
            Microlearning is an educational strategy that delivers content in small, focused segments
            designed to meet a specific learning outcome. It’s perfect for busy professionals or modern learners
            who prefer quick and digestible content over long-form lessons.
          </Typography>

          <Divider sx={{ my: 4 }} />

          <Typography variant="h5" gutterBottom fontWeight={500}>
            🔍 Key Characteristics
          </Typography>
          <ul style={{ paddingLeft: '1.5rem', lineHeight: 1.8 }}>
            <li>
              <Typography variant="body1">Short and focused—usually under 10 minutes.</Typography>
            </li>
            <li>
              <Typography variant="body1">Accessible anytime, anywhere on mobile or web.</Typography>
            </li>
            <li>
              <Typography variant="body1">Designed for just-in-time learning needs.</Typography>
            </li>
            <li>
              <Typography variant="body1">Often includes videos, quizzes, or interactive modules.</Typography>
            </li>
          </ul>

          <Divider sx={{ my: 4 }} />

          <Typography variant="h5" gutterBottom fontWeight={500}>
            💡 Benefits of Microlearning
          </Typography>
          <Typography variant="body1" paragraph>
            Microlearning improves retention, keeps learners engaged, and supports self-paced education.
            It’s ideal for skills training, onboarding, and keeping knowledge fresh in a fast-paced environment.
          </Typography>

          <ul style={{ paddingLeft: '1.5rem', lineHeight: 1.8 }}>
            <li>
              <Typography variant="body1">Boosts engagement and completion rates.</Typography>
            </li>
            <li>
              <Typography variant="body1">Reduces cognitive overload.</Typography>
            </li>
            <li>
              <Typography variant="body1">Cost-effective and easier to produce than full courses.</Typography>
            </li>
            <li>
              <Typography variant="body1">Adaptable to different learning styles.</Typography>
            </li>
          </ul>

          <Divider sx={{ my: 4 }} />

          <Typography variant="h5" gutterBottom fontWeight={500}>
            📦 Real-World Use Cases
          </Typography>
          <Typography variant="body1" paragraph>
            Microlearning is widely adopted across industries like:
          </Typography>
          <ul style={{ paddingLeft: '1.5rem', lineHeight: 1.8 }}>
            <li>
              <Typography variant="body1">Corporate training for compliance or soft skills.</Typography>
            </li>
            <li>
              <Typography variant="body1">Healthcare continuing education modules.</Typography>
            </li>
            <li>
              <Typography variant="body1">Tech companies teaching new tools or APIs.</Typography>
            </li>
            <li>
              <Typography variant="body1">Schools supplementing traditional coursework.</Typography>
            </li>
          </ul>

          <Divider sx={{ my: 4 }} />

          <Typography variant="body2" color="text.secondary" textAlign="center">
            Last updated: August 4, 2025 · Microlearning Team
          </Typography>
        </Paper>
      </Container>
    </Box>
  );
}
