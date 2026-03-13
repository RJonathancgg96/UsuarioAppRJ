const { z } = require("zod");

const updateProfileSchema = z
  .object({
    username: z.string().trim().min(3, "Username mínimo 3 caracteres").optional(),
    email: z.string().trim().email("Email inválido").optional(),
    password: z.string().min(6, "Password mínimo 6 caracteres").optional(),
  })
  .refine((data) => Object.keys(data).length > 0, {
    message: "Debes enviar al menos un campo para actualizar",
  });

module.exports = { updateProfileSchema };