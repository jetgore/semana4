const express = require("express");
const jwt = require("jsonwebtoken");
const users = require("../data/users");

const router = express.Router();

const SECRET = "clave_secreta";

// LOGIN
router.post("/login", (req, res) => {
  const { username, password } = req.body;

  // buscar usuario
  const user = users.find(
    u => u.username === username && u.password === password
  );

  // si no existe → error 401
  if (!user) {
    return res.status(401).json({
      message: "Credenciales incorrectas. No autorizado."
    });
  }

  // generar token
  const token = jwt.sign(
    { id: user.id, username: user.username },
    SECRET,
    { expiresIn: "1h" }
  );

  res.cookie("token", token, {
  httpOnly: true,
  secure: false // en local se deja false
});

res.json({
  message: "Login exitoso"
});

});

const { verifyToken } = require("../middleware/auth.middleware");

// RUTA PRIVADA
router.get("/private", verifyToken, (req, res) => {
  res.json({
    message: "Acceso permitido",
    user: req.user
  });
});

// LOGOUT
router.post("/logout", (req, res) => {
  res.clearCookie("token");
  res.json({
    message: "Sesión cerrada"
  });
});

module.exports = router;

