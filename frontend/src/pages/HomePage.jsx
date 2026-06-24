import { Link } from 'react-router-dom';

const roles = [
  {
    to: '/reception',
    title: 'Reception Desk',
    desc: 'Register patients, issue tokens, and call the next person in queue.',
    icon: '📋',
    gradient: 'from-brand-500 to-teal-600',
  },
  {
    to: '/doctor',
    title: 'Doctor Dashboard',
    desc: 'See who is waiting, current patient, and queue stats at a glance.',
    icon: '👨‍⚕️',
    gradient: 'from-violet-500 to-purple-600',
  },
  {
    to: '/patient',
    title: 'Patient Tracker',
    desc: 'Track your token number and get notified when the doctor is ready.',
    icon: '📱',
    gradient: 'from-rose-500 to-pink-600',
  },
  {
    to: '/display',
    title: 'Waiting Room Display',
    desc: 'Large-screen board showing now serving and upcoming tokens.',
    icon: '📺',
    gradient: 'from-amber-500 to-orange-600',
  },
];

export default function HomePage() {
  return (
    <div className="animate-slide-up">
      <section className="text-center mb-12 pt-4">
        <p className="text-brand-400 font-semibold text-sm uppercase tracking-widest mb-3">
          Smart Clinic Queue
        </p>
        <h1 className="text-4xl sm:text-5xl font-extrabold mb-4">
          No more paper tokens.
          <br />
          <span className="gradient-text">Real-time visibility.</span>
        </h1>
        <p className="text-slate-400 max-w-2xl mx-auto text-lg">
          Replace shouting and paper slips with live queue updates. Patients know exactly when
          they&apos;ll be called — doctors get a dashboard — reception stays in control.
        </p>
      </section>

      <div className="grid sm:grid-cols-2 gap-4 mb-12">
        {roles.map((role) => (
          <Link
            key={role.to}
            to={role.to}
            className="group glass rounded-2xl p-6 border border-white/5 hover:border-white/20 transition-all hover:-translate-y-1"
          >
            <div
              className={`w-14 h-14 rounded-2xl bg-gradient-to-br ${role.gradient} flex items-center justify-center text-2xl mb-4 group-hover:scale-110 transition-transform`}
            >
              {role.icon}
            </div>
            <h2 className="text-xl font-bold text-white mb-2">{role.title}</h2>
            <p className="text-slate-400 text-sm leading-relaxed">{role.desc}</p>
          </Link>
        ))}
      </div>

      <div className="glass rounded-2xl p-6 border border-white/5">
        <h3 className="font-bold text-white mb-4">The Problem We Solve</h3>
        <div className="grid sm:grid-cols-3 gap-4 text-center">
          <div>
            <p className="text-3xl font-extrabold text-rose-400">76%</p>
            <p className="text-sm text-slate-400">of Indian clinics still use paper tokens</p>
          </div>
          <div>
            <p className="text-3xl font-extrabold text-amber-400">2–3 hrs</p>
            <p className="text-sm text-slate-400">average wait with zero visibility</p>
          </div>
          <div>
            <p className="text-3xl font-extrabold text-brand-400">Live</p>
            <p className="text-sm text-slate-400">queue updates & instant notifications</p>
          </div>
        </div>
      </div>
    </div>
  );
}
