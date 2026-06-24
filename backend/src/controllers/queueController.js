import { queueService } from '../services/queueService.js';

export const queueController = {
  getState(req, res) {
    res.json(queueService.getState());
  },

  addToken(req, res) {
    try {
      const token = queueService.addToken(req.body);
      const io = req.app.get('io');
      io.emit('queue:updated', queueService.getState());
      io.emit('token:added', { token, message: `Token #${token.tokenNumber} added to queue` });
      res.status(201).json(token);
    } catch (err) {
      res.status(400).json({ error: err.message });
    }
  },

  callNext(req, res) {
    const token = queueService.callNext();
    if (!token) {
      return res.status(404).json({ error: 'No patients waiting in queue' });
    }

    const io = req.app.get('io');
    const state = queueService.getState();
    io.emit('queue:updated', state);
    io.emit('patient:called', {
      token,
      message: `Token #${token.tokenNumber} — ${token.patientName}, please proceed to the doctor's room`,
    });

    res.json(token);
  },

  callToken(req, res) {
    const token = queueService.callToken(req.params.tokenNumber);
    if (!token) {
      return res.status(404).json({ error: 'Token not found or not waiting' });
    }

    const io = req.app.get('io');
    io.emit('queue:updated', queueService.getState());
    io.emit('patient:called', {
      token,
      message: `Token #${token.tokenNumber} — ${token.patientName}, please proceed to the doctor's room`,
    });

    res.json(token);
  },

  startConsultation(req, res) {
    const token = queueService.startConsultation(req.params.tokenNumber);
    if (!token) {
      return res.status(404).json({ error: 'Token not available for consultation' });
    }

    req.app.get('io').emit('queue:updated', queueService.getState());
    res.json(token);
  },

  completeConsultation(req, res) {
    const token = queueService.completeConsultation(req.params.tokenNumber);
    if (!token) {
      return res.status(404).json({ error: 'No active consultation for this token' });
    }

    req.app.get('io').emit('queue:updated', queueService.getState());
    res.json(token);
  },

  getToken(req, res) {
    const token = queueService.getToken(req.params.tokenNumber);
    if (!token) {
      return res.status(404).json({ error: 'Token not found' });
    }

    const position = queueService.getPosition(req.params.tokenNumber);
    res.json({ ...token, position });
  },

  resetDay(req, res) {
    const state = queueService.resetDay();
    req.app.get('io').emit('queue:updated', state);
    req.app.get('io').emit('queue:reset', { message: 'Queue has been reset for the day' });
    res.json(state);
  },
};
