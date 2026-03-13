const jwt = require("jsonwebtoken");

const protect = (req, res, next) => {
  const auth = req.headers.authorization || "";

  if (!auth.startsWith("Bearer ")) {
    return res.status(401).json({ message: "No autorizado" });
  }

  try {
    req.user = jwt.verify(auth.split(" ")[1], process.env.JWT_SECRET);
    return next();
  } catch {
    return res.status(401).json({ message: "Token inválido" });
  }
};

module.exports = protect;