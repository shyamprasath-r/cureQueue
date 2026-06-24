import { queueStore } from '../models/QueueStore.js';

export const queueService = {
  getState: () => queueStore.getState(),

  addToken: (data) => {
    if (!data.patientName?.trim()) {
      throw new Error('Patient name is required');
    }
    if (!data.visitReason?.trim()) {
      throw new Error('Reason for visit is required');
    }
    return queueStore.addToken(data);
  },

  callNext: () => queueStore.callNext(),

  callToken: (tokenNumber) => queueStore.callToken(tokenNumber),

  startConsultation: (tokenNumber) => queueStore.startConsultation(tokenNumber),

  completeConsultation: (tokenNumber) =>
    queueStore.completeConsultation(tokenNumber),

  getToken: (tokenNumber) => queueStore.getToken(tokenNumber),

  getPosition: (tokenNumber) => queueStore.getPosition(tokenNumber),

  resetDay: () => queueStore.resetDay(),
};
