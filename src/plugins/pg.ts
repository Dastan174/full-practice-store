import pkg from "pg";

export const pool = new pkg.Pool({
  database: "practice-store",
  host: "localhost",
  port: 5432,
  password: "0809",
  user: "postgres",
});

pool.connect().then(() => {
  console.log("Connected to database ");
});
