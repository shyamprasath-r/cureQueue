import express from 'express';
import { createServer } from 'http';
import { Server } from 'socket.io';
import cors from 'cors';
import { config } from './config/index.js';
import queueRoutes from './routes/queueRoutes.js';
import { setupSocket } from './socket/index.js';

const app = express();
const httpServer = createServer(app);

const io = new Server(httpServer, {
  cors: {
    origin: config.corsOrigin,
    methods: ['GET', 'POST'],
  },
});

app.set('io', io);
app.use(cors({ origin: config.corsOrigin }));
app.use(express.json());

app.get('/api/health', (_req, res) => {
  res.json({ status: 'ok', service: 'ClinicFlow API' });
});

app.use('/api/queue', queueRoutes);

setupSocket(io);

const originalEmit = io.emit.bind(io);
io.emit = (event, ...args) => {
  originalEmit(event, ...args);
  if (event === 'patient:called' && args[0]?.token?.tokenNumber) {
    io.to(`token:${args[0].token.tokenNumber}`).emit('patient:your-turn', args[0]);
  }
};

httpServer.listen(config.port, () => {
  console.log(`ClinicFlow API running on http://localhost:${config.port}`);
});
