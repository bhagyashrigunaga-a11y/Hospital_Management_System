import dotenv from "dotenv";

// Load .env before importing other files
dotenv.config({ path: "./.env" });

import http from "http";
import app from "./app.js";
import connectDB from "./config/db.js";

const port = process.env.PORT || 5000;

const server = http.createServer(app);

connectDB();

server.listen(port, () => {
  console.log(`Server running on port ${port}`);
});