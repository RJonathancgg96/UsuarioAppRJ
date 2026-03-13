const { z } = require("zod");

const authSchema = z.object({
  email: z.string().trim().email("Email inválido"),
  password: z.string().min(6, "Password mínimo 6 caracteres"),
});

const registerSchema = authSchema.extend({
  username: z.string().trim().min(3, "Username mínimo 3 caracteres"),
});

module.exports = { authSchema, registerSchema };