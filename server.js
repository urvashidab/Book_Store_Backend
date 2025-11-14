import express from "express";
import mongoose from "mongoose";
import dotenv from "dotenv";
import cors from "cors";
import connectDB from "./config/db.js";
import router from "./routes/userRoutes.js";

dotenv.config(); // ✅ load env variables

const port = process.env.PORT || 8081;
const app = express();

connectDB();

// middleware to parse json
app.use(express.json());

app.use("/api/books", router);

// initialize server
app.listen(port, () => {
  console.log(`Server is running on http://localhost:${port}`);
});
