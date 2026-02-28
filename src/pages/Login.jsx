import { useState } from "react";
import { Link, useNavigate } from "react-router-dom";
import api from "../API/axios.js";
import { motion } from "framer-motion";
import { toast } from "react-toastify";

export default function Login() {
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const navigate = useNavigate();

  const handleLogin = async () => {
    try {
      const res = await api.post("/auth/login", {
        email,
        password,
      });

      localStorage.setItem("token", res.data.access_token);
      //use to store user info
      localStorage.setItem("email", res.data.user.email);
      localStorage.setItem("userId", res.data.user.id);
      toast.success("Login Successful");
      navigate("/dashboard");
    } catch (err) {
      toast.error("Login Failed");
    }
  };

  return (
    <motion.div
      className="flex flex-col items-center justify-center h-screen"
      initial={{ opacity: 0 }}
      animate={{ opacity: 1 }}
    >
      <div className="bg-white shadow p-6 rounded w-80">
        <h2 className="text-xl font-bold mb-4 montserrat-alternates-regular">Login</h2>

        <input
          className="border p-2 w-full mb-3"
          placeholder="Email"
          onChange={(e) => setEmail(e.target.value)}
        />

        <input
          type="password"
          className="border p-2 w-full mb-3"
          placeholder="Password"
          onChange={(e) => setPassword(e.target.value)}
        />

        <button
          onClick={handleLogin}
          className="bg-blue-500 text-white w-full p-2 comic-relief-regular"
        >
          Login
        </button>
        <div className="flex gap-5">
          <p
            className=" flex text-sm mt-3 text-blue-500 cursor-pointer comic-relief-regular"
            onClick={() => navigate("/signup")}
          >
            Don't have an account? <p className="text-green-500 ml-1">Signup</p>
          </p>
        </div>
      </div>
    </motion.div>
  );
}
