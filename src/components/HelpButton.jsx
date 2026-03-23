const HelpButton = () => {
  // 🔴 Replace with your real WhatsApp number (without + sign)
  const phoneNumber = "918855023247";

  const message = encodeURIComponent(
    `Hello PropIntel Team,

I visited your Property Risk Analyzer platform and I have a query regarding land risk analysis.

Could you please assist me with more details?

Thank you.`
  );

  const handleClick = () => {
    window.open(`https://wa.me/${phoneNumber}?text=${message}`, "_blank");
  };

  return (
    <div className="fixed bottom-6 right-6 z-50">
      <button
        onClick={handleClick}
        className="bg-[#2B4DA2] text-white px-5 py-3 rounded-full shadow-lg hover:bg-[#1E3A8A] transition-all duration-300 flex items-center gap-2"
      >
        💬 <span className="font-medium">Need Help?</span>
      </button>
    </div>
  );
};

export default HelpButton;