import JourneyHeader from "./JourneyHeader";
import Timeline from "./Timeline";

function Journey() {
  return (
    <section
      id="journey"
      className="relative overflow-hidden bg-[#050505] py-28"
    >
      {/* Background Glow */}
      <div className="absolute left-0 top-32 h-72 w-72 rounded-full bg-red-500/10 blur-[120px]" />
      <div className="absolute bottom-20 right-0 h-72 w-72 rounded-full bg-red-500/10 blur-[120px]" />

      {/* Pattern */}
      <div
        className="
          pointer-events-none
          absolute
          inset-0
          opacity-[0.03]
          bg-[radial-gradient(#ffffff_1px,transparent_1px)]
          bg-size-[32px_32px]
        "
      />

      <div className="relative z-10 mx-auto max-w-5xl px-6 lg:px-8">
        <JourneyHeader />
        <Timeline />
      </div>
    </section>
  );
}

export default Journey;