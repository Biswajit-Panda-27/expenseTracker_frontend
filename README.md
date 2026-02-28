🚀 Expense Tracker Frontend (React + Vite)
A modern and responsive frontend for the Expense Tracker application built using React, Vite, Tailwind CSS, and Axios.
This application connects to a FastAPI backend and allows users to manage their expenses with authentication.

📌 Features
✅ User Signup & Login
✅ JWT Authentication Integration
✅ Add Expense
✅ View All Expenses
✅ Filter by Date
✅ Protected Dashboard Route
✅ Toast Notifications
✅ Smooth Animations using Framer Motion
✅ Responsive UI with Tailwind CSS

🛠️ Tech Stack
Frontend Library: React
Build Tool: Vite
Routing: React Router
HTTP Client: Axios
Styling: Tailwind CSS
Animation: Framer Motion
Notifications: React Toastify

expense-tracker-frontend/
│
├── public/
├── src/
│   ├── API/
│   │   └── axios.js
│   │
│   ├── assets/
│   │   └── icons-expense-tracker.svg
│   │
│   ├── components/
│   │   ├── Navbar.jsx
│   │   ├── TransactionForm.jsx
│   │   └── TransactionList.jsx
│   │
│   ├── pages/
│   │   ├── Dashboard.jsx
│   │   ├── Login.jsx
│   │   └── Signup.jsx
│   │
│   ├── App.jsx
│   ├── main.jsx
│   ├── App.css
│   └── index.css
│
├── index.html
├── package.json
├── vite.config.js
└── README.md


⚙️ Installation & Setup
1️⃣ Clone the Repository
git clone https://github.com/Biswajit-Panda-27/expenseTracker_frontend.git
cd your-frontend-repo

2️⃣ Install Dependencies
npm install

3️⃣ Run Development Server
npm run dev

App will run at:
http://localhost:5173

🔐 Authentication Flow
User signs up
User logs in
JWT token is stored (usually in localStorage)
Token is sent in headers:
Authorization: Bearer <token>

