import Navbar from "./components/Navbar";
import Hero from "./components/Hero";
import About from "./components/About";
import Footer from "./components/Footer";

function App() {
  return (
    <>
      <div className="main-container">
        <Navbar />
        <img src="./src/assets/bg-bule.png" className="bg-blue"/>
        <Hero/>
      </div>
      <About/>
      <Footer/>
    </>
  )
}

export default App
