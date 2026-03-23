import { useNavigate } from "react-router-dom";

const Services = () => {
  const navigate = useNavigate();

  const services = [
    {
      title: "Risk Analysis",
      description:
        "Upload your 7/12 extract and receive structured legal risk scoring with detected issues and downloadable report.",
      active: true,
    },
    {
      title: "Title Verification",
      description:
        "Comprehensive ownership chain validation and mutation record verification.",
      active: false,
    },
    {
      title: "Document Analysis",
      description:
        "Deep inspection of land records, legal remarks, and government flags.",
      active: false,
    },
    {
      title: "Legal Consultation",
      description:
        "Connect with verified legal professionals for land due diligence support.",
      active: false,
    },
  ];

  return (
    <section id="services" className="min-h-screen bg-[#F1F5F9] py-20 px-8">
      <div className="max-w-6xl mx-auto">

        {/* Section Heading */}
        <div className="text-center mb-16">
          <h2 className="text-4xl font-bold text-[#0F172A]">
            Our Services
          </h2>
          <p className="text-[#475569] mt-4 max-w-2xl mx-auto">
            Structured legal intelligence tools designed to protect your land investments.
          </p>
        </div>

        {/* Cards Grid */}
        <div className="grid md:grid-cols-2 lg:grid-cols-2 gap-10">
          {services.map((service, index) => (
            <div
              key={index}
              className="bg-white rounded-xl shadow-md p-8 hover:shadow-xl transition duration-300 border border-gray-100"
            >
              <h3 className="text-2xl font-semibold text-[#1E3A8A] mb-4">
                {service.title}
              </h3>

              <p className="text-[#475569] mb-6 leading-relaxed">
                {service.description}
              </p>

              {service.active ? (
                <button
                  onClick={() => navigate("/risk-analysis")}
                  className="bg-[#2B4DA2] text-white px-6 py-3 rounded-lg hover:bg-[#1E3A8A] transition"
                >
                  Get Risk Analysis
                </button>
              ) : (
                <button
                  disabled
                  className="bg-gray-300 text-gray-600 px-6 py-3 rounded-lg cursor-not-allowed"
                >
                  Available Soon
                </button>
              )}
            </div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default Services;