import { useNavigate } from "react-router-dom";
import { motion } from "framer-motion";
import { useEffect, useState } from "react";

export default function Navbar() {
  const navigate = useNavigate();
  const [email, setEmail] = useState("");
  const [userId, setUserId] = useState("");

  useEffect(() => {
    const userEmail = localStorage.getItem("email");
    const userId = localStorage.getItem("userId");
    setEmail(userEmail);
    setUserId(userId);
  }, []);

  const handleLogout = () => {
    localStorage.removeItem("token");
    localStorage.removeItem("email");
    localStorage.removeItem("userId");
    navigate("/");
  };

  return (
    <motion.div
      className="bg-yellow-500 text-white p-2 flex justify-between items-center gap-14 "
      initial={{ y: -50 }}
      animate={{ y: 0 }}
    >
      <h1 className="font-bold text-lg pacifico-regular">Expense Tracker</h1>

      <div className="flex justify-end gap-4">
        {/* for email */}
        <div className=" px-3 rounded text-sm flex justify-center items-center ">
          <p className="comic-relief-regular underline">email ID:</p>
          {email && <span className="px-3 py-1 rounded text-sm">{email}</span>}
        </div>

        {/* for userId */}
        <div className=" px-3 rounded text-sm flex justify-center items-center ">
          <p className="comic-relief-regular underline">user ID:</p>
          {userId && (
            <span className=" px-3 py-1 rounded text-sm">{userId}</span>
          )}
        </div>
      </div>
      {/* for logout */}
      <button
        onClick={handleLogout}
        className="bg-red-500 px-3 py-1 rounded hover:bg-red-600 transition "
      >
        Logout
      </button>
    </motion.div>
  );
}
