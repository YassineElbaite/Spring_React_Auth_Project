import { useState } from "react";
import axios from "axios";
import { useNavigate } from "react-router-dom";
import { FaUser, FaEnvelope, FaLock, FaPhone } from "react-icons/fa";

export default function Register() {
  const [form, setForm] = useState({
    username: "",
    email: "",
    password: "",
    confirmPassword: "",
    telephone: "",
    role: "ROLE_USER",
  });

  const [error, setError] = useState("");
  const [success, setSuccess] = useState("");
  const navigate = useNavigate();

  const handleChange = (e) => {
    setForm({ ...form, [e.target.name]: e.target.value });
    setError("");
  };

  const handleRegister = async (e) => {
    e.preventDefault();

    if (form.password !== form.confirmPassword) {
      setError("Passwords do not match ❌");
      return;
    }

    try {
      await axios.post("http://localhost:8080/api/auth/register", form);
      setSuccess("Account created successfully ✅");
      setTimeout(() => navigate("/"), 1500);
    } catch (err) {
      setError("Registration failed. Try again ❌");
      console.error(err);
    }
  };

  return (
    <div className="min-h-screen flex items-center justify-center bg-gradient-to-br from-green-100 to-green-400">
      <form
        onSubmit={handleRegister}
        className="bg-white p-8 rounded-2xl shadow-xl w-full max-w-md space-y-4 transition-transform transform hover:scale-[1.01]"
      >
        <h2 className="text-3xl font-extrabold text-center text-green-700 mb-2">
          Create Account
        </h2>
        <p className="text-center text-gray-500 text-sm">
          Join us and start your journey 🚀
        </p>

        {error && (
          <p className="text-red-500 text-sm text-center font-medium">
            {error}
          </p>
        )}
        {success && (
          <p className="text-green-600 text-sm text-center font-medium">
            {success}
          </p>
        )}

        <div className="relative">
          <FaUser className="absolute top-3 left-3 text-green-500" />
          <input
            type="text"
            name="username"
            placeholder="Username"
            className="w-full pl-10 pr-3 py-2 border rounded focus:outline-none focus:ring-2 focus:ring-green-500"
            onChange={handleChange}
            required
          />
        </div>

        <div className="relative">
          <FaEnvelope className="absolute top-3 left-3 text-green-500" />
          <input
            type="email"
            name="email"
            placeholder="Email"
            className="w-full pl-10 pr-3 py-2 border rounded focus:outline-none focus:ring-2 focus:ring-green-500"
            onChange={handleChange}
            required
          />
        </div>

        <div className="relative">
          <FaLock className="absolute top-3 left-3 text-green-500" />
          <input
            type="password"
            name="password"
            placeholder="Password"
            className="w-full pl-10 pr-3 py-2 border rounded focus:outline-none focus:ring-2 focus:ring-green-500"
            onChange={handleChange}
            required
          />
        </div>

        <div className="relative">
          <FaLock className="absolute top-3 left-3 text-green-500" />
          <input
            type="password"
            name="confirmPassword"
            placeholder="Confirm Password"
            className="w-full pl-10 pr-3 py-2 border rounded focus:outline-none focus:ring-2 focus:ring-green-500"
            onChange={handleChange}
            required
          />
        </div>

        <div className="relative">
          <FaPhone className="absolute top-3 left-3 text-green-500" />
          <input
            type="text"
            name="telephone"
            placeholder="Phone"
            className="w-full pl-10 pr-3 py-2 border rounded focus:outline-none focus:ring-2 focus:ring-green-500"
            onChange={handleChange}
            required
          />
        </div>

        <select
          name="role"
          className="w-full px-4 py-2 border rounded focus:outline-none focus:ring-2 focus:ring-green-500"
          onChange={handleChange}
          value={form.role}
        >
          <option value="ROLE_USER">User</option>
          <option value="ROLE_ADMIN">Admin</option>
        </select>

        <button className="w-full bg-green-600 text-white py-2 rounded-lg font-semibold hover:bg-green-700 transition-all">
          Register
        </button>

        <p className="text-center text-sm">
          Already have an account?{" "}
          <a href="/" className="text-green-600 hover:underline">
            Login
          </a>
        </p>
      </form>
    </div>
  );
}
