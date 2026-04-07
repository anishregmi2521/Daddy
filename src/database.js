import mysql2 from "mysql2/promise";
import env from "./config.js";

let connection;

export async function getConnection() {
  if (!connection) {
    connection = await mysql2.createConnection({
      uri: env.DATABASE_URL,
    });
  }
  return connection;
}

export async function queryDatabase(sql, params = []) {
  try {
    const conn = await getConnection();
    const [results] = await conn.execute(sql, params);
    return { success: true, data: results };
  } catch (error) {
    return { success: false, error: error.message };
  }
}

export async function closeConnection() {
  if (connection) {
    await connection.end();
    connection = null;
  }
}
