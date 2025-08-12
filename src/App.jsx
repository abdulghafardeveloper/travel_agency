import Navbar from "./Components/Navbar";
import Footer from "./Components/Footer";
import Home from "./Pages/Home";

export default function App() {
  return (
    <div>
      <Navbar />
      <div className="pt-[72px]"> 
        <Home />
      </div>
      <Footer />
    </div>
  );
}
