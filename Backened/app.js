import express from "express";
import cookieParser from "cookie-parser";
import mongoose from "mongoose";
import cors from "cors";
import dotenv from "dotenv";
import dbconnect from "./db.js";
import usermodel from "./models/schema.js"
import jobmodel from "./models/company.js"
import companymodel from "./models/company.model.js"
// import applicationmodel from "./models/application.js"
import userouter from "./routes/user.route.js";
import companyrouter from "./routes/company.route.js";
import jobrouter from "./routes/job.route.js";
import applicationrouter from "./routes/application.route.js";


dotenv.config();
dbconnect();
// Connect to MongoDB
mongoose.connect(process.env.MONGODB_URL)
  .then(() => {
    console.log("Connected to your database");
  })
  .catch((error) => {
    console.error("Database connection error:", error);
  });




const app = express();

// Middleware
app.use(express.json());
app.use(express.urlencoded({ extended: true }));
app.use(cookieParser());

// CORS configuration
const cookieOptions = {
  origin: "http://localhost:5174", // Fixed the URL
  credentials: true,
};
app.use(cors(cookieOptions));

//apibuilt
app.use("/api/v1/user",userouter) ;
app.use("/api/v1/company",companyrouter) ;
app.use("/api/v1/job",jobrouter) ;
app.use("/api/v1/application",applicationrouter) ;
// "http://localhost:3000/api/v1/user/register"

// Define routes
app.get("/home", (req, res) => {
  return res.status(200).json({
    message: "I am coming",
    success: true,
  });
});

// Start the server
const PORT = 3000;
app.listen(PORT, () => {
  console.log(`Server is running on port ${PORT}`);
});