import AboutContent from "./AboutContent";
import AboutImage from "./AboutImage";

function About() {
  return (
    <section
      id="about"
      className="bg-[#050505] py-28"
    >
      <div className="mx-auto flex max-w-7xl flex-col items-center gap-16 px-6 lg:flex-row lg:gap-20">

        <AboutImage />

        <AboutContent />

      </div>
    </section>
  );
}

export default About;