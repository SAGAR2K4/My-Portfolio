import Layout from "./components/layout/Layout";
import Navbar from "./components/layout/Navbar";

import Hero from "./components/sections/hero/Hero";
import About from "./components/sections/about/About";
import Skills from "./components/sections/skills/Skills";
import Projects from "./components/sections/project/Projects";
import Journey from "./components/sections/journey/Journey";
import Contact from "./components/sections/contact/Contact";


// function Section({ id, title }) {
//   return (
//     <section
//       id={id}
//       className="flex min-h-screen items-center justify-center"
//     >
//       <h2 className="text-6xl font-bold text-white">{title}</h2>
//     </section>
//   );
// }



function App() {
  return (
    <Layout>
      <Navbar />


      <main>
        <Hero />
        <About />
        <Skills />
        <Projects />
        {/* Services */}
        < Journey />
        <Contact />
        {/* Footer */}
      </main>

    </Layout>
  );
}

export default App;