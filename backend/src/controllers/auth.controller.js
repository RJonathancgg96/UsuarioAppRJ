const bcrypt = require("bcryptjs");
const { z } = require('zod');
const User = require('../models/User');
const generateToken = require('../utils/generateToken');

const registerSchema = z.object({
    username: z.string().min(3, "Username mínimo 3 caracteres"),
    email: z.email("Email inválido"),
    password: z.string().min(6, "Password mínimo 6 caracteres"),
});

const loginSchema = z.object({
    email: z.email("Email inválido"),
    password: z.string().min(6, "Password mínimo 6 caracteres"),
});

const register = async (req, res, next) => {
  try {
    const data = registerSchema.parse(req.body);

    const exists = await User.findOne({ email: data.email });
    if (exists) {
      return res.status(400).json({ message: "El email ya existe" });
    }

    const hashedPassword = await bcrypt.hash(data.password, 10);

    const user = await User.create({
      username: data.username,
      email: data.email,
      password: hashedPassword,
    });

    return res.status(201).json({
      message: "Usuario creado correctamente",
      token: generateToken(user._id),
      user: {
        id: user._id,
        username: user.username,
        email: user.email,
      },
    });
  } catch (error) {
    next(error);
  }
};

const login = async (req, res, next) => {
    try {
        const data = loginSchema.parse(req.body);

        const user = await User.findOne({ email: data.email });
        if (!user) {
            return res.status(400).json({ message: "Credenciales inválidas" });
        }
        console.log("USER PASSWORD:", user.password);
        if (!user.password) {
        return res.status(400).json({
            message: "El usuario no tiene contraseña válida, regístralo de nuevo",
        });
        }

        const isMatch = await bcrypt.compare(data.password, user.password);
        if (!isMatch) {
            return res.status(400).json({ message: "Credenciales inválidas" });
        }
        console.log("USER PASSWORD:", user.password);
        return res.status(200).json({
            message: "Login exitoso",
            token: generateToken(user._id),
            user: {
                id: user._id,
                username: user.username,
                email: user.email,
            },
        });
    } catch (error) {
        console.error("ERROR EN LOGIN:", error);
        next(error);
    }
};

module.exports = { register, login };