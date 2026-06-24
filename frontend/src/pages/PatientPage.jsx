import { useState, useEffect } from 'react';
import { usePatientNotifications, requestBrowserNotifications } from '../hooks/useQueue';
import { unlockCallAlertSound } from '../utils/callAlertSound';
import CalledAlert from '../components/CalledAlert';

export default function PatientPage() {
  const [tokenInput, setTokenInput] = useState('');
  const [activeToken, setActiveToken] = useState(
    () => localStorage.getItem('clinicflow_token') || ''
  );
  const [showAlert, setShowAlert] = useState(false);
  const [notifEnabled, setNotifEnabled] = useState(false);

  const { state, connected, token, position, called, callMessage } =
    usePatientNotifications(activeToken);

  useEffect(() => {
    if (called) setShowAlert(true);
  }, [called]);

  useEffect(() => {
    requestBrowserNotifications().then((perm) => {
      setNotifEnabled(perm === 'granted');
    });
  }, []);

  const handleTrack = (e) => {
    e.preventDefault();
    if (!tokenInput.trim()) return;
    unlockCallAlertSound();
    const num = tokenInput.trim();
    setActiveToken(num);
    localStorage.setItem('clinicflow_token', num);
    setShowAlert(false);
  };

  const handleEnableNotifications = async () => {
    unlockCallAlertSound();
    const perm = await requestBrowserNotifications();
    setNotifEnabled(perm === 'granted');
  };

  const waitingCount = state?.queueLength ?? 0;
  const estimatedWait = position ? Math.max(1, (position - 1) * 8) : null;

  return (
    <div className="max-w-lg mx-auto space-y-6 animate-slide-up">
      <div className="text-center">
        <h1 className="text-3xl font-extrabold text-white">Patient Tracker</h1>
        <p className="text-slate-400 mt-1">Enter your token to track your wait</p>
      </div>

      <form onSubmit={handleTrack} className="glass rounded-2xl p-6 border border-white/10">
        <label className="block text-sm text-slate-400 mb-2">Your Token Number</label>
        <div className="flex gap-2">
          <input
            value={tokenInput}
            onChange={(e) => setTokenInput(e.target.value.replace(/\D/g, ''))}
            placeholder="e.g. 42"
            className="flex-1 px-4 py-3 rounded-xl bg-white/5 border border-white/10 text-white text-2xl font-bold text-center placeholder-slate-500 focus:outline-none focus:border-brand-400"
          />
          <button
            type="submit"
            className="px-6 py-3 rounded-xl bg-gradient-to-r from-brand-500 to-violet-500 font-bold text-white hover:opacity-90"
          >
            Track
          </button>
        </div>
      </form>

      {!notifEnabled && (
        <button
          onClick={handleEnableNotifications}
          className="w-full py-3 rounded-xl glass border border-brand-400/30 text-brand-300 font-semibold hover:bg-brand-500/10 transition-colors"
        >
          🔔 Enable notifications & alert sound when called
        </button>
      )}

      {activeToken && token && (
        <div className="glass rounded-3xl p-8 border border-white/10 text-center">
          <p className="text-sm text-slate-400 uppercase tracking-widest mb-2">Your Token</p>
          <p className="text-7xl font-extrabold gradient-text mb-2">{token.tokenNumber}</p>
          <p className="text-xl font-semibold text-white">{token.patientName}</p>
          {token.visitReason && (
            <p className="text-sm text-slate-400 mt-1">{token.visitReason}</p>
          )}
          {token.priority === 'emergency' && (
            <span className="inline-block mt-2 px-3 py-1 rounded-full text-xs font-bold uppercase bg-red-500/25 text-red-300">
              Emergency priority
            </span>
          )}

          <div
            className={`mt-6 inline-block px-4 py-2 rounded-full text-sm font-bold capitalize ${
              token.status === 'waiting'
                ? 'bg-amber-500/20 text-amber-300'
                : token.status === 'called'
                  ? 'bg-rose-500/20 text-rose-300 animate-pulse'
                  : token.status === 'in_consultation'
                    ? 'bg-brand-500/20 text-brand-300'
                    : 'bg-emerald-500/20 text-emerald-300'
            }`}
          >
            {token.status === 'waiting' && position
              ? `${position - 1} ahead · ${waitingCount} in queue`
              : token.status.replace('_', ' ')}
          </div>

          {token.status === 'waiting' && position && (
            <div className="mt-6 grid grid-cols-2 gap-4">
              <div className="glass rounded-xl p-4">
                <p className="text-3xl font-extrabold text-brand-300">{Math.max(0, position - 1)}</p>
                <p className="text-xs text-slate-400">People ahead</p>
              </div>
              <div className="glass rounded-xl p-4">
                <p className="text-3xl font-extrabold text-violet-300">~{estimatedWait}m</p>
                <p className="text-xs text-slate-400">Est. wait</p>
              </div>
            </div>
          )}

          <p className="text-xs text-slate-500 mt-4">
            {connected ? '🟢 Live updates active' : '🔴 Reconnecting...'}
          </p>
        </div>
      )}

      {activeToken && !token && (
        <div className="glass rounded-2xl p-6 text-center text-slate-400">
          Token #{activeToken} not found. Check the number and try again.
        </div>
      )}

      {showAlert && called && token && (
        <CalledAlert
          tokenNumber={token.tokenNumber}
          patientName={token.patientName}
          message={callMessage || `Token #${token.tokenNumber}, please proceed to the doctor's room`}
          onDismiss={() => setShowAlert(false)}
        />
      )}
    </div>
  );
}
