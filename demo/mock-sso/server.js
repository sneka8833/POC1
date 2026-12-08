const http = require('node:http');
const fs = require('node:fs');
const path = require('node:path');
const { randomUUID } = require('node:crypto');

const PORT = 3000;
const sessions = new Set();
const demoFolder = __dirname;

function sendPage(res, fileName) {
  const filePath = path.join(demoFolder, fileName);
  const content = fs.readFileSync(filePath);

  res.writeHead(200, { 'Content-Type': 'text/html; charset=utf-8' });
  res.end(content);
}

function redirect(res, location, cookie) {
  const headers = { Location: location };

  if (cookie) {
    headers['Set-Cookie'] = cookie;
  }

  res.writeHead(302, headers);
  res.end();
}

const server = http.createServer((req, res) => {
  const url = new URL(req.url, `http://localhost:${PORT}`);

  if (req.method === 'GET' && url.pathname === '/') {
    return redirect(res, '/login');
  }

  if (req.method === 'GET' && url.pathname === '/login') {
    return sendPage(res, 'login.html');
  }

  if (req.method === 'GET' && url.pathname === '/identity-provider') {
    return sendPage(res, 'identity-provider.html');
  }

  if (req.method === 'POST' && url.pathname === '/authenticate') {
    let body = '';

    req.on('data', chunk => {
      body += chunk;

      if (body.length > 4096) {
        req.destroy();
      }
    });

    req.on('end', () => {
      const formData = new URLSearchParams(body);
      const email = formData.get('email') || '';

      if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email)) {
        return redirect(res, '/identity-provider');
      }

      const sessionId = randomUUID();
      sessions.add(sessionId);

      const cookie =
        `demo_session=${sessionId}; HttpOnly; SameSite=Lax; Path=/`;

      redirect(
      res,
      `/dashboard?email=${encodeURIComponent(email)}`,
      cookie
    );
    });

    return;
  }

  if (req.method === 'GET' && url.pathname === '/dashboard') {
    const cookie = req.headers.cookie || '';
    const sessionId = cookie
      .split('; ')
      .find(item => item.startsWith('demo_session='))
      ?.split('=')[1];

    if (!sessionId || !sessions.has(sessionId)) {
      return redirect(res, '/login');
    }

    return sendPage(res, 'dashboard.html');
  }

  if (req.method === 'GET' && url.pathname === '/logout') {
    const cookie = req.headers.cookie || '';
    const sessionId = cookie
      .split('; ')
      .find(item => item.startsWith('demo_session='))
      ?.split('=')[1];

    if (sessionId) {
      sessions.delete(sessionId);
    }

    return redirect(
      res,
      '/login',
      'demo_session=; HttpOnly; SameSite=Lax; Path=/; Max-Age=0'
    );
  }

  res.writeHead(404, { 'Content-Type': 'text/plain' });
  res.end('Page not found');
});

server.listen(PORT, '127.0.0.1', () => {
  console.log(`Mock SSO application running at http://localhost:${PORT}`);
});