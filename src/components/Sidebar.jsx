const Sidebar = ({ activeTab, setActiveTab }) => {
  return (
    <div className="h-full p-6">
      <h2 className="text-xl font-bold mb-8 text-[#0F172A]">
        Dashboard
      </h2>

      <div className="flex flex-col gap-4">
        <button
          onClick={() => setActiveTab("profile")}
          className={`px-4 py-3 rounded-lg text-left transition ${
            activeTab === "profile"
              ? "bg-[#2B4DA2] text-white"
              : "hover:bg-gray-100"
          }`}
        >
          My Profile
        </button>

        <button
          onClick={() => setActiveTab("portfolio")}
          className={`px-4 py-3 rounded-lg text-left transition ${
            activeTab === "portfolio"
              ? "bg-[#2B4DA2] text-white"
              : "hover:bg-gray-100"
          }`}
        >
          Portfolio
        </button>
      </div>
    </div>
  );
};

export default Sidebar;