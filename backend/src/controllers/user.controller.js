const bcrypt = require("bcryptjs");
const User = require("../models/User");

const getProfile = async (req, res, next) => {
  try {
    const user = await User.findById(req.user.id).select("-password");

    if (!user) {
      return res.status(404).json({ message: "Usuario no encontrado" });
    }

    return res.status(200).json(user);
  } catch (error) {
    console.error("ERROR GET PROFILE:", error);
    next(error);
  }
};

const updateProfile = async (req, res, next) => {
  try {
    const { username, email, password } = req.body;

    const user = await User.findById(req.user.id);

    if (!user) {
      return res.status(404).json({ message: "Usuario no encontrado" });
    }

    if (username && username.trim().length < 3) {
      return res
        .status(400)
        .json({ message: "Username mínimo 3 caracteres" });
    }

    if (email && !/\S+@\S+\.\S+/.test(email)) {
      return res.status(400).json({ message: "Email inválido" });
    }

    if (password && password.length < 6) {
      return res
        .status(400)
        .json({ message: "Password mínimo 6 caracteres" });
    }

    if (email && email.trim().toLowerCase() !== user.email) {
      const exists = await User.findOne({
        email: email.trim().toLowerCase(),
      });

      if (exists) {
        return res.status(400).json({ message: "El email ya existe" });
      }
    }

    if (username) user.username = username.trim();
    if (email) user.email = email.trim().toLowerCase();

    if (password && password.trim()) {
      user.password = await bcrypt.hash(password, 10);
    }

    await user.save();

    return res.status(200).json({
      message: "Usuario actualizado correctamente",
      user: {
        id: user._id,
        username: user.username,
        email: user.email,
      },
    });
  } catch (error) {
    console.error("ERROR UPDATE PROFILE:", error);
    next(error);
  }
};

const deleteProfile = async (req, res, next) => {
  try {
    const user = await User.findByIdAndDelete(req.user.id);

    if (!user) {
      return res.status(404).json({ message: "Usuario no encontrado" });
    }

    return res.status(200).json({ message: "Usuario eliminado correctamente" });
  } catch (error) {
    console.error("ERROR DELETE PROFILE:", error);
    next(error);
  }
};

module.exports = {
  getProfile,
  updateProfile,
  deleteProfile,
};