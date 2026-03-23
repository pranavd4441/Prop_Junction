import { useNavigate } from "react-router-dom";

const ContactUs = () => {
  const navigate = useNavigate();

  // 🔴 Replace with your real details
  const phoneNumber = "91885023247";
  const email = "support@propintel.in";
  const address =
    "PropIntel, Navi Mumbai, Maharashtra, India";

  const encodedAddress = encodeURIComponent(address);

  return (
    <section id="contact" className="min-h-screen bg-[#F1F5F9] py-20 px-8">
      <div className="max-w-6xl mx-auto">

        {/* Heading */}
        <div className="text-center mb-16">
          <h2 className="text-4xl font-bold text-[#0F172A]">
            Contact Us
          </h2>
          <p className="text-[#475569] mt-4">
            We are here to assist you with your land risk analysis queries.
          </p>
        </div>

        {/* Main Grid */}
        <div className="grid md:grid-cols-2 gap-12">

          {/* Quick Links */}
          {/* <div>
            <h3 className="text-xl font-semibold text-[#1E3A8A] mb-6">
              Quick Links
            </h3>

            <ul className="space-y-3 text-[#475569]">
              <li>
                <button onClick={() => navigate("/")}>
                  Home
                </button>
              </li>
              <li>
                <button onClick={() => navigate("/services")}>
                  Our Services
                </button>
              </li>
              <li>
                <button onClick={() => navigate("/risk-analysis")}>
                  Get Risk Analysis
                </button>
              </li>
              <li>
                <button onClick={() => navigate("/profile")}>
                  Your Profile
                </button>
              </li>
            </ul>
          </div> */}

          {/* Social Media */}
          <div>
            <h3 className="text-xl font-semibold text-[#1E3A8A] mb-6">
              Connect With Us
            </h3>

            <div className="space-y-4 text-[#475569]">

              <a
                href={`https://wa.me/${phoneNumber}`}
                target="_blank"
                rel="noopener noreferrer"
                className="block hover:text-[#1E3A8A]"
              >
                WhatsApp
              </a>

              <a
                href="https://www.facebook.com"
                target="_blank"
                rel="noopener noreferrer"
                className="block hover:text-[#1E3A8A]"
              >
                Facebook
              </a>

              <a
                href="https://www.instagram.com"
                target="_blank"
                rel="noopener noreferrer"
                className="block hover:text-[#1E3A8A]"
              >
                Instagram
              </a>

              <a
                href="https://www.linkedin.com"
                target="_blank"
                rel="noopener noreferrer"
                className="block hover:text-[#1E3A8A]"
              >
                LinkedIn
              </a>

              <a
                href="https://twitter.com"
                target="_blank"
                rel="noopener noreferrer"
                className="block hover:text-[#1E3A8A]"
              >
                Twitter
              </a>
            </div>
          </div>

          {/* Contact Details */}
          <div>
            <h3 className="text-xl font-semibold text-[#1E3A8A] mb-6">
              Contact Information
            </h3>

            <div className="space-y-4 text-[#475569]">

              {/* Address */}
              <a
                href={`https://www.google.com/maps/search/?api=1&query=${encodedAddress}`}
                target="_blank"
                rel="noopener noreferrer"
                className="block hover:text-[#1E3A8A]"
              >
                {address}
              </a>

              {/* Phone */}
              <a
                href={`tel:+${phoneNumber}`}
                className="block hover:text-[#1E3A8A]"
              >
                +91 88550 23247
              </a>

              {/* Email */}
              <a
                href={`mailto:${email}`}
                className="block hover:text-[#1E3A8A]"
              >
                {email}
              </a>

            </div>
          </div>
        </div>

        {/* Footer */}
        <div className="mt-20 text-center text-sm text-gray-500 border-t pt-8">
          © {new Date().getFullYear()} PropIntel. All Rights Reserved.
        </div>
      </div>
    </section>
  );
};

export default ContactUs;