import React from "react";

function Hero() {

  const scrollToSection = (id) => {
    const element = document.getElementById(id);
    if (element) {
      element.scrollIntoView({ behavior: "smooth" });
    }
  };

  return (
    <section id="home" className="relative min-h-screen bg-[#F8FAFC] overflow-hidden">

      {/* ================= NAVBAR ================= */}
      <nav className="w-full px-10 py-5 flex justify-between items-center bg-white shadow-sm fixed top-0 left-0 z-50">
        
        {/* Logo */}
        <div 
          className="text-2xl font-bold text-[#1E293B] cursor-pointer"
          onClick={() => scrollToSection("home")}
        >
          PropIntel
        </div>

        {/* Navigation Links */}
        <div className="hidden lg:flex gap-8 text-slate-600 font-medium">
          <button onClick={() => scrollToSection("how-it-works")} className="hover:text-blue-600 transition">
            How It Works
          </button>
          <button onClick={() => scrollToSection("common-risks")} className="hover:text-blue-600 transition">
            Common Risks
          </button>
          <button onClick={() => scrollToSection("documents")} className="hover:text-blue-600 transition">
            Documents
          </button>
          <button onClick={() => scrollToSection("services")} className="hover:text-blue-600 transition">
            Our Services
          </button>
          <button 
            onClick={() => scrollToSection("risk-analysis")} 
            className="bg-[#2B458D] text-white px-5 py-2 rounded-lg hover:bg-blue-800 transition"
          >
            Get Risk Analysis
          </button>
        </div>

        {/* Profile */}
        <div 
          className="w-10 h-10 rounded-full bg-[#2B458D] text-white flex items-center justify-center cursor-pointer hover:scale-105 transition"
          onClick={() => scrollToSection("profile")}
        >
          👤
        </div>

      </nav>

      {/* ================= HERO CONTENT ================= */}
      <div className="max-w-7xl mx-auto px-10 pt-32 pb-20 grid grid-cols-1 lg:grid-cols-2 gap-16 items-center">

        {/* Left Side */}
        <div className="space-y-6">
          <h1 className="text-5xl lg:text-6xl font-serif text-slate-900 leading-[1.1]">
            Structured{" "}
            <span className="text-blue-600 italic">Land Risk</span>{" "}
            Intelligence System
          </h1>

          <p className="text-lg text-slate-500 max-w-xl leading-relaxed">
            Upload your 7/12 extract and receive an intelligent legal risk
            analysis report with structured scoring, detected issues, and
            professional documentation — built for Indian land buyers.
          </p>

          <button
            onClick={() => scrollToSection("risk-analysis")}
            className="bg-[#2B458D] text-white px-8 py-4 rounded-lg font-semibold text-lg shadow-lg hover:bg-blue-800 transition-all"
          >
            Get Risk Analysis
          </button>
        </div>

        {/* Right Side Image */}
        <div className="flex justify-center">
          <img
            src="/PropIntel.png"
            alt="Property Risk Analysis"
            className="w-[600px] max-w-full drop-shadow-2xl"
          />
        </div>
      </div>

    </section>
  );
}

export default Hero;