const express = require("express");
const cookieParser = require("cookie-parser");
const cors = require("cors");

const authRoutes = require("./routes/auth.routes");

const app = express();

// middlewares
app.use(express.json());
app.use(cookieParser());
app.use(cors({
  origin: true,
  credentials: true
}));

// rutas
app.use("/api", authRoutes);

// ruta de prueba
app.get("/", (req, res) => {
  res.send("Servidor funcionando");
});

// levantar servidor
app.listen(3000, () => {
  console.log("Servidor corriendo en http://localhost:3000");
});
app.get("/api/test", (req, res) => {
  res.send("API funcionando");
});