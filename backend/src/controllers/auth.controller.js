const User = require("../models/User");
const generateToken = require("../utils/generateToken");
const asyncHandler = require("../utils/asyncHandler");

const authResponse = (res, user, message, statusCode = 200) =>
  res.status(statusCode).json({
    message,
    token: generateToken(user._id),
    user: { id: user._id, username: user.username, email: user.email },
  });

const register = asyncHandler(async (req, res) => {
  const { username, email, password } = req.body;

  if (await User.findOne({ email })) {
    return res.status(400).json({ message: "El email ya existe" });
  }

  const user = await User.create({ username, email, password });
  return authResponse(res, user, "Usuario creado correctamente", 201);
});

const login = asyncHandler(async (req, res) => {
  const { email, password } = req.body;
  const user = await User.findOne({ email });

  if (!user || !(await user.matchPassword(password))) {
    return res.status(400).json({ message: "Credenciales inválidas" });
  }

  return authResponse(res, user, "Login exitoso");
});

module.exports = { register, login };