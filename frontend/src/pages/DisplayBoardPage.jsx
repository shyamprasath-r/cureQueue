import { useQueue } from '../hooks/useQueue';

export default function DisplayBoardPage() {
  const { state } = useQueue();
  const current = state?.currentPatient;
  const waiting = state?.waitingQueue?.slice(0, 8) ?? [];

  return (
    <div className="min-h-[80vh] animate-slide-up">
      <div className="text-center mb-8">
        <h1 className="text-2xl font-bold text-slate-400 uppercase tracking-[0.3em]">
          ClinicFlow
        </h1>
        <p className="text-slate-500 text-sm mt-1">Waiting Room Display</p>
      </div>

      <div className="grid lg:grid-cols-2 gap-8">
        <div
          className={`glass rounded-3xl p-10 border-2 text-center ${
            current?.priority === 'emergency'
              ? 'border-red-500/50 animate-glow'
              : 'border-brand-400/30'
          }`}
        >
          <p className="text-brand-300 font-bold uppercase tracking-widest text-lg mb-6">
            Now Serving
          </p>

          {current ? (
            <>
              <div className="text-[8rem] sm:text-[10rem] font-extrabold leading-none gradient-text animate-glow">
                {current.tokenNumber}
              </div>
              <p className="text-3xl font-bold text-white mt-4">{current.patientName}</p>
              {current.priority === 'emergency' && (
                <p className="text-red-400 font-bold uppercase tracking-widest mt-2">Emergency</p>
              )}
              {current.visitReason && (
                <p className="text-slate-300 mt-2 text-lg">{current.visitReason}</p>
              )}
              <p className="text-brand-300 mt-2 text-lg capitalize">
                {current.status === 'called'
                  ? 'Please proceed to doctor\'s room'
                  : 'In consultation'}
              </p>
            </>
          ) : (
            <div className="py-16">
              <p className="text-6xl text-slate-600 font-extrabold">—</p>
              <p className="text-slate-500 mt-4 text-xl">Waiting for next patient</p>
            </div>
          )}
        </div>

        <div className="glass rounded-3xl p-8 border border-white/10">
          <div className="flex items-center justify-between mb-6">
            <p className="text-violet-300 font-bold uppercase tracking-widest">Up Next</p>
            <span className="px-4 py-1.5 rounded-full bg-amber-500/20 text-amber-300 font-bold text-lg">
              {state?.queueLength ?? 0} waiting
            </span>
          </div>

          {waiting.length ? (
            <div className="grid grid-cols-2 sm:grid-cols-4 gap-4">
              {waiting.map((t) => (
                <div
                  key={t.id}
                  className={`rounded-2xl p-4 text-center border ${
                    t.priority === 'emergency'
                      ? 'bg-red-500/10 border-red-500/40'
                      : 'bg-white/5 border-white/10'
                  }`}
                >
                  <p className="text-4xl font-extrabold text-white">{t.tokenNumber}</p>
                  <p className="text-xs text-slate-400 mt-1 truncate">{t.patientName}</p>
                  {t.priority === 'emergency' && (
                    <p className="text-[10px] text-red-400 font-bold uppercase mt-1">Emergency</p>
                  )}
                </div>
              ))}
            </div>
          ) : (
            <div className="text-center py-16 text-slate-500">
              <p className="text-5xl mb-4">✨</p>
              <p>No one waiting</p>
            </div>
          )}
        </div>
      </div>

      <div className="mt-8 glass rounded-2xl p-4 flex flex-wrap justify-center gap-8 text-center">
        <div>
          <p className="text-2xl font-extrabold text-emerald-400">
            {state?.stats?.totalServedToday ?? 0}
          </p>
          <p className="text-xs text-slate-500">Served today</p>
        </div>
        <div>
          <p className="text-2xl font-extrabold text-red-400">
            {state?.emergencyCount ?? 0}
          </p>
          <p className="text-xs text-slate-500">Emergency waiting</p>
        </div>
        <div>
          <p className="text-2xl font-extrabold text-brand-400">
            {state?.nextTokenNumber ?? 1}
          </p>
          <p className="text-xs text-slate-500">Next token #</p>
        </div>
      </div>
    </div>
  );
}
