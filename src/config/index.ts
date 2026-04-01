import dotenv from "dotenv";
import path from "path";
dotenv.config({ path: path.join(__dirname, "../../.env") });
// src/config/index.ts
export default {
  isDev: process.env.NODE_ENV !== "production",
  logDir: "logs",
};