export default function StatCard({ label, value, icon, accent = 'brand' }) {
  const accents = {
    brand: 'from-brand-500/20 to-brand-600/5 border-brand-500/30 text-brand-300',
    violet: 'from-violet-500/20 to-violet-600/5 border-violet-500/30 text-violet-300',
    rose: 'from-rose-500/20 to-rose-600/5 border-rose-500/30 text-rose-300',
    amber: 'from-amber-500/20 to-amber-600/5 border-amber-500/30 text-amber-300',
  };

  return (
    <div
      className={`glass rounded-2xl p-5 border bg-gradient-to-br ${accents[accent]} animate-slide-up`}
    >
      <div className="flex items-start justify-between">
        <div>
          <p className="text-sm text-slate-400 font-medium">{label}</p>
          <p className="text-3xl font-extrabold mt-1 text-white">{value ?? '—'}</p>
        </div>
        <span className="text-2xl">{icon}</span>
      </div>
    </div>
  );
}
