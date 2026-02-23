import { pool } from "../plugins/pg";
import bcrypt from "bcryptjs";
import { createToken } from "../utils/createToken";
import { apiErrors } from "../utils/apiErrors";

export const registerService = async (email: string, password: string) => {
  const hashPassword = await bcrypt.hash(password, 8);
  const response = await pool.query(
    `
    INSERT INTO users 
    (email, password)
    VALUES ($1, $2)
    RETURNING *
    `,
    [email, hashPassword],
  );

  return {
    email,
    registered_at: response.rows[0].registered_at,
  };
};

export const loginService = async (email: string, password: string) => {
  const response = await pool.query(`SELECT * FROM users WHERE email=$1`, [
    email,
  ]);

  if (!response.rows[0]) {
    throw apiErrors.conflict("This email is not registered in base");
  }

  const isMatchPassword = await bcrypt.compare(
    password,
    response.rows[0].password,
  );

  if (!isMatchPassword) {
    throw apiErrors.badRequest("Password is wrong");
  }

  const token = createToken({ email, password: response.rows[0].password });

  return {
    email,
    token,
  };
};
