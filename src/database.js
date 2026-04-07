import mysql2 from "mysql2/promise";
import env from "./config.js";

let connection;

export async function getConnection() {
  if (!connection) {
    try {
      connection = await mysql2.createConnection({
        uri: env.DATABASE_URL,
      });
      console.log("Database connected successfully");
    } catch (error) {
      console.error("Database connection failed:", error.message);
      throw error;
    }
  }
  return connection;
}

export async function queryDatabase(sql, params = []) {
  try {
    const conn = await getConnection();
    const [results] = await conn.execute(sql, params);
    return { success: true, data: results };
  } catch (error) {
    console.error("Query error:", error.message);
    return { success: false, error: error.message, data: [] };
  }
}

export async function closeConnection() {
  if (connection) {
    await connection.end();
    connection = null;
  }
}
