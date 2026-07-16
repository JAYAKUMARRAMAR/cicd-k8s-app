const http = require('http');
const fs = require('fs').promises;
const path = require('path');

const PORT = Number.parseInt(process.env.PORT, 10) || 5000;
const HTML_PATH = path.join(__dirname, 'calculator.html');

async function loadHtml() {
  try {
    return await fs.readFile(HTML_PATH, 'utf8');
  } catch (error) {
    console.error('Failed to load HTML file:', error);
    process.exit(1);
  }
}

async function requestHandler(req, res) {
  if (req.method !== 'GET' || !['/', '/calculator.html'].includes(req.url)) {
    res.writeHead(404, { 'Content-Type': 'text/plain; charset=utf-8' });
    res.end('Not Found');
    return;
  }

  try {
    const htmlContent = await loadHtml();
    res.writeHead(200, { 'Content-Type': 'text/html; charset=utf-8' });
    res.end(htmlContent);
  } catch (error) {
    console.error('Failed to serve HTML:', error);
    res.writeHead(500, { 'Content-Type': 'text/plain; charset=utf-8' });
    res.end('Internal Server Error');
  }
}

http.createServer(requestHandler).listen(PORT, () => {
  console.log(`Server running at http://localhost:${PORT}`);
});
