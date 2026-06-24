import { API_BASE } from '../config';

async function request(path, options = {}) {
  const res = await fetch(`${API_BASE}${path}`, {
    headers: { 'Content-Type': 'application/json', ...options.headers },
    ...options,
  });

  const data = await res.json().catch(() => ({}));
  if (!res.ok) throw new Error(data.error || 'Request failed');
  return data;
}

export const queueApi = {
  getState: () => request('/api/queue'),
  addToken: (body) => request('/api/queue/tokens', { method: 'POST', body: JSON.stringify(body) }),
  callNext: () => request('/api/queue/call-next', { method: 'POST' }),
  callToken: (n) => request(`/api/queue/call/${n}`, { method: 'POST' }),
  startConsultation: (n) => request(`/api/queue/consultation/${n}/start`, { method: 'POST' }),
  completeConsultation: (n) => request(`/api/queue/consultation/${n}/complete`, { method: 'POST' }),
  getToken: (n) => request(`/api/queue/tokens/${n}`),
  resetDay: () => request('/api/queue/reset', { method: 'POST' }),
};
