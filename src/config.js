import dotenv from "dotenv";
dotenv.config();
console.log(process.env.DATABASE_URL);
const env = {
  DATABASE_URL: process.env.DATABASE_URL,
};

export default env;
