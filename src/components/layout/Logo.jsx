function Logo() {
  return (
    <div className="flex items-center gap-3 cursor-pointer select-none">
      {/* Placeholder */}
      <div className="flex h-11 w-11 items-center justify-center rounded-xl border border-red-500/30 bg-zinc-900 text-lg font-bold text-red-500 transition-all duration-300 hover:shadow-[0_0_25px_rgba(239,68,68,0.4)]">
        SS
      </div>

      <div className="hidden sm:flex flex-col leading-none">
        <span className="text-lg font-semibold tracking-wide text-white">
          Sagar
        </span>

        <span className="text-xs uppercase tracking-[0.35em] text-zinc-400">
          Sondge
        </span>
      </div>
    </div>
  );
}

export default Logo;