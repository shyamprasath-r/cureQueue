import { useQueue } from '../hooks/useQueue';
import { queueApi } from '../services/api';
import StatCard from '../components/StatCard';
import QueueList from '../components/QueueList';

export default function DoctorPage() {
  const { state, connected } = useQueue();
  const current = state?.currentPatient;

  const handleStart = async (tokenNumber) => {
    try {
      await queueApi.startConsultation(tokenNumber);
    } catch (err) {
      alert(err.message);
    }
  };

  const handleComplete = async (tokenNumber) => {
    try {
      await queueApi.completeConsultation(tokenNumber);
    } catch (err) {
      alert(err.message);
    }
  };

  return (
    <div className="space-y-6 animate-slide-up">
      <div>
        <h1 className="text-3xl font-extrabold text-white">Doctor Dashboard</h1>
        <p className="text-slate-400 mt-1">Your clinic queue at a glance</p>
      </div>

      <div className="grid sm:grid-cols-2 lg:grid-cols-4 gap-4">
        <StatCard label="Waiting" value={state?.queueLength ?? 0} icon="⏳" accent="amber" />
        <StatCard
          label="In Consultation"
          value={state?.inConsultation?.length ?? 0}
          icon="🩺"
          accent="brand"
        />
        <StatCard
          label="Served Today"
          value={state?.stats?.totalServedToday ?? 0}
          icon="📊"
          accent="violet"
        />
        <StatCard
          label="Emergency"
          value={state?.emergencyCount ?? 0}
          icon="🚨"
          accent="rose"
        />
      </div>

      <div className="grid lg:grid-cols-2 gap-6">
        <div
          className={`glass rounded-3xl p-8 border-2 text-center ${
            current ? 'border-brand-400/50 animate-glow' : 'border-white/10'
          }`}
        >
          <p className="text-sm font-semibold text-brand-300 uppercase tracking-widest mb-4">
            Now Serving
          </p>

          {current ? (
            <>
              <div className="w-32 h-32 mx-auto rounded-full bg-gradient-to-br from-brand-400 to-violet-500 flex items-center justify-center text-5xl font-extrabold text-white mb-4 animate-float">
                {current.tokenNumber}
              </div>
              <h2 className="text-2xl font-bold text-white">{current.patientName}</h2>
              {current.priority === 'emergency' && (
                <span className="inline-block mt-2 px-3 py-1 rounded-full text-xs font-bold uppercase bg-red-500/25 text-red-300 border border-red-500/40">
                  Emergency
                </span>
              )}
              {current.visitReason && (
                <p className="text-slate-300 mt-2 text-sm">{current.visitReason}</p>
              )}
              <p className="text-slate-400 mt-1 capitalize">{current.status.replace('_', ' ')}</p>

              <div className="flex gap-3 mt-6 justify-center">
                {current.status === 'called' && (
                  <button
                    onClick={() => handleStart(current.tokenNumber)}
                    className="px-6 py-2.5 rounded-xl bg-brand-500 hover:bg-brand-400 font-semibold text-white transition-colors"
                  >
                    Start Consultation
                  </button>
                )}
                {current.status === 'in_consultation' && (
                  <button
                    onClick={() => handleComplete(current.tokenNumber)}
                    className="px-6 py-2.5 rounded-xl bg-emerald-500 hover:bg-emerald-400 font-semibold text-white transition-colors"
                  >
                    Complete & Next
                  </button>
                )}
              </div>
            </>
          ) : (
            <div className="py-8">
              <p className="text-6xl mb-4">☕</p>
              <p className="text-slate-400">No patient called yet</p>
            </div>
          )}
        </div>

        <div>
          <h2 className="font-bold text-white text-lg mb-4">Upcoming Queue</h2>
          <QueueList
            tokens={state?.waitingQueue}
            showActions={false}
          />
        </div>
      </div>
    </div>
  );
}
