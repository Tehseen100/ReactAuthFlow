import { useContext } from "react";
import { AuthContext } from "../../context/AuthContext";

function Profile() {
  const { user } = useContext(AuthContext);

  if (!user) return null;

  return (
    <div className="min-h-[calc(100vh-64px)] flex items-center justify-center  p-6">
      <div className="w-full max-w-md bg-gray-100 rounded-xl shadow-md p-8">
        {/* Name */}
        <h1 className="text-2xl font-semibold text-center text-gray-800">
          {user.name}
        </h1>
        <p className="text-center text-gray-700 mb-6">@{user.username}</p>

        {/* Info */}
        <div className="space-y-4">
          <div>
            <p className="text-sm text-gray-600">Email</p>
            <p className="text-gray-800">{user.email}</p>
          </div>

          <div>
            <p className="text-sm text-gray-600">Phone</p>
            <p className="text-gray-800">{user.phone}</p>
          </div>
        </div>
      </div>
    </div>
  );
}

export default Profile;
