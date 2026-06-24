import { useState } from 'react';
import { useQueue } from '../hooks/useQueue';
import { queueApi } from '../services/api';
import { unlockCallAlertSound } from '../utils/callAlertSound';
import StatCard from '../components/StatCard';
import QueueList from '../components/QueueList';

const VISIT_REASONS = [
  'General check-up',
  'Fever / cold / cough',
  'Follow-up visit',
  'Blood pressure / diabetes',
  'Pain or injury',
  'Skin / allergy',
  'Other',
];

export default function ReceptionPage() {
  const { state, connected } = useQueue();
  const [name, setName] = useState('');
  const [phone, setPhone] = useState('');
  const [visitReason, setVisitReason] = useState('');
  const [customReason, setCustomReason] = useState('');
  const [priority, setPriority] = useState('normal');
  const [loading, setLoading] = useState(false);
  const [lastToken, setLastToken] = useState(null);
  const [error, setError] = useState('');

  const resolvedReason =
    visitReason === 'Other' ? customReason.trim() : visitReason;

  const handleAdd = async (e) => {
    e.preventDefault();
    if (!name.trim() || !resolvedReason) return;
    unlockCallAlertSound();
    setLoading(true);
    setError('');
    try {
      const token = await queueApi.addToken({
        patientName: name,
        phone,
        visitReason: resolvedReason,
        priority,
      });
      setLastToken(token);
      setName('');
      setPhone('');
      setVisitReason('');
      setCustomReason('');
      setPriority('normal');
    } catch (err) {
      setError(err.message);
    } finally {
      setLoading(false);
    }
  };

  const handleCallNext = async () => {
    unlockCallAlertSound();
    try {
      await queueApi.callNext();
    } catch (err) {
      setError(err.message);
    }
  };

  const handleCall = async (tokenNumber) => {
    unlockCallAlertSound();
    try {
      await queueApi.callToken(tokenNumber);
    } catch (err) {
      setError(err.message);
    }
  };

  const handleStart = async (tokenNumber) => {
    try {
      await queueApi.startConsultation(tokenNumber);
    } catch (err) {
      setError(err.message);
    }
  };

  const handleComplete = async (tokenNumber) => {
    try {
      await queueApi.completeConsultation(tokenNumber);
    } catch (err) {
      setError(err.message);
    }
  };

  return (
    <div className="space-y-6 animate-slide-up">
      <div>
        <h1 className="text-3xl font-extrabold text-white">Reception Desk</h1>
        <p className="text-slate-400 mt-1">Register patients and manage the live queue</p>
      </div>

      <div className="grid sm:grid-cols-2 lg:grid-cols-4 gap-4">
        <StatCard label="In Queue" value={state?.queueLength ?? 0} icon="👥" accent="brand" />
        <StatCard
          label="Emergency Waiting"
          value={state?.emergencyCount ?? 0}
          icon="🚨"
          accent="rose"
        />
        <StatCard
          label="Served Today"
          value={state?.stats?.totalServedToday ?? 0}
          icon="✅"
          accent="violet"
        />
        <StatCard
          label="Currently Called"
          value={
            state?.currentPatient
              ? `#${state.currentPatient.tokenNumber}`
              : '—'
          }
          icon="📢"
          accent="amber"
        />
      </div>

      <div className="grid lg:grid-cols-3 gap-6">
        <div className="lg:col-span-1 space-y-4">
          <form onSubmit={handleAdd} className="glass rounded-2xl p-6 border border-white/10">
            <h2 className="font-bold text-white mb-4">Issue New Token</h2>

            <label className="block text-sm text-slate-400 mb-1">Patient Name *</label>
            <input
              value={name}
              onChange={(e) => setName(e.target.value)}
              placeholder="Enter patient name"
              className="w-full px-4 py-3 rounded-xl bg-white/5 border border-white/10 text-white placeholder-slate-500 focus:outline-none focus:border-brand-400 mb-3"
            />

            <label className="block text-sm text-slate-400 mb-1">Reason for Visit *</label>
            <select
              value={visitReason}
              onChange={(e) => setVisitReason(e.target.value)}
              className="w-full px-4 py-3 rounded-xl bg-white/5 border border-white/10 text-white focus:outline-none focus:border-brand-400 mb-3"
            >
              <option value="" className="bg-slate-900">Select reason...</option>
              {VISIT_REASONS.map((r) => (
                <option key={r} value={r} className="bg-slate-900">{r}</option>
              ))}
            </select>

            {visitReason === 'Other' && (
              <input
                value={customReason}
                onChange={(e) => setCustomReason(e.target.value)}
                placeholder="Describe the reason"
                className="w-full px-4 py-3 rounded-xl bg-white/5 border border-white/10 text-white placeholder-slate-500 focus:outline-none focus:border-brand-400 mb-3"
              />
            )}

            <label className="block text-sm text-slate-400 mb-1">Phone (optional)</label>
            <input
              value={phone}
              onChange={(e) => setPhone(e.target.value)}
              placeholder="+91 ..."
              className="w-full px-4 py-3 rounded-xl bg-white/5 border border-white/10 text-white placeholder-slate-500 focus:outline-none focus:border-brand-400 mb-4"
            />

            <label className="block text-sm text-slate-400 mb-2">Priority</label>
            <div className="grid grid-cols-2 gap-2 mb-4">
              <button
                type="button"
                onClick={() => setPriority('normal')}
                className={`py-2.5 rounded-xl text-sm font-semibold border transition-colors ${
                  priority === 'normal'
                    ? 'bg-brand-500/20 border-brand-400 text-brand-300'
                    : 'border-white/10 text-slate-400 hover:border-white/20'
                }`}
              >
                Normal
              </button>
              <button
                type="button"
                onClick={() => setPriority('emergency')}
                className={`py-2.5 rounded-xl text-sm font-semibold border transition-colors ${
                  priority === 'emergency'
                    ? 'bg-red-500/25 border-red-400 text-red-300'
                    : 'border-white/10 text-slate-400 hover:border-white/20'
                }`}
              >
                🚨 Emergency
              </button>
            </div>

            {error && <p className="text-rose-400 text-sm mb-3">{error}</p>}

            <button
              type="submit"
              disabled={loading || !name.trim() || !resolvedReason}
              className="w-full py-3 rounded-xl bg-gradient-to-r from-brand-500 to-violet-500 font-bold text-white disabled:opacity-50 hover:opacity-90 transition-opacity"
            >
              {loading ? 'Adding...' : '+ Add to Queue'}
            </button>
          </form>

          {lastToken && (
            <div
              className={`glass rounded-2xl p-6 border-2 text-center animate-glow ${
                lastToken.priority === 'emergency'
                  ? 'border-red-400/50'
                  : 'border-brand-400/40'
              }`}
            >
              <p className="text-sm text-brand-300 font-semibold mb-2">Token Issued</p>
              <p className="text-6xl font-extrabold gradient-text">{lastToken.tokenNumber}</p>
              <p className="text-white font-semibold mt-2">{lastToken.patientName}</p>
              <p className="text-sm text-slate-300 mt-1">{lastToken.visitReason}</p>
              {lastToken.priority === 'emergency' && (
                <p className="text-red-300 text-xs font-bold uppercase mt-2">Emergency priority</p>
              )}
              <p className="text-xs text-slate-400 mt-2">Share this number with the patient</p>
            </div>
          )}

          <button
            onClick={handleCallNext}
            disabled={!state?.queueLength}
            className="w-full py-4 rounded-2xl bg-gradient-to-r from-rose-500 to-pink-500 font-extrabold text-lg text-white disabled:opacity-40 hover:opacity-90 transition-opacity shadow-lg shadow-rose-500/20"
          >
            📢 Call Next Patient
            {(state?.emergencyCount ?? 0) > 0 && (
              <span className="block text-sm font-normal mt-0.5 opacity-90">
                (Emergency patients called first)
              </span>
            )}
          </button>
        </div>

        <div className="lg:col-span-2">
          <div className="flex items-center justify-between mb-4">
            <h2 className="font-bold text-white text-lg">Live Queue</h2>
            <span
              className={`text-xs px-2 py-1 rounded-full ${connected ? 'bg-emerald-500/20 text-emerald-300' : 'bg-red-500/20 text-red-300'}`}
            >
              {connected ? 'Updating live' : 'Reconnecting...'}
            </span>
          </div>
          <QueueList
            tokens={state?.tokens}
            showActions
            onCall={handleCall}
            onComplete={(n) => {
              const token = state?.tokens?.find((t) => t.tokenNumber === n);
              if (token?.status === 'called') handleStart(n);
              else handleComplete(n);
            }}
          />
        </div>
      </div>
    </div>
  );
}
