const jwt = require("jsonwebtoken");

const authMiddleware = (req) => {
  const authHeader = req.headers.authorization;

  if (!authHeader) return null;

  try {
    const token = authHeader.replace("Bearer ", "");
    return jwt.verify(token, "SECRET_KEY");
  } catch (err) {
    return null;
  }
};

module.exports = authMiddleware;
