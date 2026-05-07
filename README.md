# 🌸 PutiPuti E-Commerce

PutiPuti is a full-stack flower shop web application built with HTML, CSS, JavaScript, Node.js, Express, and PostgreSQL.  
This project allows users to browse flower products, add items to cart, and place orders through a simple checkout system.

---

## ✨ Features

### 🛍️ Frontend
- Responsive landing page
- Product listing page
- Shopping cart system
- Checkout page
- Dynamic cart badge
- LocalStorage cart persistence
- Responsive design

### ⚙️ Backend
- REST API using Express.js
- PostgreSQL database integration
- Fetch products from database
- Store customer orders
- Store order items
- Static asset serving

---

## 🧰 Tech Stack

### Frontend
- HTML5
- CSS3
- Vanilla JavaScript

### Backend
- Node.js
- Express.js
- PostgreSQL
- pg
- dotenv
- cors

---

## 📂 Project Structure

```bash
putiputi-ecommerce/
│
├── putiputi-backend/
│   ├── index.js
│   ├── db.js
│   ├── assets/
│   ├── package.json
│   └── .env
│
├── styles/
│   └── style.css
│
├── script.js
├── index.html
├── products.html
├── cart.html
├── checkout.html
└── README.md
```

---

## 🚀 Installation

### 1. Clone Repository

```bash
git clone https://github.com/DwiyashantaEidelS/putiputi-ecommerce.git
```

---

### 2. Setup Backend

Move to backend folder:

```bash
cd putiputi-backend
```

Install dependencies:

```bash
npm install
```

Create `.env` file:

```env
DB_HOST=localhost
DB_USER=postgres
DB_PASSWORD=yourpassword
DB_NAME=putiputi
DB_PORT=5432
```

Run backend server:

```bash
node index.js
```

Server will run on:

```bash
http://localhost:3000
```

---

### 3. Run Frontend

Open `index.html` using:
- Live Server extension (recommended)
- or directly open in browser

---

## 📡 API Endpoints

### Get Products

```http
GET /products
```

### Create Order

```http
POST /orders
```

---

## 🗄️ Database Tables

### products
Stores product data:
- id
- name
- description
- price
- image_url

### orders
Stores customer orders:
- id
- customer_name
- address
- total

### order_items
Stores order details:
- order_id
- product_name
- price
- quantity

---

## 📸 Screenshots

Add your screenshots here.

<img width="1873" height="852" alt="image" src="https://github.com/user-attachments/assets/01e02dca-e5a7-42f2-8e59-fcfffbc77b24" />
<img width="1867" height="857" alt="image" src="https://github.com/user-attachments/assets/ef5cede6-5b4a-4348-8097-abe40a3e3d14" />
<img width="1892" height="857" alt="image" src="https://github.com/user-attachments/assets/a4a86d30-44d7-40a6-b080-87e18de52ea5" />


---

## 🎯 Future Improvements

- Product search feature
- Product categories
- User authentication
- Payment gateway integration
- Admin dashboard
- Order history
- Wishlist feature

---

## 👩‍💻 Author

Developed by Dwiyashanta Eidel Safira

GitHub:
https://github.com/DwiyashantaEidelS
