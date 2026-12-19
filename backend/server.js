const express = require("express");
const dotenv = require("dotenv");
const cors = require("cors");
dotenv.config();

const app = express();
const PORT = process.env.PORT || 5000;
const connectDB = require("./config/db");
const signupRouter = require("./router/routers");
const magazineRoutes = require("./router/magazineRoutes");
const visitorRoutes = require("./router/visitorRoutes");

const defaults = [
  "https://admin.octacrestcorporate.com",
  "https://evolvemagazine.online",
  "http://localhost:5173",
  "http://localhost:3000"
];
const allowedOrigins = (process.env.ALLOWED_ORIGINS || defaults.join(","))
  .split(",").map((origin) => origin.trim()).filter(Boolean);

app.use(cors({
  origin(origin, callback) {
    if (!origin || allowedOrigins.includes(origin)) return callback(null, true);
    return callback(new Error("CORS policy violation: origin not allowed"));
  },
  methods: ["GET", "POST", "PUT", "PATCH", "DELETE", "OPTIONS"],
  allowedHeaders: ["Content-Type", "Authorization", "Accept", "X-Admin-Api-Key"],
  credentials: true
}));
app.use(express.json({ limit: "2mb" }));
app.use(express.urlencoded({ extended: true, limit: "2mb" }));

app.use("/auth", signupRouter);
app.use("/auth/magazines", magazineRoutes);
app.use("/api/visitors", visitorRoutes);

app.get("/", (req, res) => res.send("E-Volve API is running."));

app.use((err, req, res, next) => {
  if (err && err.message === "CORS policy violation: origin not allowed") {
    return res.status(403).json({ message: "Origin not allowed." });
  }
  if (err && err.name === "MulterError") {
    return res.status(400).json({ message: "Upload rejected.", code: err.code });
  }
  if (err && err.message === "Only a PDF file is allowed.") {
    return res.status(400).json({ message: err.message });
  }
  console.error("Request error:", err.message);
  return res.status(500).json({ message: "Internal server error." });
});

async function startServer() {
  try {
    await connectDB();
    app.listen(PORT, () => console.log(`E-Volve API listening on port ${PORT}`));
  } catch (error) {
    console.error("Server startup failed:", error.message);
    process.exit(1);
  }
}
startServer();
