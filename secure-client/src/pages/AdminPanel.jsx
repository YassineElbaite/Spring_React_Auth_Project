import { jwtDecode } from "jwt-decode";
import { useNavigate } from "react-router-dom";

export default function AdminPanel() {
  const token = localStorage.getItem("token");
  const payload = token ? jwtDecode(token) : {};
  const navigate = useNavigate();

  const logout = () => {
    localStorage.removeItem("token");
    navigate("/");
  };

  return (
    <div className="min-h-screen bg-gradient-to-br from-red-100 to-red-300 p-8">
      <div className="max-w-3xl mx-auto bg-white p-6 rounded-lg shadow-lg">
        <h1 className="text-4xl font-bold text-red-700 mb-4 flex items-center gap-2">
          <span>👑</span> Admin Dashboard
        </h1>
        <p className="text-gray-600 mb-6">
          Welcome back, <span className="font-semibold">{payload.sub}</span>!
        </p>

        <div className="grid grid-cols-2 gap-6">
          <div className="bg-red-50 p-4 rounded shadow hover:shadow-md transition">
            <h2 className="text-xl font-semibold text-red-600 mb-2">
              📊 Stats
            </h2>
            <p className="text-sm text-gray-700">
              Total users: 124
              <br />
              Active sessions: 8
            </p>
          </div>

          <div className="bg-red-50 p-4 rounded shadow hover:shadow-md transition">
            <h2 className="text-xl font-semibold text-red-600 mb-2">
              🧑‍💼 User Management
            </h2>
            <p className="text-sm text-gray-700">View, edit, or delete users</p>
          </div>
        </div>

        <button
          onClick={logout}
          className="mt-8 bg-red-600 text-white px-4 py-2 rounded hover:bg-red-700"
        >
          Logout
        </button>
      </div>
    </div>
  );
}
