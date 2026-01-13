const express = require("express");
const app = express();
const PORT = 3000;

/* =========================
   Middleware
========================= */
app.use(express.json());

/* =========================
   In-memory Data
========================= */
let users = [];
let idCounter = 1;

/* =========================
   Health Check Route
========================= */
app.get("/", (req, res) => {
  res.status(200).json({
    message: "API is running"
  });
});

/* =========================
   CREATE User
========================= */
app.post("/users", (req, res) => {
  const { name, email } = req.body;

  if (!name || !email) {
    return res.status(400).json({
      error: "Name and email are required"
    });
  }

  const newUser = {
    id: idCounter++,
    name,
    email
  };

  users.push(newUser);
  res.status(201).json(newUser);
});

/* =========================
   READ All Users
========================= */
app.get("/users", (req, res) => {
  res.status(200).json(users);
});

/* =========================
   READ User by ID
========================= */
app.get("/users/:id", (req, res) => {
  const user = users.find(
    u => u.id === parseInt(req.params.id)
  );

  if (!user) {
    return res.status(404).json({
      error: "User not found"
    });
  }

  res.status(200).json(user);
});

/* =========================
   UPDATE User
========================= */
app.put("/users/:id", (req, res) => {
  const user = users.find(
    u => u.id === parseInt(req.params.id)
  );

  if (!user) {
    return res.status(404).json({
      error: "User not found"
    });
  }

  const { name, email } = req.body;

  if (name) user.name = name;
  if (email) user.email = email;

  res.status(200).json(user);
});

/* =========================
   DELETE User
========================= */
app.delete("/users/:id", (req, res) => {
  const index = users.findIndex(
    u => u.id === parseInt(req.params.id)
  );

  if (index === -1) {
    return res.status(404).json({
      error: "User not found"
    });
  }

  users.splice(index, 1);
  res.status(204).send();
});

/* =========================
   Global Error Handler
========================= */
app.use((err, req, res, next) => {
  console.error(err.stack);
  res.status(500).json({
    error: "Internal Server Error"
  });
});

/* =========================
   Start Server (ONLY ONCE)
========================= */
app.listen(PORT, () => {
  console.log(`Server running on http://localhost:${PORT}`);
});
