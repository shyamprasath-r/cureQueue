const statusStyles = {
  waiting: 'bg-amber-500/20 text-amber-300 border-amber-500/30',
  called: 'bg-rose-500/20 text-rose-300 border-rose-500/30 animate-pulse',
  in_consultation: 'bg-brand-500/20 text-brand-300 border-brand-500/30',
  completed: 'bg-slate-500/20 text-slate-400 border-slate-500/30',
};

const statusLabels = {
  waiting: 'Waiting',
  called: 'Called',
  in_consultation: 'With Doctor',
  completed: 'Done',
};

function sortForDisplay(tokens) {
  return [...tokens].sort((a, b) => {
    if (a.status === 'waiting' && b.status === 'waiting') {
      const aEmergency = a.priority === 'emergency';
      const bEmergency = b.priority === 'emergency';
      if (aEmergency && !bEmergency) return -1;
      if (!aEmergency && bEmergency) return 1;
    }
    return a.tokenNumber - b.tokenNumber;
  });
}

export default function QueueList({ tokens, showActions, onCall, onComplete }) {
  const active = sortForDisplay(tokens?.filter((t) => t.status !== 'completed') ?? []);

  if (!active.length) {
    return (
      <div className="glass rounded-2xl p-8 text-center text-slate-400">
        <p className="text-4xl mb-2">🎉</p>
        <p>No patients in queue right now</p>
      </div>
    );
  }

  return (
    <div className="space-y-2">
      {active.map((token) => {
        const isEmergency = token.priority === 'emergency';

        return (
          <div
            key={token.id}
            className={`glass rounded-xl p-4 flex flex-wrap items-center gap-3 justify-between border transition-colors ${
              isEmergency && token.status === 'waiting'
                ? 'border-red-500/50 bg-red-500/5'
                : 'border-white/5 hover:border-white/10'
            }`}
          >
            <div className="flex items-center gap-4 min-w-0 flex-1">
              <div
                className={`w-14 h-14 shrink-0 rounded-xl flex items-center justify-center font-extrabold text-xl text-white shadow-lg ${
                  isEmergency
                    ? 'bg-gradient-to-br from-red-500 to-orange-500'
                    : 'bg-gradient-to-br from-brand-400 to-violet-500'
                }`}
              >
                {token.tokenNumber}
              </div>
              <div className="min-w-0">
                <div className="flex flex-wrap items-center gap-2">
                  <p className="font-semibold text-white">{token.patientName}</p>
                  {isEmergency && (
                    <span className="px-2 py-0.5 rounded-full text-[10px] font-bold uppercase bg-red-500/25 text-red-300 border border-red-500/40">
                      Emergency
                    </span>
                  )}
                </div>
                {token.visitReason && (
                  <p className="text-sm text-slate-300 mt-0.5 truncate">{token.visitReason}</p>
                )}
                <p className="text-xs text-slate-500 mt-0.5">
                  {new Date(token.createdAt).toLocaleTimeString()}
                </p>
              </div>
            </div>

            <div className="flex items-center gap-2 shrink-0">
              <span
                className={`px-3 py-1 rounded-full text-xs font-semibold border ${statusStyles[token.status]}`}
              >
                {statusLabels[token.status]}
              </span>

              {showActions && token.status === 'waiting' && onCall && (
                <button
                  onClick={() => onCall(token.tokenNumber)}
                  className="px-3 py-1.5 rounded-lg bg-rose-500 hover:bg-rose-400 text-white text-sm font-semibold transition-colors"
                >
                  Call
                </button>
              )}

              {showActions && token.status === 'called' && onComplete && (
                <button
                  onClick={() => onComplete(token.tokenNumber)}
                  className="px-3 py-1.5 rounded-lg bg-brand-500 hover:bg-brand-400 text-white text-sm font-semibold transition-colors"
                >
                  Start
                </button>
              )}

              {showActions && token.status === 'in_consultation' && onComplete && (
                <button
                  onClick={() => onComplete(token.tokenNumber)}
                  className="px-3 py-1.5 rounded-lg bg-emerald-500 hover:bg-emerald-400 text-white text-sm font-semibold transition-colors"
                >
                  Complete
                </button>
              )}
            </div>
          </div>
        );
      })}
    </div>
  );
}
