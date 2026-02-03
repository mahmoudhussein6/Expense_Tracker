# 📊 Expense Tracker – React App

A modern and responsive **Expense Tracker** application built with **React**, designed to help users manage their personal finances by tracking income and expenses easily and efficiently.

---

## 🚀 Live Demo
https://expense-tracker-gamma-vert-12.vercel.app/

---


## ✨ Features
- Add income and expense transactions  
- Delete transactions  
- Automatic calculation of:
  - Total balance  
  - Total income  
  - Total expenses  
- Persistent data storage using **Local Storage**  
- Fully responsive design (mobile, tablet, desktop)  
- Clean and modern UI with **Tailwind CSS**  
- Icons for better UX using **React Icons**

---

## 🛠️ Technologies Used
- **React**
- **React Hooks** (`useState`, `useContext`, `useReducer`, `useEffect`)
- **Context API** (Global State Management)
- **Tailwind CSS**
- **React Icons**
- **Local Storage**

---

## 📂 Project Structure


src/
│── components/
│ ├── Balance.jsx
│ ├── IncomeExpenses.jsx
│ ├── Transaction.jsx
│ ├── TransactionList.jsx
│ ├── AddTransaction.jsx
│
│── context/
│ ├── GlobalContext.jsx
│ ├── AppReducer.js
│
│── App.jsx
│── main.jsx
│── index.css