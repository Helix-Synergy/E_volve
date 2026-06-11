const express=require("express");
const app=express();
const dotenv=require("dotenv");
dotenv.config();
const cors=require("cors")
const signuprouter=require("./router/routers")
// db connection
const connectDB=require("./config/db");
connectDB();
// middleware
app.use(express.json());
app.use(express.urlencoded({ extended: true }));
app.use(cors());
// routes
app.use("/auth",signuprouter);
const magazineRoutes = require("./router/magazineRoutes");
app.use("/auth/magazines", magazineRoutes);
const visitorRoutes = require("./router/visitorRoutes");
app.use("/api/visitors", visitorRoutes);

app.use((err, req, res, next) => {
  console.error("Global Error Handler:", JSON.stringify(err, null, 2), err.message, err.stack);
  res.status(500).json({ message: "Internal Server Error", error: err.message });
});
// server
app.listen(process.env.PORT,()=>{console.log("Sever is running")})