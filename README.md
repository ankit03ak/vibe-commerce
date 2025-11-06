# 🛒 Nexora Mock E-Com Cart

A full-stack mock shopping cart built for the **Nexora (Internshala)** assignment.
Implements product listing, cart operations, and a mock checkout (no real payments), showcasing clean REST APIs and a responsive React UI.

---

## ✨ Features

* Products grid with **Add to Cart**
* Cart sidebar: view items, **update qty**, **remove**
* Live **totals** calculation
* Checkout form (**name, email**) → **receipt modal**
* Toast notifications for success/error
* Responsive design (mobile → desktop)
* Basic error handling (network/API failures)

**Bonus (optional in this repo):**

* Switchable persistence: in-memory (default) or MongoDB
* Fake Store API integration toggle (optional)

---

## 🧱 Tech Stack

* **Frontend:** React (Vite), Tailwind CSS, react-hot-toast
* **Backend:** Node.js, Express
* **DB:** In-memory (default) or MongoDB (bonus)
* **API:** REST (JSON)
* **Tooling:** npm, Postman, GitHub

---

---

## 🚀 Quick Start

### 1) Backend

```bash
cd backend
npm install
npm run dev
# API running at http://localhost:8080
```

Environment (optional):

```bash
# create .env (optional)
PORT=8080
MONGODB_URI=your-mongo_uri
```

### 2) Frontend

```bash
cd frontend
npm install
npm run dev
# App at http://localhost:5173
```

If your API runs on a different port:

```
# frontend/.env
VITE_API_BASE=http://localhost:8080
```

---

## 🔌 API Contract

> Notes:
>
> * Response examples below use a **`success`** flag to match the frontend services.



## ✅ Submission Note

> Please find my submission for the Nexora full-stack mock e-commerce cart.
> The repository includes setup steps, API contract, screenshots, and a short demo video.

---
