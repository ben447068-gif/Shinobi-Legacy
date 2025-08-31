import React from "react";
import logo from "./assets/logo.png"; // local logo file

export default function App() {
  return (
    <div className="min-h-screen bg-black text-white flex flex-col items-center justify-center">
      <img src={logo} alt="Shinobi Legacy Logo" className="w-64 h-64 mb-6" />
      <h1 className="text-4xl font-bold">Shinobi Legacy: Bonds of Fire</h1>
      <p className="text-lg mt-2">Experience the journey of Naruto & Boruto offline!</p>
    </div>
  );
}