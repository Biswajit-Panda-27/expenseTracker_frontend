import { useState } from "react";
import { useNavigate } from "react-router-dom";
import api from "../API/axios.js";
import { motion } from "framer-motion";
import { toast } from "react-toastify";

export default function Signup() {
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const navigate = useNavigate();

  const handleRegister = async () => {
    try {
      await api.post("/auth/signup", {
        email,
        password,
      });

      toast.success("Account Created Successfully");
      navigate("/");
    } catch (err) {
      toast.error("Signup Failed");
    }
  };

  return (
    <motion.div
      className="flex flex-col items-center justify-center h-screen bg-gray-100"
      initial={{ opacity: 0 }}
      animate={{ opacity: 1 }}
    >
      <div className="bg-white p-6 rounded shadow w-80">
        <h2 className="text-xl font-bold mb-4 montserrat-alternates-regular">Signup</h2>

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
          onClick={handleRegister}
          className="bg-green-500 text-white w-full p-2 rounded comic-relief-regular"
        >
          Register
        </button>

        <p
          className=" flex text-sm mt-3 text-green-500 cursor-pointer comic-relief-regular"
          onClick={() => navigate("/")}
        >
          Already have account? <p className="text-blue-500 ml-1">Login</p>
        </p>
      </div>
    </motion.div>
  );
}
