import React, { useState } from "react";

function DocumentRepository() {
  const [activeTab, setActiveTab] = useState("All Documents");

  const tabs = [
    "All Documents"
  ];

  const documents = [
    { title: "Title Deed", sub: "मालकीहक्क दस्तऐवज", img: "https://placehold.co/300x200/png?text=Title+Deed" },
    { title: "e-Ferfar", sub: "ई-फेरफार", img: "https://placehold.co/300x200/png?text=e-Ferfar" },
    { title: "Aapli Chawadi", sub: "आपली चावडी", img: "https://placehold.co/300x200/png?text=Aapli+Chawadi" },
    { title: "Property Old Records", sub: "जुने मालमत्ता दस्तऐवज", img: "https://placehold.co/300x200/png?text=Old+Records" },
    { title: "Index 2", sub: "इंडेक्स २", img: "https://placehold.co/300x200/png?text=Index+2" },
    { title: "Mumbai Property Card", sub: "मुंबई मालमत्ता कार्ड", img: "https://placehold.co/300x200/png?text=Property+Card" },
    { title: "E-Peek Pahani", sub: "ई-पीक पाहणी", img: "https://placehold.co/300x200/png?text=E-Peek+Pahani" },
    { title: "Property Card", sub: "मालमत्ता कार्ड", img: "https://placehold.co/300x200/png?text=Property+Card" },
    { title: "7/12 Satbara", sub: "सातबारा", img: "https://placehold.co/300x200/png?text=7/12+Satbara" },
    { title: "8A Extract", sub: "८अ उतारा", img: "https://placehold.co/300x200/png?text=8A+Extract" },
    { title: "Plot Report", sub: "भूखंड अहवाल", img: "https://placehold.co/300x200/png?text=Plot+Report" },
    { title: "Pune Tax Receipt", sub: "पुणे कर रसीद", img: "https://placehold.co/300x200/png?text=Tax+Receipt" },
  ];

  return (
    <section className="relative py-24 bg-gradient-to-b from-slate-50 to-slate-100">
      <div className="max-w-7xl mx-auto px-6">

        {/* Header */}
        <div className="text-center mb-16">
          <p className="text-blue-600 font-semibold tracking-widest text-xs uppercase mb-3">
            Document Repository
          </p>

          <h2 className="text-4xl md:text-5xl font-bold text-slate-900 mb-5 leading-tight">
            Explore Documents in{" "}
            <span className="bg-gradient-to-r from-blue-600 to-indigo-600 bg-clip-text text-transparent">
              Maharashtra
            </span>
          </h2>

          <p className="text-slate-500 max-w-2xl mx-auto text-sm md:text-base leading-relaxed">
            Access verified property records, legal documents, and compliance insights
            across the state in a modern, structured interface.
          </p>
        </div>

        {/* Modern Tab Filter */}
        <div className="flex justify-center mb-14">
          <div className="relative flex gap-2 p-2 rounded-2xl bg-white/70 backdrop-blur-lg shadow-md border border-slate-200">
            {tabs.map((tab) => (
              <button
                key={tab}
                onClick={() => setActiveTab(tab)}
                className={`relative px-6 py-2.5 text-sm font-semibold rounded-xl transition-all duration-300 ${
                  activeTab === tab
                    ? "bg-gradient-to-r from-[#2B458D] to-indigo-600 text-white shadow-md scale-105"
                    : "text-slate-600 hover:text-slate-900 hover:bg-white"
                }`}
              >
                {tab}
              </button>
            ))}
          </div>
        </div>

        {/* Document Grid */}
        <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-8">
          {documents.map((doc, index) => (
            <div
              key={index}
              className="group relative bg-white rounded-3xl overflow-hidden border border-slate-200 shadow-sm hover:shadow-2xl transition-all duration-500 hover:-translate-y-2"
            >
              {/* Image */}
              <div className="relative h-36 bg-slate-100 overflow-hidden">
                <img
                  src={doc.img}
                  alt={doc.title}
                  className="w-full h-full object-cover group-hover:scale-110 transition-transform duration-700"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-black/20 to-transparent opacity-0 group-hover:opacity-100 transition duration-500"></div>
              </div>

              {/* Content */}
              <div className="p-5">
                <h3 className="text-sm font-bold text-slate-900 truncate group-hover:text-indigo-600 transition-colors">
                  {doc.title}
                </h3>
                <p className="text-xs text-slate-500 mt-1 font-medium">
                  {doc.sub}
                </p>
              </div>

              {/* Hover Accent Bar */}
              <div className="absolute bottom-0 left-0 h-1 w-0 bg-gradient-to-r from-blue-600 to-indigo-600 group-hover:w-full transition-all duration-500"></div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}

export default DocumentRepository;