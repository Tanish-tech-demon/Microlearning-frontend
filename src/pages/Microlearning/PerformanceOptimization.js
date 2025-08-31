// src/pages/Microlearning/PerformanceOptimization.js
import React from 'react';
import { Box, Container, Typography } from '@mui/material';

export default function PerformanceOptimization() {
  return (
    <Box sx={{ py: 5, backgroundColor: '#f9fafb', minHeight: '100vh' }}>
      <Container maxWidth="md">
        <Typography variant="h4" fontWeight={600} gutterBottom>
          🚀 Performance Optimization
        </Typography>

        <Typography variant="body1" paragraph>
          Performance optimization in frontend development ensures your app is fast, efficient, and responsive. A faster user experience leads to better engagement, SEO, and retention.
        </Typography>

        <Typography variant="h6" fontWeight={500} gutterBottom>
          ⚙️ Key Techniques for Frontend Performance
        </Typography>

        <ul>
          <li>
            <Typography variant="body1">
              <strong>Lazy Loading:</strong> Load images, components, or routes only when needed to reduce initial load time.
            </Typography>
          </li>
          <li>
            <Typography variant="body1">
              <strong>Code Splitting:</strong> Use dynamic imports to split your JavaScript bundles. Tools like Webpack and frameworks like React support this out of the box.
            </Typography>
          </li>
          <li>
            <Typography variant="body1">
              <strong>Memoization:</strong> Use `React.memo`, `useMemo`, or `useCallback` to prevent unnecessary re-renders.
            </Typography>
          </li>
          <li>
            <Typography variant="body1">
              <strong>Efficient Rendering:</strong> Minimize DOM operations, avoid deep nesting, and use virtualization for long lists (e.g., with `react-window`).
            </Typography>
          </li>
          <li>
            <Typography variant="body1">
              <strong>Asset Optimization:</strong> Compress images, use SVGs where appropriate, and reduce font sizes and weights.
            </Typography>
          </li>
          <li>
            <Typography variant="body1">
              <strong>Minification & Compression:</strong> Minify JavaScript and CSS. Enable Gzip or Brotli compression on the server.
            </Typography>
          </li>
          <li>
            <Typography variant="body1">
              <strong>Reduce HTTP Requests:</strong> Combine CSS/JS files, use sprites, and implement caching strategies.
            </Typography>
          </li>
          <li>
            <Typography variant="body1">
              <strong>Use a CDN:</strong> Serve static files from a Content Delivery Network to reduce latency and improve availability.
            </Typography>
          </li>
        </ul>

        <Typography variant="h6" fontWeight={500} gutterBottom sx={{ mt: 4 }}>
          📚 Summary
        </Typography>
        <Typography variant="body1" paragraph>
          Performance is not just a technical concern—it's a user experience priority. By implementing these strategies, you’ll build faster and more responsive apps that users and search engines love.
        </Typography>
      </Container>
    </Box>
  );
}
