/**
 * Hassan Portfolio — Express Server
 * Serves the static portfolio site with production-ready middleware
 */

const express = require('express');
const path    = require('path');
const compression = require('compression');
const helmet  = require('helmet');
const morgan  = require('morgan');

const app  = express();
const PORT = process.env.PORT || 3000;

// ─── Middleware ───────────────────────────────────────────────────────────────

// Security headers (relaxed CSP so external fonts/CDN scripts still load)
app.use(
  helmet({
    contentSecurityPolicy: {
      directives: {
        defaultSrc: ["'self'"],
        scriptSrc: [
          "'self'",
          "'unsafe-inline'",
          'cdnjs.cloudflare.com',
          'cdn.jsdelivr.net',
        ],
        styleSrc: [
          "'self'",
          "'unsafe-inline'",
          'fonts.googleapis.com',
        ],
        fontSrc: ["'self'", 'fonts.gstatic.com'],
        imgSrc:  ["'self'", 'data:'],
        mediaSrc: ["'self'"],
        connectSrc: ["'self'"],
      },
    },
  })
);

// Gzip all responses
app.use(compression());

// HTTP request logger (combined in production, dev in development)
app.use(morgan(process.env.NODE_ENV === 'production' ? 'combined' : 'dev'));

// ─── Static Assets ────────────────────────────────────────────────────────────

// Serve compiled/processed CSS & JS from src/
app.use('/css',    express.static(path.join(__dirname, '../src/styles')));
app.use('/js',     express.static(path.join(__dirname, '../src/scripts')));

// Serve public assets (images, fonts, videos)
app.use(
  express.static(path.join(__dirname, '../public'), {
    maxAge: process.env.NODE_ENV === 'production' ? '7d' : 0,
  })
);

// ─── Routes ───────────────────────────────────────────────────────────────────

// Main portfolio page
app.get('/', (req, res) => {
  res.sendFile(path.join(__dirname, '../public/index.html'));
});

// Health-check endpoint (useful for container orchestration / uptime monitors)
app.get('/health', (req, res) => {
  res.json({ status: 'ok', uptime: process.uptime() });
});

// 404 — fall back to index for any unknown route (SPA-friendly)
app.use((req, res) => {
  res.status(404).sendFile(path.join(__dirname, '../public/index.html'));
});

// ─── Start ────────────────────────────────────────────────────────────────────

app.listen(PORT, () => {
  console.log(`\n🚀  Hassan Portfolio running at http://localhost:${PORT}`);
  console.log(`   Environment : ${process.env.NODE_ENV || 'development'}`);
  console.log(`   Press Ctrl+C to stop\n`);
});

module.exports = app; // exported for testing
