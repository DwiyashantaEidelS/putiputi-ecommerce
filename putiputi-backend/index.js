import express from "express";
import cors from "cors";
import pool from "./db.js";

const app = express();
const PORT = 3000;

app.use(cors());
app.use(express.json());
app.use("/assets", express.static("assets"));

// ============================
// 🧪 TEST ROUTE
// ============================
app.get("/", (req, res) => {
  res.send("API PutiPuti jalan 🚀");
});

// ============================
// 📦 GET PRODUCTS
// ============================
app.get("/products", async (req, res) => {
  try {
    const result = await pool.query("SELECT * FROM products");
    res.json(result.rows);
  } catch (err) {
    console.error(err);
    res.status(500).json({ error: err.message });
  }
});

// ============================
// 🧾 CREATE ORDER
// ============================
app.post("/orders", async (req, res) => {
  try {
    const { name, address, cart } = req.body;

    // ✅ VALIDASI
    if (!name || !address || !cart || cart.length === 0) {
      return res.status(400).json({ error: "Data tidak lengkap" });
    }

    // ✅ HITUNG TOTAL
    const total = cart.reduce((sum, item) => {
      return sum + item.price * item.qty;
    }, 0);

    // ✅ INSERT ORDER
    const orderResult = await pool.query(
      "INSERT INTO orders (customer_name, address, total) VALUES ($1, $2, $3) RETURNING id",
      [name, address, total]
    );

    const orderId = orderResult.rows[0].id;

    // ✅ INSERT ORDER ITEMS
    for (let item of cart) {
      await pool.query(
        "INSERT INTO order_items (order_id, product_name, price, quantity) VALUES ($1, $2, $3, $4)",
        [orderId, item.name, item.price, item.qty]
      );
    }

    res.json({
      message: "Order berhasil!",
      orderId
    });

  } catch (err) {
    console.error(err);
    res.status(500).json({ error: err.message });
  }
});

// ============================
// 🚀 START SERVER
// ============================
app.listen(PORT, () => {
  console.log(`Server running on port ${PORT}`);
});