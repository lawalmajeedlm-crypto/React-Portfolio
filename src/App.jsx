import Navbar from "./components/Navbar";
import About from "./components/About";
import Skills from "./components/Skills";
import Projects from "./components/Projects";
import Contact from "./components/Contact";
import { ThemeProvider } from "./context/ThemeContext";

const App = () => (
  <ThemeProvider>
    <div className="min-h-screen bg-gray-50 dark:bg-gray-900 text-gray-900 dark:text-gray-100">
      <Navbar />
      <h1 className="text-center text-3xl font-bold mt-10">
        🚀 Hello, React + Vite is working!
      </h1>
      <About />
      <Skills />
      <Projects />
      <Contact />
    </div>
  </ThemeProvider>
);

export default App;
