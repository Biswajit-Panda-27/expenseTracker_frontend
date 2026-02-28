import { useState } from "react";
import api from "../API/axios.js";
import { toast } from "react-toastify";

export default function TransactionForm({ onSuccess }) {
  const [type, setType] = useState("expense");
  const [amount, setAmount] = useState("");
  const [category, setCategory] = useState("");
  const [description, setDescription] = useState("");

  const handleSubmit = async () => {
    try {
      await api.post("/expense/", {
        type,
        amount: Number(amount),
        currency: "INR",
        category,
        description,
      });
      toast.success("Transaction added successfully");

      setAmount("");
      setCategory("");
      setDescription("");

      onSuccess();
    } catch (err) {
      toast.error("Error adding transaction");
    }
  };

  return (
    <div className="mt-6 px-4 sm:px-6 lg:px-8 py-6 bg-linear-to-br from-indigo-900 via-purple-900 to-indigo-800 rounded-2xl shadow-2xl">
      {" "}
      <div className="bg-white rounded-2xl p-4 sm:p-6 shadow-lg max-w-xl mx-auto">
        {" "}
        <h2 className="text-xl sm:text-2xl font-bold text-gray-800 mb-6 montserrat-alternates-regular">
          Add Transaction
        </h2>
        <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
          {/* use for type */}
          <select
            value={type}
            onChange={(e) => setType(e.target.value)}
            className="w-full border p-3 rounded-lg focus:ring-2 focus:ring-indigo-400"
          >
            <option value="expense">Expense</option>
            <option value="income">Income</option>
          </select>

          {/* use for amount */}
          <input
            type="number"
            placeholder="Enter Amount"
            value={amount}
            onChange={(e) => setAmount(e.target.value)}
            className="w-full border p-3 rounded-lg focus:ring-2 focus:ring-indigo-400"
          />

          {/* use for category */}
          <input
            placeholder="Enter Category"
            value={category}
            onChange={(e) => setCategory(e.target.value)}
            className="w-full border p-3 rounded-lg focus:ring-2 focus:ring-indigo-400 sm:col-span-2"
          />

          {/* use for description */}
          <input
            placeholder="Enter Description"
            value={description}
            onChange={(e) => setDescription(e.target.value)}
            className="w-full border p-3 rounded-lg focus:ring-2 focus:ring-indigo-400 sm:col-span-2"
          />
        </div>
        {/* use for button */}
        <button
          onClick={handleSubmit}
          className={`w-full mt-6 py-3 rounded-lg text-white font-semibold shadow-lg transition duration-300 ${
            type === "income"
              ? "bg-green-500 hover:bg-green-600"
              : "bg-red-500 hover:bg-red-600"
          }`}
        >
          Add {type === "income" ? "Income" : "Expense"}
        </button>
      </div>
    </div>
  );
}
