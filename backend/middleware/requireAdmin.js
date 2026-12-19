const crypto = require("crypto");

module.exports = function requireAdmin(req, res, next) {
  const configuredKey = process.env.ADMIN_API_KEY;
  if (!configuredKey || configuredKey.length < 32) {
    return res.status(503).json({ message: "Admin access is not configured." });
  }
  const suppliedKey = req.get("X-Admin-Api-Key") || "";
  const expected = Buffer.from(configuredKey);
  const actual = Buffer.from(suppliedKey);
  if (expected.length !== actual.length || !crypto.timingSafeEqual(expected, actual)) {
    return res.status(401).json({ message: "Admin authorization required." });
  }
  return next();
};
