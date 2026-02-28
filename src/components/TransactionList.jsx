import { useState } from "react";
import api from "../API/axios.js";
import { toast } from "react-toastify";

export default function TransactionList({ transactions, refresh }) {
  const [editingId, setEditingId] = useState(null);
  const [selectedMonth, setSelectedMonth] = useState("all");

  const [formData, setFormData] = useState({
    category: "",
    amount: "",
    type: "",
    description: "",
  });

  //   use for delete method
  const handleDelete = async (id) => {
    try {
      await api.delete(`/expense/${id}`);
      toast.success("Transaction deleted successfully");

      refresh();
    } catch (err) {
      toast.error("Delete failed");
    }
  };

  // use for edit method
  const handleEditClick = (item) => {
    setEditingId(item._id);
    setFormData({
      category: item.category,
      amount: item.amount,
      type: item.type,
      description: item.description,
    });
  };

  //   use for update section
  const handleUpdate = async (id) => {
    try {
      await api.put(`/expense/${id}`, formData);
      toast.success("Transaction updated successfully");

      setEditingId(null);
      refresh();
    } catch (err) {
      toast.error("Update Failed");
    }
  };

  //   month filter section
  const filteredTransactions =
    selectedMonth === "all"
      ? transactions
      : transactions.filter((item) => {
          const itemMonth = new Date(item.date).getMonth() + 1;
          return itemMonth === Number(selectedMonth);
        });

  return (
    <div className="mt-6 p-4 sm:p-6 rounded-2xl bg-linear-to-br from-indigo-900 via-purple-900 to-indigo-800 shadow-2xl">
      {" "}
      {/* filter for month */}
      <div className="mb-6">
        <select
          value={selectedMonth}
          onChange={(e) => setSelectedMonth(e.target.value)}
          className="px-4 py-2 rounded-lg bg-white text-gray-700 shadow focus:outline-none"
        >
          <option value="all">All Months</option>
          {[...Array(12)].map((_, i) => (
            <option key={i + 1} value={i + 1}>
              {new Date(0, i).toLocaleString("default", { month: "long" })}
            </option>
          ))}
        </select>
      </div>
      {/* list of data */}
      <div className="space-y-4 max-h-[60vh] sm:max-h-[65vh] overflow-y-auto pr-2 custom-scroll">
        {" "}
        {filteredTransactions.map((item) => (
          <div
            key={item._id}
            className="bg-white rounded-2xl p-5 shadow-lg hover:scale-[1.02] transition duration-300"
          >
            {editingId === item._id ? (
              //   form after edit
              <div className="space-y-3">
                <input
                  className="w-full border p-2 rounded-lg focus:ring-2 focus:ring-indigo-400"
                  placeholder="Category"
                  value={formData.category}
                  onChange={(e) =>
                    setFormData({ ...formData, category: e.target.value })
                  }
                />

                <input
                  className="w-full border p-2 rounded-lg focus:ring-2 focus:ring-indigo-400"
                  type="number"
                  placeholder="Amount"
                  value={formData.amount}
                  onChange={(e) =>
                    setFormData({ ...formData, amount: e.target.value })
                  }
                />

                <select
                  className="w-full border p-2 rounded-lg focus:ring-2 focus:ring-indigo-400"
                  value={formData.type}
                  onChange={(e) =>
                    setFormData({ ...formData, type: e.target.value })
                  }
                >
                  <option value="expense">Expense</option>
                  <option value="income">Income</option>
                </select>

                <input
                  className="w-full border p-2 rounded-lg focus:ring-2 focus:ring-indigo-400"
                  placeholder="Description"
                  value={formData.description}
                  onChange={(e) =>
                    setFormData({ ...formData, description: e.target.value })
                  }
                />

                <div className="flex flex-col sm:flex-row gap-1">
                  {" "}
                  <button
                    onClick={() => handleUpdate(item._id)}
                    className="bg-green-500 hover:bg-green-600 text-white px-4 py-2 rounded-lg shadow"
                  >
                    Save
                  </button>
                  <button
                    onClick={() => setEditingId(null)}
                    className="bg-gray-400 hover:bg-gray-500 text-white px-4 py-2 rounded-lg shadow"
                  >
                    Cancel
                  </button>
                </div>
              </div>
            ) : (
              //   actual form
              <div className="flex flex-col sm:flex-row sm:justify-between sm:items-center gap-4">
                {" "}
                <div>
                  <h3 className="text-lg font-bold text-gray-800">
                    {item.category}
                  </h3>

                  <p
                    className={`text-xl font-semibold ${
                      item.type === "income" ? "text-green-600" : "text-red-600"
                    }`}
                  >
                    ₹ {item.amount}
                  </p>

                  <span
                    className={`inline-block mt-1 px-3 py-1 text-xs rounded-full text-white ${
                      item.type === "income" ? "bg-green-500" : "bg-red-500"
                    }`}
                  >
                    {item.type}
                  </span>

                  <p className="text-sm text-gray-500 mt-1">
                    {item.description}
                  </p>

                  <p className="text-xs text-gray-400 mt-1">
                    {new Date(item.date).toLocaleDateString()}
                  </p>
                </div>
                <div className="flex gap-1">
                  {" "}
                  <button
                    onClick={() => handleEditClick(item)}
                    className="w-full sm:w-auto bg-blue-500 hover:bg-blue-600 text-white px-3 py-1 rounded-lg shadow"
                  >
                    Edit
                  </button>
                  <button
                    onClick={() => handleDelete(item._id)}
                    className="w-full sm:w-auto bg-red-500 hover:bg-red-600 text-white px-3 py-1 rounded-lg shadow"
                  >
                    Delete
                  </button>
                </div>
              </div>
            )}
          </div>
        ))}
      </div>
    </div>
  );
}
