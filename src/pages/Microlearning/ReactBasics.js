// src/pages/Microlearning/ReactBasics.js
import React from 'react';
import { Box, Container, Typography } from '@mui/material';

export default function ReactBasics() {
  return (
    <Box sx={{ py: 5, backgroundColor: '#f9fafb', minHeight: '100vh' }}>
      <Container maxWidth="md">
        <Typography variant="h4" fontWeight={600} gutterBottom>
          ⚛️ React Basics
        </Typography>

        <Typography variant="body1" paragraph>
          React is a powerful JavaScript library for building fast and interactive user interfaces. It allows developers to create large web applications that can update and render efficiently with changing data.
        </Typography>

        <Typography variant="h6" fontWeight={500} gutterBottom>
          🧱 Core Concepts in React
        </Typography>

        <ul>
          <li>
            <Typography variant="body1">
              <strong>JSX:</strong> JavaScript XML – a syntax extension that looks like HTML and is used to describe UI structure within JavaScript.
            </Typography>
          </li>
          <li>
            <Typography variant="body1">
              <strong>Components:</strong> Building blocks of a React app. Components can be functional or class-based and are reusable across the application.
            </Typography>
          </li>
          <li>
            <Typography variant="body1">
              <strong>Props:</strong> Short for "properties", props are used to pass data from one component to another.
            </Typography>
          </li>
          <li>
            <Typography variant="body1">
              <strong>State:</strong> A built-in object to store component-specific data that may change over time and cause re-renders.
            </Typography>
          </li>
          <li>
            <Typography variant="body1">
              <strong>Hooks:</strong> Functions like <code>useState</code> and <code>useEffect</code> that let you use state and lifecycle features in functional components.
            </Typography>
          </li>
        </ul>

        <Typography variant="h6" fontWeight={500} gutterBottom sx={{ mt: 4 }}>
          ⚙️ How React Works
        </Typography>

        <Typography variant="body1" paragraph>
          React uses a virtual DOM to efficiently manage UI updates. When a change occurs, React compares the new virtual DOM with the previous one and updates only the necessary parts of the actual DOM, improving performance.
        </Typography>

        <Typography variant="h6" fontWeight={500} gutterBottom sx={{ mt: 4 }}>
          📚 Summary
        </Typography>

        <Typography variant="body1" paragraph>
          Mastering React basics sets the foundation for building scalable, maintainable applications. As you continue, you'll dive into advanced concepts like context API, routing, custom hooks, and state management libraries like Redux or Zustand.
        </Typography>
      </Container>
    </Box>
  );
}
