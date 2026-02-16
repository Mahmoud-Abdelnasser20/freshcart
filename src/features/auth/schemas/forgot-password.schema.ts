import { z } from "zod";

export const forgotPasswordSchema = z.object({
  email: z
    .string()
    .nonempty("E-Mail is required")
    .pipe(z.email("Invalid E-Mail Address")),
});

export type ForgotPasswordFormValues = z.infer<typeof forgotPasswordSchema>;