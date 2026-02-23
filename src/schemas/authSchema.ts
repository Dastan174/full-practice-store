import { z } from "zod";

export const authSchema = z.object({
  email: z.string().email("email invalid"),
  password: z.string().min(8, "Password too short"),
});
