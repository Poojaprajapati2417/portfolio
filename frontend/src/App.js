import Navbar from "./components/Navbar";
import Hero from "./components/Hero";
import AboutMe from "./components/AboutMe";
import Skills from "./components/Skills";
import Projects from "./components/Projects";
import Contact from "./components/Contact";
import Footer from "./components/Footer";
import Experience from "./components/Experience";

function App() {
  return (
    <>
      <Navbar />
      <main className="text-gray-400 bg-gray-900 body-font ">

        <Hero />
        <AboutMe />
        <Experience />

        <Projects />
        <Skills />
        <Contact />
      </main>
    </>
  );
}

export default App;
