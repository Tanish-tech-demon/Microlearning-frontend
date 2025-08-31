// src/pages/Microlearning/JavaScriptES6.js
import React from 'react';
import { Box, Container, Typography } from '@mui/material';

export default function JavaScriptES6() {
  return (
    <Box sx={{ py: 5, backgroundColor: '#f9fafb', minHeight: '100vh' }}>
      <Container maxWidth="md">
        <Typography variant="h4" fontWeight={600} gutterBottom>
          💻 JavaScript ES6+
        </Typography>

        <Typography variant="body1" paragraph>
          JavaScript ES6 (ECMAScript 2015) introduced a range of powerful features that greatly improved code readability, efficiency, and maintainability. Here's a breakdown of the key enhancements that every modern JavaScript developer should know.
        </Typography>

        <Typography variant="h6" fontWeight={500} gutterBottom>
          🚀 Key Features of ES6+
        </Typography>

        <ul>
          <li>
            <Typography variant="body1">
              <strong>Arrow Functions:</strong> Shorter syntax for writing functions. They also inherit `this` from the parent scope.
            </Typography>
          </li>
          <li>
            <Typography variant="body1">
              <strong>Let & Const:</strong> Block-scoped variable declarations. `const` is used for constants, and `let` replaces the older `var`.
            </Typography>
          </li>
          <li>
            <Typography variant="body1">
              <strong>Template Literals:</strong> Use backticks (`) to create strings with embedded expressions using `${}`.
            </Typography>
          </li>
          <li>
            <Typography variant="body1">
              <strong>Destructuring:</strong> Extract values from objects or arrays into distinct variables.
            </Typography>
          </li>
          <li>
            <Typography variant="body1">
              <strong>Default Parameters:</strong> Provide default values to function parameters.
            </Typography>
          </li>
          <li>
            <Typography variant="body1">
              <strong>Spread & Rest Operators:</strong> Spread (`...`) is used to expand arrays/objects. Rest (`...`) gathers remaining items.
            </Typography>
          </li>
          <li>
            <Typography variant="body1">
              <strong>Promises:</strong> Asynchronous operations handled in a cleaner way compared to callbacks.
            </Typography>
          </li>
          <li>
            <Typography variant="body1">
              <strong>Async/Await:</strong> Syntactic sugar over promises, making async code look synchronous.
            </Typography>
          </li>
          <li>
            <Typography variant="body1">
              <strong>Modules:</strong> The ability to import/export functions, objects, or classes between files using `import` and `export`.
            </Typography>
          </li>
        </ul>

        <Typography variant="h6" fontWeight={500} gutterBottom sx={{ mt: 4 }}>
          📚 Why Learn ES6+?
        </Typography>
        <Typography variant="body1" paragraph>
          Modern JavaScript frameworks like React, Vue, and Angular are built using ES6+ features. Understanding these concepts is essential for writing cleaner, faster, and more scalable JavaScript applications.
        </Typography>

        <Typography variant="body1" paragraph>
          Mastering ES6+ gives you the tools to stay up-to-date with industry standards and write code that other developers can easily understand and maintain.
        </Typography>
      </Container>
    </Box>
  );
}
