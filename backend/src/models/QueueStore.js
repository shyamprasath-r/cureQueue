import { v4 as uuidv4 } from 'uuid';

const STATUS = {
  WAITING: 'waiting',
  CALLED: 'called',
  IN_CONSULTATION: 'in_consultation',
  COMPLETED: 'completed',
};

const PRIORITY = {
  NORMAL: 'normal',
  EMERGENCY: 'emergency',
};

function sortWaitingTokens(tokens) {
  return tokens
    .filter((t) => t.status === STATUS.WAITING)
    .sort((a, b) => {
      const aEmergency = a.priority === PRIORITY.EMERGENCY;
      const bEmergency = b.priority === PRIORITY.EMERGENCY;
      if (aEmergency && !bEmergency) return -1;
      if (!aEmergency && bEmergency) return 1;
      return a.tokenNumber - b.tokenNumber;
    });
}

export class QueueStore {
  constructor() {
    this.tokens = [];
    this.nextTokenNumber = 1;
    this.currentPatient = null;
    this.stats = {
      totalServedToday: 0,
      averageWaitMinutes: 0,
    };
  }

  getState() {
    const waiting = sortWaitingTokens(this.tokens);
    const called = this.tokens.filter((t) => t.status === STATUS.CALLED);
    const inConsultation = this.tokens.filter(
      (t) => t.status === STATUS.IN_CONSULTATION
    );

    return {
      tokens: [...this.tokens],
      waitingQueue: waiting,
      calledQueue: called,
      inConsultation,
      currentPatient: this.currentPatient,
      queueLength: waiting.length,
      emergencyCount: waiting.filter((t) => t.priority === PRIORITY.EMERGENCY).length,
      nextTokenNumber: this.nextTokenNumber,
      stats: { ...this.stats },
    };
  }

  addToken({ patientName, phone = '', visitReason = '', priority = PRIORITY.NORMAL }) {
    const normalizedPriority =
      priority === PRIORITY.EMERGENCY ? PRIORITY.EMERGENCY : PRIORITY.NORMAL;

    const token = {
      id: uuidv4(),
      tokenNumber: this.nextTokenNumber++,
      patientName: patientName.trim(),
      phone: phone.trim(),
      visitReason: visitReason.trim(),
      priority: normalizedPriority,
      status: STATUS.WAITING,
      createdAt: new Date().toISOString(),
      calledAt: null,
      completedAt: null,
    };

    this.tokens.push(token);
    return token;
  }

  callNext() {
    const next = sortWaitingTokens(this.tokens)[0];
    if (!next) return null;

    next.status = STATUS.CALLED;
    next.calledAt = new Date().toISOString();
    this.currentPatient = next;

    return next;
  }

  callToken(tokenNumber) {
    const token = this.tokens.find(
      (t) => t.tokenNumber === Number(tokenNumber) && t.status === STATUS.WAITING
    );
    if (!token) return null;

    token.status = STATUS.CALLED;
    token.calledAt = new Date().toISOString();
    this.currentPatient = token;

    return token;
  }

  startConsultation(tokenNumber) {
    const token = this.tokens.find(
      (t) =>
        t.tokenNumber === Number(tokenNumber) &&
        (t.status === STATUS.CALLED || t.status === STATUS.IN_CONSULTATION)
    );
    if (!token) return null;

    token.status = STATUS.IN_CONSULTATION;
    this.currentPatient = token;

    return token;
  }

  completeConsultation(tokenNumber) {
    const token = this.tokens.find(
      (t) =>
        t.tokenNumber === Number(tokenNumber) &&
        t.status === STATUS.IN_CONSULTATION
    );
    if (!token) return null;

    token.status = STATUS.COMPLETED;
    token.completedAt = new Date().toISOString();
    this.stats.totalServedToday += 1;

    if (this.currentPatient?.id === token.id) {
      this.currentPatient = null;
    }

    return token;
  }

  getToken(tokenNumber) {
    return this.tokens.find((t) => t.tokenNumber === Number(tokenNumber)) || null;
  }

  getPosition(tokenNumber) {
    const waiting = sortWaitingTokens(this.tokens);
    const index = waiting.findIndex((t) => t.tokenNumber === Number(tokenNumber));
    return index === -1 ? null : index + 1;
  }

  resetDay() {
    this.tokens = [];
    this.nextTokenNumber = 1;
    this.currentPatient = null;
    this.stats = { totalServedToday: 0, averageWaitMinutes: 0 };
    return this.getState();
  }
}

export const queueStore = new QueueStore();
export { STATUS, PRIORITY };
