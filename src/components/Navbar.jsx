import { useNavigate } from "react-router-dom";
import { motion } from "framer-motion";
import { useEffect, useState } from "react";

export default function Navbar() {
  const navigate = useNavigate();
  const [email, setEmail] = useState("");
  const [userId, setUserId] = useState("");

  useEffect(() => {
    const userEmail = localStorage.getItem("email");
    const storedUserId = localStorage.getItem("userId");
    setEmail(userEmail);
    setUserId(storedUserId);
  }, []);

  const handleLogout = () => {
    localStorage.removeItem("token");
    localStorage.removeItem("email");
    localStorage.removeItem("userId");
    navigate("/");
  };

  return (
    <motion.div
      className="bg-yellow-500 text-white px-4 py-3 
                 flex flex-col md:flex-row 
                 md:justify-between md:items-center 
                 gap-3"
      initial={{ y: -50 }}
      animate={{ y: 0 }}
    >
      {/* Title */}
      <h1 className="font-bold text-lg md:text-xl text-center md:text-left pacifico-regular">
        Expense Tracker
      </h1>

      {/* User Info Section */}
      <div className="flex flex-col sm:flex-row 
                      items-center justify-center 
                      gap-2 sm:gap-4 text-sm">

        {/* Email */}
        {email && (
          <div className="flex items-center gap-2 bg-white/20 px-3 py-1 rounded-lg">
            <p className="underline">Email:</p>
            <span className="break-all">{email}</span>
          </div>
        )}

        {/* User ID */}
        {userId && (
          <div className="flex items-center gap-2 bg-white/20 px-3 py-1 rounded-lg">
            <p className="underline">User ID:</p>
            <span className="break-all">{userId}</span>
          </div>
        )}
      </div>

      {/* Logout Button */}
      <div className="flex justify-center md:justify-end">
        <button
          onClick={handleLogout}
          className="bg-red-500 px-4 py-1.5 rounded-lg 
                     hover:bg-red-600 transition text-sm"
        >
          Logout
        </button>
      </div>
    </motion.div>
  );
}