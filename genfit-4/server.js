const http = require('http');
const fs = require('fs');
const path = require('path');

const PORT = process.env.PORT || 3000;

const mimeTypes = {
  '.html': 'text/html',
  '.css':  'text/css',
  '.js':   'text/javascript',
  '.png':  'image/png',
  '.jpg':  'image/jpeg',
  '.svg':  'image/svg+xml',
  '.ico':  'image/x-icon',
  '.json': 'application/json',
};

const server = http.createServer((req, res) => {
  // Default to index.html for root
  let urlPath = req.url === '/' ? '/index.html' : req.url;

  // Strip query strings
  urlPath = urlPath.split('?')[0];

  const filePath = path.join(__dirname, urlPath);
  const ext = path.extname(filePath).toLowerCase();
  const contentType = mimeTypes[ext] || 'text/plain';

  fs.readFile(filePath, (err, data) => {
    if (err) {
      // Try serving as .html if not found
      const htmlPath = filePath + '.html';
      fs.readFile(htmlPath, (err2, data2) => {
        if (err2) {
          res.writeHead(404, { 'Content-Type': 'text/html' });
          res.end(`
            <html><body style="background:#0a0a0a;color:#f5f5f0;font-family:sans-serif;display:flex;align-items:center;justify-content:center;height:100vh;margin:0;flex-direction:column;">
              <h1 style="font-size:5rem;color:#e8ff00;margin:0">404</h1>
              <p>Page not found</p>
              <a href="/" style="color:#e8ff00;">← Back to GenFit</a>
            </body></html>
          `);
        } else {
          res.writeHead(200, { 'Content-Type': 'text/html' });
          res.end(data2);
        }
      });
      return;
    }

    res.writeHead(200, { 'Content-Type': contentType });
    res.end(data);
  });
});

server.listen(PORT, '0.0.0.0', () => {
  console.log(`
  ██████╗ ███████╗███╗   ██╗███████╗██╗████████╗
  ██╔════╝ ██╔════╝████╗  ██║██╔════╝██║╚══██╔══╝
  ██║  ███╗█████╗  ██╔██╗ ██║█████╗  ██║   ██║   
  ██║   ██║██╔══╝  ██║╚██╗██║██╔══╝  ██║   ██║   
  ╚██████╔╝███████╗██║ ╚████║██║     ██║   ██║   
   ╚═════╝ ╚══════╝╚═╝  ╚═══╝╚═╝     ╚═╝   ╚═╝   

  🚀 GenFit server running at http://localhost:${PORT}
  🌍 Access on EC2: http://YOUR_PUBLIC_IP:${PORT}
  `);
});
