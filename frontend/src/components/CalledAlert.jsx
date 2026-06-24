export default function CalledAlert({ message, tokenNumber, patientName, onDismiss }) {
  return (
    <div className="fixed inset-0 z-[100] flex items-center justify-center p-4 bg-black/70 backdrop-blur-sm">
      <div className="relative max-w-md w-full animate-slide-up">
        <div className="absolute inset-0 rounded-3xl bg-gradient-to-r from-brand-400 via-violet-500 to-accent-400 animate-glow opacity-50 blur-xl" />
        <div className="relative glass rounded-3xl p-8 text-center border-2 border-brand-400/50">
          <div className="relative inline-flex mb-4">
            <span className="absolute inset-0 rounded-full bg-brand-400/30 animate-ping" />
            <div className="relative w-24 h-24 rounded-full bg-gradient-to-br from-brand-400 to-violet-500 flex items-center justify-center text-4xl font-extrabold text-white">
              {tokenNumber}
            </div>
          </div>

          <h2 className="text-2xl font-extrabold text-white mb-2">It&apos;s Your Turn!</h2>
          <p className="text-brand-200 font-semibold text-lg mb-1">{patientName}</p>
          <p className="text-slate-300 mb-6">{message}</p>

          <p className="text-sm text-slate-400 mb-4">
            Please proceed to the doctor&apos;s room immediately
          </p>

          {onDismiss && (
            <button
              onClick={onDismiss}
              className="w-full py-3 rounded-xl bg-gradient-to-r from-brand-500 to-violet-500 font-bold text-white hover:opacity-90 transition-opacity"
            >
              Got it!
            </button>
          )}
        </div>
      </div>
    </div>
  );
}
