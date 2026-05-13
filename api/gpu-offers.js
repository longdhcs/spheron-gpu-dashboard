const https = require('https');

export default function handler(req, res) {
  // Enable CORS
  res.setHeader('Access-Control-Allow-Origin', '*');
  res.setHeader('Access-Control-Allow-Methods', 'GET, OPTIONS');
  res.setHeader('Access-Control-Allow-Headers', 'Content-Type');

  if (req.method === 'OPTIONS') {
    res.status(200).end();
    return;
  }

  fetchFromSpheron('https://app.spheron.ai/api/gpu-offers')
    .then(data => {
      res.status(200).json(data);
    })
    .catch(error => {
      console.error('Error:', error);
      res.status(500).json({ error: error.message });
    });
}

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
