const User = require("../models/User");
const asyncHandler = require("../utils/asyncHandler");

const getProfile = asyncHandler(async (req, res) => {
  const user = await User.findById(req.user.id).select("-password");
  return user
    ? res.status(200).json(user)
    : res.status(404).json({ message: "Usuario no encontrado" });
});

const updateProfile = asyncHandler(async (req, res) => {
  const { username, email, password } = req.body;
  const user = await User.findById(req.user.id);

  if (!user) {
    return res.status(404).json({ message: "Usuario no encontrado" });
  }

  if (email && email !== user.email && (await User.findOne({ email }))) {
    return res.status(400).json({ message: "El email ya existe" });
  }

  if (username) user.username = username;
  if (email) user.email = email;
  if (password) user.password = password;

  await user.save();

  return res.status(200).json({
    message: "Usuario actualizado correctamente",
    user: { id: user._id, username: user.username, email: user.email },
  });
});

const deleteProfile = asyncHandler(async (req, res) => {
  const user = await User.findByIdAndDelete(req.user.id);
  return user
    ? res.status(200).json({ message: "Usuario eliminado correctamente" })
    : res.status(404).json({ message: "Usuario no encontrado" });
});

module.exports = { getProfile, updateProfile, deleteProfile };