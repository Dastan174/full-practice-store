import jwt from "jsonwebtoken";
export const SECRET_KEY = "fs-16";
interface Payload {
  email: string;
  password: string;
}
export const createToken = (payload: Payload) =>
  jwt.sign(payload, SECRET_KEY, { expiresIn: "1h" });
