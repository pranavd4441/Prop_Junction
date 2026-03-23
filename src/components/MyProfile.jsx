import { mockUser } from "./MockData";

const MyProfile = () => {
  return (
    <div className="bg-white p-8 rounded-xl shadow-md">
      <h3 className="text-2xl font-bold mb-6 text-[#0F172A]">
        My Profile
      </h3>

      <div className="space-y-4 text-[#334155]">
        <p><strong>Name:</strong> {mockUser.name}</p>
        <p><strong>Email:</strong> {mockUser.email}</p>
        <p><strong>Phone:</strong> {mockUser.phone}</p>
        <p><strong>Location:</strong> {mockUser.location}</p>
        <p><strong>Member Since:</strong> {mockUser.joined}</p>
      </div>
    </div>
  );
};

export default MyProfile;