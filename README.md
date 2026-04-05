# Finance Dashboard

A clean, interactive finance dashboard built with React.js and Tailwind CSS. This project was built as a frontend assignment to demonstrate UI design, component architecture, state management, and role-based access control.

## Live Demo

[View Live Demo](https://finance-dashboard-eight-delta.vercel.app/)

## Screenshots

> Add screenshots here after deployment

## Features

### Core
- **Dashboard Overview** — Summary cards for Total Balance, Income, and Expenses with animated entrance
- **Charts** — Monthly income vs expenses bar chart and spending by category pie chart
- **Transactions** — Full transaction list with search, filter by type, and sortable data
- **Insights** — Highest spending category, savings rate, most active month, monthly comparison table, and category breakdown with progress bars
- **Role Based UI** — Switch between Viewer and Admin roles via sidebar dropdown
  - Viewer: read-only access
  - Admin: can add and delete transactions

### Optional Enhancements
- **Dark Mode** — Full dark mode support across all pages
- **localStorage Persistence** — Transaction data persists across page refreshes
- **Mock API Integration** — Simulated async API calls with loading spinner on first load
- **Animations** — Smooth page transitions and card entrance animations using Framer Motion
- **Export CSV** — Export visible/filtered transactions as a CSV file

## Tech Stack

- **React.js** — UI framework
- **Tailwind CSS** — Styling
- **React Router** — Client side navigation
- **Recharts** — Charts and data visualization
- **Framer Motion** — Animations and page transitions
- **Context API** — Global state management

## Project Structure
```
src/
├── api/                  # Mock API layer
│   └── transactionApi.js
├── components/           # Reusable components
│   ├── AnimatedPage.jsx
│   ├── Charts.jsx
│   ├── Loader.jsx
│   └── Sidebar.jsx
├── context/              # Global state
│   └── RoleContext.jsx
├── data/                 # Mock data
│   └── transactions.js
├── pages/                # Page components
│   ├── Dashboard.jsx
│   ├── Insights.jsx
│   └── Transactions.jsx
├── utils/                # Utility functions
│   └── exportCsv.js
├── App.jsx
├── main.jsx
└── index.css
```

## Getting Started

### Prerequisites
- Node.js (v16 or above)
- npm

### Installation

1. Clone the repository
```bash
   git clone https://github.com/SejalBhole-sudo/finance-dashboard.git 
   cd finance-dashboard
```

2. Install dependencies
```bash
   npm install
```

3. Start the development server
```bash
   npm run dev
```

4. Open your browser at `http://localhost:5173`

## Role Switching

The app simulates role based access control on the frontend. Use the dropdown at the bottom of the sidebar to switch roles:

- **Viewer** — Can view dashboard, transactions, and insights. No edit access.
- **Admin** — Can add new transactions and delete existing ones. Changes reflect live in charts and summary cards.

## State Management

Global state is managed using React Context API (`RoleContext`). It handles:
- Transaction data (with localStorage sync)
- Role selection
- Dark mode toggle

## Assumptions

- No backend is required — data is loaded from a mock API that simulates async fetch with a delay
- Role switching is handled on the frontend for demonstration purposes
- All amounts are in Indian Rupees (₹)

## Author

**Sejal Bhole**
- GitHub: [SejalBhole-sudo](https://github.com/SejalBhole-sudo)
- LinkedIn: [sejal-bhole2005](https://www.linkedin.com/in/sejal-bhole2005/)