import { useEffect, useState } from "react";
import api from "../API/axios.js";
import Navbar from "../components/Navbar";
import TransactionForm from "../components/TransactionForm";
import TransactionList from "../components/TransactionList";

export default function Dashboard() {
  const [transactions, setTransactions] = useState([]);

  const fetchTransactions = async () => {
    try {
      const res = await api.get("/expense/");
      setTransactions(res.data);
    } catch (err) {
      console.log("Fetch error");
    }
  };

  useEffect(() => {
    fetchTransactions();
  }, []);

  // Calculate total balance
  const balance = transactions.reduce((acc, item) => {
    if (item.type === "income") return acc + item.amount;
    return acc - item.amount;
  }, 0);

  return (
    <div className="min-h-screen bg-linear-to-br from-indigo-50 to-purple-100">
      {" "}
      <Navbar />
      <div className="px-4 sm:px-6 lg:px-8 py-6 max-w-7xl mx-auto">
        {" "}
        <div className="bg-white p-4 sm:p-6 rounded-2xl shadow-md mb-6">
          {" "}
          <h2 className="text-lg sm:text-xl lg:text-2xl text-purple-900 font-bold montserrat-alternates-regular">
            Balance: ₹ {balance}
          </h2>
        </div>
        <div className="flex flex-col lg:flex-row gap-6">
          <div className="w-full">
            <TransactionForm onSuccess={fetchTransactions} />
          </div>

          <div className="w-full">
            <TransactionList
              transactions={transactions}
              refresh={fetchTransactions}
            />
          </div>
        </div>
      </div>
    </div>
  );
}
