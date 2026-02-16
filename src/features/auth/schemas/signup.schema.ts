import { z } from "zod";

const passwordRegex =
  /^(?=.*?[A-Z])(?=.*?[a-z])(?=.*?[0-9])(?=.*?[#?!@$ %^&*-]).{8,}$/;

export const signupSchema = z
  .object({
    name: z
      .string()
      .nonempty("Name is required")
      .min(3, "Name must be at least 3 characters long")
      .max(25, "Name must be at most 25 characters long"),
    email: z
      .string()
      .nonempty("E-Mail is required")
      .pipe(z.email("Invalid E-Mail address")),
    password: z
      .string()
      .nonempty("Password is required")
      .min(8, "Password must be at least 8 characters long")
      .regex(
        passwordRegex,
        "Password must be at minimum eight characters, at least one upper case English letter, one lower case English letter, one number and one special character",
      ),
    rePassword: z.string().nonempty("Confirm password is required"),
    phone: z
      .string()
      .nonempty("Phone is required")
      .regex(/^(\+2)?01[0125][0-9]{8}$/, "Only Egyptian numbers allowed")
      ,
    terms: z.boolean().refine((value) => value === true, {
      error: "You must accept the terms and conditions",
    }),
  })
  .refine((data) => data.password === data.rePassword, {
    path:["rePassword"],
    error: "Password and confirm password must match",
  });

export type SignupFormValues = z.infer<typeof signupSchema>;
