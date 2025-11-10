// import express from "express";
// import dotenv from "dotenv";
// import cors from "cors";
// import authRoutes from "./Routes/authRoutes.js";
// import connectDB from "./config/db.js";

// connectDB(); 

// dotenv.config();


// import express from "express";

// const app = express();
// const PORT = 5000;

// app.get("/", (req, res) => {
//   res.send("Server is running");
// });

// app.listen(PORT, () => {
//   console.log(`Server running on port ${PORT}`);
// });
// // const app = express();

// // // ✅ Middleware
// app.use(cors());
// app.use(express.json());

// // // ✅ Connect to Database (with error handling)
// // try {
// //   await connectDB();
// //   console.log("✅ MongoDB connection successful");
// // } catch (error) {
// //   console.error("❌ MongoDB connection failed:", error.message);
// //   process.exit(1); // Stop server if DB fails
// // }

// // // ✅ Basic route to check if server is working
// // app.get("/", (req, res) => {
// //   res.status(200).json({ message: "🚀 API is running smoothly!" });
// // });

// // // ✅ Auth routes
// // app.use("/api/auth", authRoutes);

// // // ✅ 404 route handler
// // app.use((req, res) => {
// //   res.status(404).json({ error: "Route not found" });
// // });

// // // ✅ Global error handler
// // app.use((err, req, res, next) => {
// //   console.error("🔥 Error:", err.stack);
// //   res.status(500).json({ error: "Something went wrong!" });
// // });

// // // ✅ Start server safely
// // const PORT = process.env.PORT || 5000;
// // app.listen(PORT, () => {
// //   console.log(`🌍 Server running on port ${PORT}`);
// // });


//......................new code
// server.js
import express from "express";
import dotenv from "dotenv";
import cors from "cors";
import authRoutes from "./Routes/authRoutes.js"; // your auth routes
import connectDB from "./config/db.js"; // your DB connection function

// Load environment variables
dotenv.config();

// Connect to MongoDB
connectDB();

// Initialize Express
const app = express();
const PORT = process.env.PORT || 5000;

// ✅ Middleware
app.use(cors());
app.use(express.json());

// ✅ Basic route to check if server is running
app.get("/", (req, res) => {
  res.status(200).json({ message: "🚀 Server is running!" });
});

// ✅ Auth routes
app.use("/api/auth", authRoutes);

// ✅ 404 route handler
app.use((req, res) => {
  res.status(404).json({ error: "Route not found" });
});

// ✅ Global error handler
app.use((err, req, res, next) => {
  console.error("🔥 Error:", err.stack);
  res.status(500).json({ error: "Something went wrong!" });
});

// ✅ Start server
app.listen(PORT, () => {
  console.log(`🌍 Server running on port ${PORT}`);
});

