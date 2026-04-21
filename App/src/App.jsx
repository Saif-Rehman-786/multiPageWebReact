import { BrowserRouter, Routes, Route, Link } from "react-router-dom";
import Home from "./Pages/Home";
import About from "./Pages/About";
import Contact from "./Pages/Contact";
import Service from "./Pages/Service";

function App() {

  return (
    <BrowserRouter>

      {/* 🔹 Navbar start */}
      <nav style={{ display: "flex", gap: "20px", padding: "10px", background: "#eee" }}>

        <Link to="/">Home</Link>
        <Link to="/about">About</Link>
        <Link to="/service">Service</Link>
        <Link to="/contact">Contact</Link>


      </nav>
      {/* 🔹 Navbar end */}


      {/* 🔹 Routes */}
      <Routes>

        <Route path="/" element={<Home />} />
        <Route path="/about" element={<About />} />
        <Route path="/service" element={<Service />} />
        <Route path="/contact" element={<Contact />} />


      </Routes>


    </BrowserRouter>

  );

}

export default App;