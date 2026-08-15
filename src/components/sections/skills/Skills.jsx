import SkillsHeader from "./SkillsHeader";
import SkillsGrid from "./SkillsGrid";

function Skills() {
  return (
    <section
      id="skills"
      className="relative overflow-hidden bg-[#050505] py-28"
    >

      <div className="absolute left-0 top-32 h-72 w-72 rounded-full bg-red-500/10 blur-[120px]" />
      <div className="absolute right-0 bottom-20 h-72 w-72 rounded-full bg-red-500/10 blur-[120px]" />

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

      <div className="mx-auto max-w-7xl px-6 lg:px-8">
        <SkillsHeader />
        <SkillsGrid />
      </div>
    </section>
  );
}

export default Skills;