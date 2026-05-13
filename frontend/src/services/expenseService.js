import axios from "axios";

const API_URL = import.meta.env.VITE_API_URL || "http://localhost:5000/api/expenses";

const api = axios.create({
  baseURL: API_URL,
  headers: {
    "Content-Type": "application/json"
  }
});

const unwrap = (response) => response.data.data;

export const getExpenses = async (category = "All") => {
  const params = category && category !== "All" ? { category } : {};
  const response = await api.get("/", { params });
  return unwrap(response);
};

export const getExpenseById = async (id) => {
  const response = await api.get(`/${id}`);
  return unwrap(response);
};

export const createExpense = async (expense) => {
  const response = await api.post("/", expense);
  return unwrap(response);
};

export const updateExpense = async (id, expense) => {
  const response = await api.put(`/${id}`, expense);
  return unwrap(response);
};

export const deleteExpense = async (id) => {
  const response = await api.delete(`/${id}`);
  return unwrap(response);
};
