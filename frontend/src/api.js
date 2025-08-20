import axios from "axios";

const API = axios.create({
  baseURL: "http://localhost:8080/api", // backend base URL
});

// 🔑 Auth
export const register = (data) => API.post("/register", data);
export const login = (data) => API.post("/login", data);

// 💳 Accounts
export const createAccount = (data) => API.post("/accounts", data);
export const getAccounts = (userId) => API.get(`/accounts`, { params: { userId } });

// 💸 Transactions
export const addTransaction = (data) => API.post("/transactions", data);
export const getRecentTransactions = (userId) =>
  API.get(`/transactions/recent`, { params: { userId } });

// 📊 Reports
export const getMonthlyReport = (userId, year, month) =>
  API.get(`/reports/monthly`, {
    params: { userId, year, month },
  });

// 👇 Named and default export
export default {
  register,
  login,
  createAccount,
  getAccounts,
  addTransaction,
  getRecentTransactions,
  getMonthlyReport,
};
