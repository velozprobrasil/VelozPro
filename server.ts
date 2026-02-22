import express from 'express';
import { createServer as createViteServer } from 'vite';
import path from 'path';
import { fileURLToPath } from 'url';
import { dirname } from 'path';
import { setupWebSockets } from './src/server/websockets';
import { Server } from 'http';
import './src/server/database';
import driverRoutes from './src/server/routes/drivers';
import geocodingRoutes from './src/server/routes/geocoding';
import walletRoutes from './src/server/routes/wallet';
import paymentRoutes from './src/server/routes/payments';

const __filename = fileURLToPath(import.meta.url);
const __dirname = dirname(__filename);

async function startServer() {
  const app = express();
  const PORT = 3000;

  app.use(express.json());

  

// API routes
app.use('/api/drivers', driverRoutes);
app.use('/api/geocode', geocodingRoutes);
app.use('/api/wallet', walletRoutes);
app.use('/api/payments', paymentRoutes);

  if (process.env.NODE_ENV !== 'production') {
    const vite = await createViteServer({
      server: { middlewareMode: true },
      appType: 'spa',
    });
    app.use(vite.middlewares);
  } else {
    // In production, serve the built static files
    app.use(express.static(path.join(__dirname, 'dist')));
    app.get('*', (req, res) => {
      res.sendFile(path.join(__dirname, 'dist', 'index.html'));
    });
  }

  const server = app.listen(PORT, '0.0.0.0', () => {
    console.log(`Server running on http://localhost:${PORT}`);
  });

  // Setup WebSockets
  setupWebSockets(server);
}

startServer();
