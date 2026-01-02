const express = require("express");
const router = express.Router();
const userModel = require("../data/users");

// простий fake token
const generateToken = (userId) => {
  return `fake-jwt-token-${userId}-${Date.now()}`;
};

// middleware перевірки токена
const authenticateToken = (req, res, next) => {
  const authHeader = req.headers["authorization"];
  const token = authHeader && authHeader.split(" ")[1];

  if (!token) {
    return res.status(401).json({
      success: false,
      message: "Токен не надано"
    });
  }

  const user = userModel.verifyToken(token);
  if (!user) {
    return res.status(401).json({
      success: false,
      message: "Невірний токен"
    });
  }

  req.user = user;
  next();
};

// REGISTER
router.post("/register", (req, res) => {
  const { username, email, password } = req.body;

  if (!username || !email || !password) {
    return res.status(400).json({
      success: false,
      message: "Заповніть всі поля"
    });
  }

  const exists = userModel.findByEmail(email);
  if (exists) {
    return res.status(400).json({
      success: false,
      message: "Користувач вже існує"
    });
  }

  const newUser = userModel.create({ username, email, password });
  const token = generateToken(newUser.id);
  userModel.saveToken(newUser.id, token);

  res.status(201).json({
    success: true,
    token,
    user: newUser
  });
});

// LOGIN
router.post("/login", (req, res) => {
  const { email, password } = req.body;

  if (!email || !password) {
    return res.status(400).json({
      success: false,
      message: "Введіть email і пароль"
    });
  }

  const user = userModel.findByEmail(email);
  if (!user || !userModel.checkPassword(user, password)) {
    return res.status(401).json({
      success: false,
      message: "Невірні дані"
    });
  }

  const token = generateToken(user.id);
  userModel.saveToken(user.id, token);

  const { password: _, ...safeUser } = user;

  res.json({
    success: true,
    token,
    user: safeUser
  });
});

// PROFILE
router.get("/profile", authenticateToken, (req, res) => {
  res.json({
    success: true,
    user: req.user
  });
});

module.exports = router;
