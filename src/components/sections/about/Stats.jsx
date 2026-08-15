function Stats() {
  const stats = [
    {
      value: "6+",
      label: "Frontend Technologies",
    },
    {
      value: "5+",
      label: "Projects Built",
    },
    {
      value: "2",
      label: "Learning Paths",
    },
    {
      value: "∞",
      label: "Passion to Learn",
    },
  ];

  return (
    <div className="mt-12 grid grid-cols-2 gap-5">

      {stats.map((stat) => (
        <div
          key={stat.label}
          className="rounded-2xl border border-white/10 bg-zinc-900 p-6 text-center transition-all duration-300 hover:-translate-y-2 hover:border-red-500 hover:shadow-[0_0_25px_rgba(239,68,68,0.2)]"
        >
          <h3 className="text-3xl font-bold text-red-500">
            {stat.value}
          </h3>

          <p className="mt-2 text-sm text-zinc-400">
            {stat.label}
          </p>
        </div>
      ))}

    </div>
  );
}

export default Stats;