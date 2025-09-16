import "./App.css";
import Contact from "./components/Contact";
import NavBar from "./components/NavBar";
import Projects from "./components/Projects";

function App() {
  return (
    <div className="min-h-screen bg-gray-700 flex flex-col gap-8">
      <NavBar/>
      <Projects/>
      <Contact/>
      
    </div>
  );
}

export default App;
