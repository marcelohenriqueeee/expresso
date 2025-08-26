import { z } from "zod";

const envSchema = z.object({
  PORT: z.number().default(5000),
});

export const env = envSchema.parse(process.env);
