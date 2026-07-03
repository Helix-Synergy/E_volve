const express = require("express");
const app = express();
const dotenv = require("dotenv");
dotenv.config();
const cors = require("cors")
const signuprouter = require("./router/routers")
// db connection
const connectDB = require("./config/db");
connectDB();
// middleware
app.use(express.json());
app.use(express.urlencoded({ extended: true }));

const allowedOrigins = [
  'https://admin.octacrestcorporate.com',
  'https://evolvemagazine.online',
  'http://localhost:5173',
  'http://localhost:3000'
];

const corsOptions = {
  origin: function (origin, callback) {
    if (!origin || allowedOrigins.includes(origin)) {
      callback(null, true);
    } else {
      callback(new Error('CORS policy violation: origin not allowed'));
    }
  },
  methods: ['GET', 'POST', 'PUT', 'PATCH', 'DELETE', 'OPTIONS'],
  allowedHeaders: ['Content-Type', 'Authorization', 'Accept'],
  credentials: true,
};

app.use(cors(corsOptions));
app.options(/.*/, cors(corsOptions));

// routes
app.use("/auth", signuprouter);
const magazineRoutes = require("./router/magazineRoutes");
app.use("/auth/magazines", magazineRoutes);
const visitorRoutes = require("./router/visitorRoutes");
app.use("/api/visitors", visitorRoutes);

app.use((err, req, res, next) => {
  console.error("Global Error Handler:", JSON.stringify(err, null, 2), err.message, err.stack);
  res.status(500).json({ message: "Internal Server Error", error: err.message });
});
// server
app.listen(process.env.PORT, () => { console.log("Sever is running") })