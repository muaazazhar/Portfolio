import Navbar from "./Components/Shared/Navbar/Navbar";
import Header from "./Components/Header/Header";
import Projects from "./Components/Projects/Projects";
import Experience from "./Components/Experience/Experience";
import Skills from "./Components/Skils/Skills";
import About from "./Components/About/About";
import Contact from "./Components/Contact/Contact";
import Footer from "./Components/Footer/Footer";

function App() {
  return (
    <>
      <a href="#main-content" className="skip-link">
        Skip to main content
      </a>
      <Navbar />
      <main id="main-content">
        <Header />
        <Projects />
        <Experience />
        <Skills />
        <About />
        <Contact />
      </main>
      <Footer />
    </>
  );
}

export default App;
