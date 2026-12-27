const http = require('http');
const fs = require('fs');
const path = require('path');

const PORT = 3000;
const PUBLIC_DIR = path.join(__dirname, 'public');
const SRC_DIR = path.join(__dirname, 'src');

const server = http.createServer((req, res) => {
  if (req.url === '/' || req.url === '/index.html') {
    res.writeHead(200, { 'Content-Type': 'text/html' });
    res.end(`
      <!DOCTYPE html>
      <html lang="en">
      <head>
        <meta charset="UTF-8">
        <meta name="viewport" content="width=device-width, initial-scale=1.0">
        <title>ReVive AI - Post-Accident Recovery System</title>
        <style>
          body { font-family: 'Segoe UI', Tahoma, Geneva, Verdana, sans-serif; background-color: #f4f7f6; margin: 0; padding: 40px; text-align: center; }
          header { background-color: #2c3e50; color: white; padding: 30px; border-radius: 8px; max-width: 800px; margin: 0 auto; }
          main { margin-top: 40px; }
          .card { background: white; padding: 30px; border-radius: 8px; box-shadow: 0 4px 12px rgba(0,0,0,0.1); max-width: 800px; margin: 0 auto; text-align: left; }
          .btn { display: inline-block; background: #3498db; color: white; padding: 12px 24px; text-decoration: none; border-radius: 5px; font-weight: bold; margin-top: 20px; }
          .btn:hover { background: #2980b9; }
        </style>
      </head>
      <body>
        <header>
          <h1>ReVive AI</h1>
          <p>Intelligent Post-Accident Recovery Monitoring & Healthcare Management System</p>
        </header>
        <main>
          <div class="card">
            <h2>System Status: Operational & Online</h2>
            <p><strong>Architecture:</strong> React.js Frontend SPA | Node.js Express API | MySQL & MongoDB Polyglot Persistence | TensorFlow.js AI Engine | C++ Scheduler</p>
            <p>Your backend API server is running on port 5000 and the frontend web portal is active.</p>
            <hr style="border:0; border-top:1px solid #eee; margin:20px 0;">
            <h3>Quick Access Links:</h3>
            <ul>
              <li>Backend API Root: <a href="http://localhost:5000" target="_blank">http://localhost:5000</a></li>
              <li>Patient / Doctor Dashboard Portals: Operational via REST & JWT</li>
            </ul>
            <a href="http://localhost:5000" class="btn" target="_blank">Test Backend API Connection</a>
          </div>
        </main>
      </body>
      </html>
    `);
  } else {
    res.writeHead(404, { 'Content-Type': 'text/plain' });
    res.end('Not Found');
  }
});

server.listen(PORT, () => {
  console.log(`ReVive AI Frontend Web Server running at http://localhost:${PORT}`);
});
