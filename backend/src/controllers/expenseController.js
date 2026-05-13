const Expense = require("../models/Expense");
const { categories } = require("../models/Expense");

const asyncHandler = (handler) => (req, res, next) => {
  Promise.resolve(handler(req, res, next)).catch(next);
};

const getExpenses = asyncHandler(async (req, res) => {
  const { category } = req.query;
  const filter = {};

  if (category && category !== "All") {
    if (!categories.includes(category)) {
      res.status(400);
      throw new Error("Invalid category filter.");
    }

    filter.category = category;
  }

  const expenses = await Expense.find(filter).sort({ date: -1, createdAt: -1 });

  res.status(200).json({
    success: true,
    count: expenses.length,
    data: expenses
  });
});

const getExpenseById = asyncHandler(async (req, res) => {
  const expense = await Expense.findById(req.params.id);

  if (!expense) {
    res.status(404);
    throw new Error("Expense not found.");
  }

  res.status(200).json({
    success: true,
    data: expense
  });
});

const createExpense = asyncHandler(async (req, res) => {
  const expense = await Expense.create(req.body);

  res.status(201).json({
    success: true,
    data: expense
  });
});

const updateExpense = asyncHandler(async (req, res) => {
  const expense = await Expense.findByIdAndUpdate(req.params.id, req.body, {
    new: true,
    runValidators: true
  });

  if (!expense) {
    res.status(404);
    throw new Error("Expense not found.");
  }

  res.status(200).json({
    success: true,
    data: expense
  });
});

const deleteExpense = asyncHandler(async (req, res) => {
  const expense = await Expense.findByIdAndDelete(req.params.id);

  if (!expense) {
    res.status(404);
    throw new Error("Expense not found.");
  }

  res.status(200).json({
    success: true,
    data: { id: req.params.id }
  });
});

module.exports = {
  getExpenses,
  getExpenseById,
  createExpense,
  updateExpense,
  deleteExpense
};
