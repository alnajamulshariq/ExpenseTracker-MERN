const express = require("express");
const {
  createExpense,
  deleteExpense,
  getExpenseById,
  getExpenses,
  updateExpense
} = require("../controllers/expenseController");

const router = express.Router();

router.route("/").get(getExpenses).post(createExpense);
router.route("/:id").get(getExpenseById).put(updateExpense).delete(deleteExpense);

module.exports = router;
