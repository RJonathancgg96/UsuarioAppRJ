const router = require("express").Router();
const protect = require("../middleware/auth.middleware");
const validate = require("../middleware/validate.middleware");
const { updateProfileSchema } = require("../schemas/user.schema");
const {
  getProfile,
  updateProfile,
  deleteProfile,
} = require("../controllers/user.controller");

router
  .route("/profile")
  .get(protect, getProfile)
  .put(protect, validate(updateProfileSchema), updateProfile)
  .delete(protect, deleteProfile);

module.exports = router;