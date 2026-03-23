import React, { useState } from "react";

function DemoForm({ onClose }) {
  // Sample PDFs (keep in public folder)
  const FIRST_DOC_URL = "/Satbara.pdf";   // 7/12 Document
  const SECOND_DOC_URL = "/PropJunction_Risk_Report_Gat_254.pdf";  // Report Document (same for now)

  const [showModal, setShowModal] = useState(false);

  // First Button Click
  const handleSubmit = (e) => {
    e.preventDefault();
    setShowModal(true);
  };

  // Second Button Click
  const handleGenerateReport = () => {
    window.open(SECOND_DOC_URL, "_blank");
  };

  return (
    <>
      {/* MAIN FORM */}
      <div className="bg-white p-8 rounded-2xl shadow-xl border border-slate-100 animate-in fade-in slide-in-from-left-4 duration-500">
        <h3 className="text-2xl font-bold text-slate-900 mb-2">
          Demo Assessment
        </h3>

        <p className="text-slate-500 text-sm mb-6">
          Enter details to view the analyzed 7/12 document.
        </p>

        <form onSubmit={handleSubmit} className="space-y-4">

          {/* 7/12 NO */}
          <div>
            <label className="block text-[10px] font-bold text-slate-400 uppercase mb-1">
              7/12 No:
            </label>

            <input
              required
              type="text"
              placeholder="e.g. 45/2"
              className="w-full p-3 bg-slate-50 border border-slate-200 rounded-lg text-sm outline-none focus:ring-1 focus:ring-blue-500"
            />
          </div>

          {/* VILLAGE */}
          <div>
            <label className="block text-[10px] font-bold text-slate-400 uppercase mb-1">
              Village / Tehsil
            </label>

            <input
              required
              type="text"
              placeholder="Village Name"
              className="w-full p-3 bg-slate-50 border border-slate-200 rounded-lg text-sm outline-none focus:ring-1 focus:ring-blue-500"
            />
          </div>

          {/* SUBMIT */}
          <button
            type="submit"
            className="w-full bg-[#2B458D] text-white py-3 rounded-lg font-bold shadow-md hover:bg-blue-800 transition-all mt-2"
          >
            Generate & View Document →
          </button>

          {/* CANCEL */}
          <button
            type="button"
            onClick={onClose}
            className="w-full text-slate-400 text-[10px] font-bold uppercase tracking-widest text-center mt-2"
          >
            Cancel
          </button>
        </form>
      </div>

      {/* ================= MODAL ================= */}

      {showModal && (
        <div className="fixed inset-0 bg-black/60 flex items-center justify-center z-50">

          <div className="bg-white w-[90%] max-w-4xl h-[85%] rounded-xl shadow-lg flex flex-col">

            {/* HEADER */}
            <div className="flex justify-between items-center p-4 border-b">
              <h4 className="font-bold text-lg text-slate-800">
                7/12 Document Preview
              </h4>

              <button
                onClick={() => setShowModal(false)}
                className="text-red-500 font-bold text-xl"
              >
                ✕
              </button>
            </div>

            {/* PDF VIEWER */}
            <div className="flex-1 overflow-auto p-2">

              <iframe
                src={FIRST_DOC_URL}
                title="7/12 Document"
                className="w-full h-full border rounded"
              />

            </div>

            {/* FOOTER */}
            <div className="p-4 border-t flex justify-center">

              <button
                onClick={handleGenerateReport}
                className="bg-[#2B458D] text-white px-6 py-2 rounded-lg font-semibold hover:bg-blue-800 transition"
              >
                Generate Report →
              </button>

            </div>

          </div>
        </div>
      )}
    </>
  );
}

export default DemoForm;

// import React from 'react';

// function DemoForm({ onClose }) {
//   // Use a relative path from the public folder
//   const SAMPLE_DOC_URL = "/demo.pdf"; 

//   const handleSubmit = (e) => {
//     e.preventDefault();
//     // Opens the document in a new tab
//     window.open(SAMPLE_DOC_URL, "_blank");
//   };

//   return (
//     <div className="bg-white p-8 rounded-2xl shadow-xl border border-slate-100 animate-in fade-in slide-in-from-left-4 duration-500">
//       <h3 className="text-2xl font-bold text-slate-900 mb-2">Demo Assessment</h3>
//       <p className="text-slate-500 text-sm mb-6">Enter details to view the analyzed 7/12 document.</p>
      
//       <form onSubmit={handleSubmit} className="space-y-4">
//         <div className="grid grid-cols-2 gap-4">
//           <div>
//             <label className="block text-[10px] font-bold text-slate-400 uppercase mb-1">Full Name</label>
//             <input required type="text" placeholder="John Doe" className="w-full p-3 bg-slate-50 border border-slate-200 rounded-lg text-sm outline-none focus:ring-1 focus:ring-blue-500" />
//           </div>
//           <div>
//             <label className="block text-[10px] font-bold text-slate-400 uppercase mb-1">7/12 No:</label>
//             <input required type="text" placeholder="e.g. 45/2" className="w-full p-3 bg-slate-50 border border-slate-200 rounded-lg text-sm outline-none focus:ring-1 focus:ring-blue-500" />
//           </div>
//         </div>

//         <div>
//           <label className="block text-[10px] font-bold text-slate-400 uppercase mb-1">Village/Tehsil</label>
//           <input required type="text" placeholder="Village Name" className="w-full p-3 bg-slate-50 border border-slate-200 rounded-lg text-sm outline-none focus:ring-1 focus:ring-blue-500" />
//         </div>

//         <div>
//           <label className="block text-[10px] font-bold text-slate-400 uppercase mb-1">Phone Number</label>
//           <input required type="tel" placeholder="+91 00000 00000" className="w-full p-3 bg-slate-50 border border-slate-200 rounded-lg text-sm outline-none focus:ring-1 focus:ring-blue-500" />
//         </div>

//         <button type="submit" className="w-full bg-[#2B458D] text-white py-3 rounded-lg font-bold shadow-md hover:bg-blue-800 transition-all mt-2">
//           Generate & View Document →
//         </button>

//         <button type="button" onClick={onClose} className="w-full text-slate-400 text-[10px] font-bold uppercase tracking-widest text-center mt-2">
//           Cancel
//         </button>
//       </form>
//     </div>
//   );
// }

// export default DemoForm;