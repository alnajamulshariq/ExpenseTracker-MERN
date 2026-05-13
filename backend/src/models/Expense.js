const mongoose = require("mongoose");

const categories = [
  "Food",
  "Transport",
  "Shopping",
  "Bills",
  "Health",
  "Education",
  "Other"
];

const expenseSchema = new mongoose.Schema(
  {
    title: {
      type: String,
      required: [true, "Title is required."],
      trim: true,
      maxlength: [80, "Title cannot be longer than 80 characters."]
    },
    amount: {
      type: Number,
      required: [true, "Amount is required."],
      min: [0.01, "Amount must be greater than zero."]
    },
    category: {
      type: String,
      enum: {
        values: categories,
        message: "Category is not supported."
      },
      default: "Other",
      required: true
    },
    date: {
      type: Date,
      default: Date.now,
      required: [true, "Date is required."]
    },
    description: {
      type: String,
      trim: true,
      maxlength: [500, "Description cannot be longer than 500 characters."],
      default: ""
    }
  },
  { timestamps: true }
);

module.exports = mongoose.model("Expense", expenseSchema);
module.exports.categories = categories;
