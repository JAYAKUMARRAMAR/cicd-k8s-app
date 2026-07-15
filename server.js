const http = require('http');
const fs = require('fs').promises;
const path = require('path');

const PORT = process.env.PORT || 5000;
const htmlPath = path.join(__dirname, 'calculator.html');
let htmlContent = '';

async function loadHtml() {
  try {
    htmlContent = await fs.readFile(htmlPath, 'utf8');
  } catch (error) {
    console.error('Failed to load HTML file:', error);
    process.exit(1);
  }
}

async function requestHandler(req, res) {
  if (req.method !== 'GET' || req.url !== '/') {
    res.writeHead(404, { 'Content-Type': 'text/plain; charset=utf-8' });
    res.end('Not Found');
    return;
  }

  res.writeHead(200, { 'Content-Type': 'text/html; charset=utf-8' });
  res.end(htmlContent);
}

loadHtml().then(() => {
  http.createServer(requestHandler).listen(PORT, () => {
    console.log(`Server running at http://localhost:${PORT}`);
  });
});
