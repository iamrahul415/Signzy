import React from "react";
import Navbar from "./components/Navbar";
import HeroSection from "./components/HeroSection";
import Form from "./components/Form";

function App() {
  return (
    <div className="min-h-screen bg-blue-500">
      <Navbar />
      <HeroSection />
      <Form />
    </div>
  );
}

export default App;
