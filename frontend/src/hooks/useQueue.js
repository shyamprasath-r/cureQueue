import { useEffect, useState, useCallback } from 'react';
import { io } from 'socket.io-client';
import { SOCKET_URL } from '../config';
import { queueApi } from '../services/api';
import { playCallAlertSound } from '../utils/callAlertSound';

export function useQueue() {
  const [state, setState] = useState(null);
  const [connected, setConnected] = useState(false);
  const [error, setError] = useState(null);
  const [socket, setSocket] = useState(null);

  const refresh = useCallback(async () => {
    try {
      const data = await queueApi.getState();
      setState(data);
      setError(null);
    } catch (err) {
      setError(err.message);
    }
  }, []);

  useEffect(() => {
    queueApi.getState().then(setState).catch((e) => setError(e.message));

    const s = io(SOCKET_URL, { transports: ['websocket', 'polling'] });
    setSocket(s);

    s.on('connect', () => setConnected(true));
    s.on('disconnect', () => setConnected(false));
    s.on('queue:updated', setState);
    s.on('patient:called', () => playCallAlertSound());

    return () => s.disconnect();
  }, []);

  return { state, connected, error, refresh, socket };
}

export function usePatientNotifications(tokenNumber) {
  const { state, connected, socket } = useQueue();
  const [called, setCalled] = useState(false);
  const [callMessage, setCallMessage] = useState('');
  const [position, setPosition] = useState(null);
  const [token, setToken] = useState(null);

  useEffect(() => {
    if (!tokenNumber || !socket) return;

    socket.emit('patient:subscribe', { tokenNumber: Number(tokenNumber) });

    const onYourTurn = (payload) => {
      setCalled(true);
      setCallMessage(payload.message);
      if (Notification.permission === 'granted') {
        new Notification('Your turn!', {
          body: payload.message,
          icon: '/favicon.svg',
          requireInteraction: true,
        });
      }
    };

    const onStatus = ({ token: t, position: pos }) => {
      setToken(t);
      setPosition(pos);
      if (t?.status === 'called' || t?.status === 'in_consultation') {
        setCalled(true);
      }
    };

    socket.on('patient:your-turn', onYourTurn);
    socket.on('patient:status', onStatus);

    queueApi.getToken(tokenNumber).then((data) => {
      setToken(data);
      setPosition(data.position);
      if (data.status === 'called' || data.status === 'in_consultation') {
        setCalled(true);
      }
    }).catch(() => {});

    return () => {
      socket.emit('patient:unsubscribe', { tokenNumber: Number(tokenNumber) });
      socket.off('patient:your-turn', onYourTurn);
      socket.off('patient:status', onStatus);
    };
  }, [tokenNumber, socket]);

  const requestNotificationPermission = async () => {
    if ('Notification' in window && Notification.permission === 'default') {
      await Notification.requestPermission();
    }
  };

  return { state, connected, token, position, called, callMessage, requestNotificationPermission };
}

export async function requestBrowserNotifications() {
  if ('Notification' in window && Notification.permission === 'default') {
    return Notification.requestPermission();
  }
  return Notification.permission;
}
