import mysql2 from "mysql2/promise";
import env from "./src/config.js";

const connection = mysql2.createConnection({ uri: env.DATABASE_URL });

connection.then((conn) => {
  console.log("Connected to the database!");
  conn.end();
});

export default connection;
