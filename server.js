// server.js (root)
import express from "express";
import dotenv from "dotenv";
import cors from "cors";
import morgan from "morgan";

import connectDB from "./src/config/db.js";
import userRoutes from "./src/routes/userRoutes.js";
// (optional) contacts too if you’ve added them:
// import contactRoutes from "./src/routes/contactRoutes.js";

dotenv.config();
await connectDB(); // make sure DB connects before starting server

const app = express();
app.use(cors());
app.use(express.json());
app.use(morgan("dev"));

// required welcome route for the screenshot
app.get("/", (req, res) => {
  res.json({ message: "Welcome to My Portfolio application." });
});

// mount APIs
app.use("/api/users", userRoutes);
// app.use("/api/contacts", contactRoutes); // uncomment when ready

const PORT = process.env.PORT || 3000;
app.listen(PORT, () => console.log(`🚀 Server running on http://localhost:${PORT}`));
