import { useState } from "react";

const RiskAnalysisUpload = () => {
  const [loading, setLoading] = useState(false);
  const [showReport, setShowReport] = useState(false);

  const handleSubmit = (e) => {
    e.preventDefault();

    setLoading(true);

    // Simulate backend processing delay
    setTimeout(() => {
      setLoading(false);
      setShowReport(true);
    }, 3000);
  };

  return (
    <section id="risk-analysis" className="relative min-h-screen bg-[#F1F5F9] py-20 px-8">

      {/* Blur Background When Loading */}
      <div className={`${loading ? "blur-sm pointer-events-none" : ""}`}>
        <div className="max-w-4xl mx-auto bg-white p-10 rounded-xl shadow-lg">

          <h2 className="text-3xl font-bold text-[#0F172A] mb-6 text-center">
            Get Risk Analysis
          </h2>

          <form onSubmit={handleSubmit} className="space-y-6">

            <div className="grid md:grid-cols-2 gap-6">

              <input
                type="text"
                placeholder="Owner Name"
                required
                className="border border-gray-300 bg-white text-[#0F172A] placeholder-gray-400 p-3 rounded-lg w-full focus:outline-none focus:ring-2 focus:ring-[#2B4DA2]"
              />

              <input
                type="text"
                placeholder="Survey Number"
                required
                className="border border-gray-300 bg-white text-[#0F172A] placeholder-gray-400 p-3 rounded-lg w-full focus:outline-none focus:ring-2 focus:ring-[#2B4DA2]"
              />

              <input
                type="text"
                placeholder="Village"
                required
                className="border border-gray-300 bg-white text-[#0F172A] placeholder-gray-400 p-3 rounded-lg w-full focus:outline-none focus:ring-2 focus:ring-[#2B4DA2]"
              />

              <input
                type="text"
                placeholder="District"
                required
                className="border border-gray-300 bg-white text-[#0F172A] placeholder-gray-400 p-3 rounded-lg w-full focus:outline-none focus:ring-2 focus:ring-[#2B4DA2]"
              />

              <input
                type="text"
                placeholder="State"
                required
                className="border border-gray-300 bg-white text-[#0F172A] placeholder-gray-400 p-3 rounded-lg w-full focus:outline-none focus:ring-2 focus:ring-[#2B4DA2]"
              />

              <input
                type="email"
                placeholder="Email Address"
                required
                className="border border-gray-300 bg-white text-[#0F172A] placeholder-gray-400 p-3 rounded-lg w-full focus:outline-none focus:ring-2 focus:ring-[#2B4DA2]"
              />
            </div>

            <div>
              <label className="block mb-2 text-[#475569] font-medium">
                Upload 7/12 Extract (PDF)
              </label>
              <input
                type="file"
                accept="application/pdf"
                required
                className="border border-gray-300 bg-white text-[#0F172A] placeholder-gray-400 p-3 rounded-lg w-full focus:outline-none focus:ring-2 focus:ring-[#2B4DA2]"
              />
            </div>

            <button
              type="submit"
              className="w-full bg-[#2B4DA2] text-white py-3 rounded-lg hover:bg-[#1E3A8A] transition"
            >
              Check Risk Analysis
            </button>
          </form>
        </div>
      </div>

      {/* Loading Overlay */}
      {loading && (
        <div className="absolute inset-0 flex items-center justify-center bg-black/40">
          <div className="bg-white p-8 rounded-lg shadow-xl text-center">
            <div className="animate-spin rounded-full h-12 w-12 border-b-2 border-[#2B4DA2] mx-auto mb-4"></div>
            <p className="text-[#0F172A] font-medium">
              Generating structured risk report...
            </p>
          </div>
        </div>
      )}

      {/* Mock PDF Report Modal */}
      {showReport && (
        <div className="fixed inset-0 flex items-center justify-center bg-black/50 z-50">
          <div className="bg-white w-[90%] max-w-3xl p-8 rounded-xl shadow-2xl relative">

            <button
              onClick={() => setShowReport(false)}
              className="absolute top-4 right-4 text-gray-500 hover:text-black"
            >
              ✖
            </button>

            <h3 className="text-2xl font-bold text-[#0F172A] mb-4">
              Risk Analysis Report
            </h3>

            <div className="border p-6 rounded-lg bg-gray-50 mb-6">
              <p><strong>Risk Score:</strong> 72 / 100</p>
              <p><strong>Risk Level:</strong> Medium Risk</p>
              <p><strong>Detected Issues:</strong></p>
              <ul className="list-disc ml-6">
                <li>Multiple ownership entries found</li>
                <li>Agricultural land restriction remark</li>
                <li>Pending mutation record update</li>
              </ul>
            </div>

            <button
              onClick={() => alert("Mock PDF Downloaded")}
              className="bg-[#2B4DA2] text-white px-6 py-3 rounded-lg hover:bg-[#1E3A8A] transition"
            >
              Download PDF
            </button>
          </div>
        </div>
      )}

    </section>
  );
};

export default RiskAnalysisUpload;