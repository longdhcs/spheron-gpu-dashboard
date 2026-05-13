const express = require('express');
const cors = require('cors');
const path = require('path');
const https = require('https');

const app = express();
const PORT = process.env.PORT || 3000;

// Middleware
app.use(cors());
app.use(express.static(path.join(__dirname, 'public')));

// Health check
app.get('/health', (req, res) => {
  res.json({ status: 'ok', timestamp: new Date().toISOString() });
});

// API proxy endpoints
app.get('/api/gpu-offers', async (req, res) => {
  try {
    const data = await fetchFromSpheron('https://app.spheron.ai/api/gpu-offers');
    res.json(data);
  } catch (error) {
    console.error('Error fetching gpu-offers:', error.message);
    res.status(500).json({ error: error.message });
  }
});

app.get('/api/providers', async (req, res) => {
  try {
    const data = await fetchFromSpheron('https://app.spheron.ai/api/providers');
    res.json(data);
  } catch (error) {
    console.error('Error fetching providers:', error.message);
    res.status(500).json({ error: error.message });
  }
});

// Serve HTML
app.get('/', (req, res) => {
  res.sendFile(path.join(__dirname, 'public', 'index.html'));
});

// Helper function to fetch from Spheron API
function fetchFromSpheron(url) {
  return new Promise((resolve, reject) => {
    https
      .get(url, (res) => {
        let body = '';
        res.on('data', (chunk) => (body += chunk));
        res.on('end', () => {
          try {
            resolve(JSON.parse(body));
          } catch (e) {
            reject(new Error('Invalid JSON from API'));
          }
        });
      })
      .on('error', reject);
  });
}

// Start server (only if not on Vercel)
if (!process.env.VERCEL) {
  app.listen(PORT, () => {
    console.log(`🚀 Server running at http://localhost:${PORT}`);
    console.log(`📊 Dashboard: http://localhost:${PORT}`);
  });
}

module.exports = app;
