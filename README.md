# 🛒 ShopLite – E-Commerce Product Catalog SPA

A modern **Single Page Application (SPA)** built using vanilla JavaScript that simulates a real e-commerce platform with client-side routing, cart management, and modular architecture.

---

## 🚀 Live Demo
*(Add your deployed link here after Netlify/Vercel deployment)*

Example:
https://shoplite.vercel.app

---

## 📌 Features

- ⚡ Single Page Application (No page reloads)
- 🧭 Client-side routing using hash navigation
- 🛍 Product catalog with dynamic rendering
- 🛒 Add to Cart / Remove from Cart functionality
- 💾 Persistent cart using LocalStorage
- 🧠 Modular JavaScript architecture
- 📱 Fully responsive UI
- 🎯 Clean component-based structure

---

## 🛠 Tech Stack

- HTML5
- CSS3 (Grid + Flexbox)
- JavaScript (ES6+)
- LocalStorage API
- Vanilla SPA architecture

---

## 📁 Project Structure
shoplite/
│── index.html
│── style.css
│── app.js
│── router.js
│── data.js
│
├── views/
│ ├── home.js
│ ├── products.js
│ ├── cart.js
---

## 🧠 Core Concepts Implemented

### 🔹 1. Modular Architecture
Code split into separate modules for scalability:
- Router logic
- Views (Home, Products, Cart)
- Data layer
- App state management

### 🔹 2. Client-Side Routing
Implemented using hash-based navigation:
- `/` → Home
- `/products` → Product listing
- `/cart` → Shopping cart

### 🔹 3. State Management
- Cart stored in JavaScript array
- Persistent state using `localStorage`
- Real-time UI updates

### 🔹 4. DOM Manipulation
- Dynamic rendering of product cards
- Event-driven updates
- Efficient re-render system

---

## ▶️ How to Run Locally

1. Clone repository:
```bash
git clone https://github.com/Shantishree28/shoplite.git