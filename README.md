# MERN Expense Tracker

A clean full-stack expense tracker built with MongoDB, Express, React, Node.js, and Tailwind CSS.

## Features

- Add, view, edit, and delete expenses
- Filter expenses by category
- Total expenses and transaction count
- Highest expense and most used category cards
- Category summary with progress bars
- Loading, error, and empty states
- Responsive dashboard layout

## Project Structure

```text
backend/
  src/
    config/
      db.js
    controllers/
      expenseController.js
    models/
      Expense.js
    routes/
      expenseRoutes.js
    server.js
  .env.example
  package.json

frontend/
  src/
    components/
      ExpenseForm.jsx
      ExpenseList.jsx
      ExpenseCard.jsx
      SummaryCards.jsx
      FilterBar.jsx
    pages/
      Dashboard.jsx
    services/
      expenseService.js
    App.jsx
    main.jsx
  .env.example
  package.json
```

## API Endpoints

Base URL: `http://localhost:5000/api/expenses`

| Method | Endpoint | Description |
| --- | --- | --- |
| `POST` | `/` | Add an expense |
| `GET` | `/` | Get all expenses |
| `GET` | `/:id` | Get a single expense |
| `PUT` | `/:id` | Update an expense |
| `DELETE` | `/:id` | Delete an expense |

Optional query filter:

```text
GET /api/expenses?category=Food
```

## Environment Variables

Backend example:

```env
PORT=5000
MONGO_URI=mongodb://127.0.0.1:27017/expense_tracker
CLIENT_URL=http://localhost:5173
```

Frontend example:

```env
VITE_API_URL=http://localhost:5000/api/expenses
```

## Setup

Install backend dependencies:

```bash
cd backend
npm install
```

Install frontend dependencies:

```bash
cd frontend
npm install
```

Local `.env` files are included with localhost defaults. Adjust them if your MongoDB
or API URL is different.

Start MongoDB locally, then run the backend:

```bash
cd backend
npm run dev
```

Run the frontend:

```bash
cd frontend
npm run dev
```

Open the app at:

```text
http://localhost:5173
```
