import pkg from "pg";
import { config } from "dotenv";
config({ path: "./config/config.env" });

const { Client } = pkg;

const database = new Client({
  user: process.env.DB_USER,
  host: process.env.DB_HOST,
  database: process.env.DB_NAME,
  password: process.env.DB_PASSWORD,
  port: process.env.DB_PORT,
});

export const connectDatabase = async () => {
  try {
    await database.connect();
    console.log("Connected to the database successfully");
  } catch (error) {
    console.error("Database connection failed:", error);
    console.log("Database config:", {
      user: process.env.DB_USER,
      host: process.env.DB_HOST,
      database: process.env.DB_NAME,
      password: process.env.DB_PASSWORD ? "***" : "undefined",
      port: process.env.DB_PORT,
    });
    process.exit(1);
  }
};

export default database;
