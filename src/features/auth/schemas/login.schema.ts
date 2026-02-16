import { z } from "zod";

export const loginSchema = z.object({
  email: z
    .string()
    .nonempty("E-Mail is required")
    .pipe(z.email("Invalid E-Mail Address")),
  password: z.string().nonempty("Password is required"),
  rememberMe: z.boolean(),
});

export type LoginFormValues = z.infer<typeof loginSchema>
