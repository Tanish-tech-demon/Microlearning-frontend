// src/pages/Microlearning/UIUXPrinciples.js
import React from 'react';
import { Box, Container, Typography } from '@mui/material';

export default function UIUXPrinciples() {
  return (
    <Box sx={{ py: 5, backgroundColor: '#f9fafb', minHeight: '100vh' }}>
      <Container maxWidth="md">
        <Typography variant="h4" fontWeight={600} gutterBottom>
          🎨 UI/UX Principles
        </Typography>

        <Typography variant="body1" paragraph>
          UI/UX design is at the heart of every successful digital product. UI (User Interface) focuses on the look and feel of a product, while UX (User Experience) ensures it’s usable, efficient, and delightful.
        </Typography>

        <Typography variant="h6" fontWeight={500} gutterBottom>
          🌐 Key Principles of UI Design
        </Typography>

        <ul>
          <li>
            <Typography variant="body1">
              <strong>Consistency:</strong> Use consistent colors, typography, and layout across all screens to make the experience predictable.
            </Typography>
          </li>
          <li>
            <Typography variant="body1">
              <strong>Visual Hierarchy:</strong> Use size, color, and placement to indicate importance and guide user focus.
            </Typography>
          </li>
          <li>
            <Typography variant="body1">
              <strong>Spacing and Alignment:</strong> Proper use of white space improves readability and aesthetic balance.
            </Typography>
          </li>
          <li>
            <Typography variant="body1">
              <strong>Color and Contrast:</strong> Choose color palettes carefully to improve accessibility and convey emotion.
            </Typography>
          </li>
        </ul>

        <Typography variant="h6" fontWeight={500} gutterBottom sx={{ mt: 4 }}>
          🧠 Key Principles of UX Design
        </Typography>

        <ul>
          <li>
            <Typography variant="body1">
              <strong>User-Centered Design:</strong> Always design with the user’s goals, pain points, and behavior in mind.
            </Typography>
          </li>
          <li>
            <Typography variant="body1">
              <strong>Usability:</strong> Interfaces should be intuitive and easy to navigate without explanation.
            </Typography>
          </li>
          <li>
            <Typography variant="body1">
              <strong>Accessibility:</strong> Design for all users, including those with visual, motor, and cognitive impairments.
            </Typography>
          </li>
          <li>
            <Typography variant="body1">
              <strong>Feedback and Affordance:</strong> Buttons should look clickable, forms should give validation messages, and actions should have clear outcomes.
            </Typography>
          </li>
        </ul>

        <Typography variant="h6" fontWeight={500} gutterBottom sx={{ mt: 4 }}>
          📚 Summary
        </Typography>

        <Typography variant="body1" paragraph>
          Great UI/UX design is about creating simple, beautiful, and purposeful interfaces. Whether you’re designing a mobile app or a complex web dashboard, these principles ensure a seamless and satisfying user experience.
        </Typography>
      </Container>
    </Box>
  );
}
