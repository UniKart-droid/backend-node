const express = require("express");
const connectDB = require("./db/connect");
const cors = require("cors");
const authRoutes = require("./routes/authRoutes");
require("dotenv").config();

const app = express();

connectDB();
app.use(cors({
  origin: "http://localhost:5173", 
  
}));
app.use(express.json());

app.use("/api/auth", authRoutes);

app.listen(5000, () => {
  console.log("Server running on port 5000");
});