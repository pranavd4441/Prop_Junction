import { useState } from "react";
import Sidebar from "./Sidebar";
import MyProfile from "./MyProfile";
import Portfolio from "./Portfolio";

const UserProfile = () => {
  const [activeTab, setActiveTab] = useState("profile");

  return (
    <div className="min-h-screen bg-[#F1F5F9] flex">
      
      {/* Sidebar */}
      <div className="w-64 bg-white shadow-lg">
        <Sidebar activeTab={activeTab} setActiveTab={setActiveTab} />
      </div>

      {/* Right Content */}
      <div className="flex-1 p-10 overflow-y-auto">
        {activeTab === "profile" && <MyProfile />}
        {activeTab === "portfolio" && <Portfolio />}
      </div>

    </div>
  );
};

export default UserProfile;