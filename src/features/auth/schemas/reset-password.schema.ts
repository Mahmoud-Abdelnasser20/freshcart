import { z } from "zod";

const passwordRegex =
  /^(?=.*?[A-Z])(?=.*?[a-z])(?=.*?[0-9])(?=.*?[#?!@$ %^&*-]).{8,}$/;

export const resetPasswordSchema = z
  .object({
    resetCode: z
      .string()
      .nonempty("Reset code is required"),
    email: z
      .string()
      .nonempty("E-Mail is required")
      .pipe(z.email("Invalid E-Mail Address")),
    newPassword: z
      .string()
      .nonempty("Password is required")
      .min(8, "Password must be at least 8 characters long")
      .regex(
        passwordRegex,
        "Password must be at minimum eight characters, at least one upper case English letter, one lower case English letter, one number and one special character"
      ),
    rePassword: z.string().nonempty("Confirm password is required"),
  })
  .refine((data) => data.newPassword === data.rePassword, {
    path: ["rePassword"],
    message: "Password and confirm password must match",
  });

export type ResetPasswordFormValues = z.infer<typeof resetPasswordSchema>;