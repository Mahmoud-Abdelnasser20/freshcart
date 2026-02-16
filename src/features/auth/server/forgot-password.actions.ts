"use server";

import axios, { AxiosError, AxiosRequestConfig } from "axios";
import { forgotPasswordSchema } from "../schemas/forgot-password.schema";

type ForgotPasswordResponse = {
  success: boolean;
  message: string;
  errors?: Record<string, string>;
  data?: any;
};

export default async function getForgotPasswordCode(
  email: string,
): Promise<ForgotPasswordResponse> {
  const validationResult = forgotPasswordSchema.safeParse({ email });

  if (!validationResult.success) {
    const errors: Record<string, string> = {};

    validationResult.error.issues.forEach((issue) => {
      const key = issue.path[0] as string;
      const message = issue.message;

      if (!errors[key]) {
        errors[key] = message;
      }
    });

    return {
      success: false,
      message: "Validation errors",
      errors,
    };
  }

  try {
    const options: AxiosRequestConfig = {
      url: "https://ecommerce.routemisr.com/api/v1/auth/forgotPasswords",
      method: "POST",
      data: {
        email,
      },
    };

    const { data } = await axios.request(options);

    if (data.statusMsg === "success") {
      return {
        success: true,
        message: data.message || "Reset code sent to your email successfully",
        data,
      };
    }

    return {
      success: false,
      message: data.message || "Failed to send reset code",
    };
  } catch (error) {
    if (error instanceof AxiosError) {
      const errorMessage = error.response?.data?.message;

      if (errorMessage === "There is no user registered with this email") {
        return {
          success: false,
          message: "Email not found",
          errors: {
            email: "No account found with this email address",
          },
        };
      }

      if (errorMessage) {
        return {
          success: false,
          message: errorMessage,
        };
      }
    }

    return {
      success: false,
      message: "An unexpected error occurred. Please try again.",
    };
  }
}

