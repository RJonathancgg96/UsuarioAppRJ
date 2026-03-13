const jwt = require("jsonwebtoken");

const protect = (req, res, next) => {
  const auth = req.headers.authorization;
  console.log("AUTH HEADER:", auth);

  if (!auth || !auth.startsWith("Bearer ")) {
    return res.status(401).json({ message: "No autorizado" });
  }

  try {
    const token = auth.split(" ")[1];
    console.log("TOKEN RECIBIDO:", token);
    console.log("JWT_SECRET EXISTE:", !!process.env.JWT_SECRET);

    const decoded = jwt.verify(token, process.env.JWT_SECRET);
    console.log("TOKEN DECODIFICADO:", decoded);

    req.user = decoded;
    next();
  } catch (error) {
    console.error("ERROR VERIFY TOKEN:", error.message);
    return res.status(401).json({ message: "Token inválido" });
  }
};

module.exports = protect;