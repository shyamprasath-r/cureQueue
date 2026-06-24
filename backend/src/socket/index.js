import { queueService } from '../services/queueService.js';

export function setupSocket(io) {
  io.on('connection', (socket) => {
    socket.emit('queue:updated', queueService.getState());

    socket.on('patient:subscribe', ({ tokenNumber }) => {
      if (tokenNumber) {
        socket.join(`token:${tokenNumber}`);
        const token = queueService.getToken(tokenNumber);
        const position = queueService.getPosition(tokenNumber);
        socket.emit('patient:status', { token, position });
      }
    });

    socket.on('patient:unsubscribe', ({ tokenNumber }) => {
      if (tokenNumber) {
        socket.leave(`token:${tokenNumber}`);
      }
    });

    socket.on('disconnect', () => {});
  });

  io.on('patient:called', (payload) => {
    const { token } = payload;
    if (token?.tokenNumber) {
      io.to(`token:${token.tokenNumber}`).emit('patient:your-turn', payload);
    }
  });
}
