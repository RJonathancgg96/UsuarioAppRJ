const router = require("express").Router();
const { register, login } = require("../controllers/auth.controller");
const validate = require("../middleware/validate.middleware");
const { authSchema, registerSchema } = require("../schemas/auth.schema");

router.post("/register", validate(registerSchema), register);
router.post("/login", validate(authSchema), login);

module.exports = router;