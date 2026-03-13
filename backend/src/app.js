const express = require("express");
const cors = require("cors");
const { ZodError } = require("zod");
const authRoutes = require("./routes/auth.routes");
const userRoutes = require("./routes/user.routes");

const app = express();

app.use(cors());
app.use(express.json());

app.get("/", (_, res) => res.send("API de Usuario"));
app.use("/api/auth", authRoutes);
app.use("/api/user", userRoutes);

app.use((error, req, res, next) => {
  if (error instanceof ZodError) {
    return res.status(400).json({
      message: error.issues?.[0]?.message || "Datos inválidos",
      errors: error.issues,
    });
  }

  return res.status(500).json({ message: error.message || "Error del servidor" });
});

module.exports = app;