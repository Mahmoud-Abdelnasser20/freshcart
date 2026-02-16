"use server";

import axios, { AxiosError, AxiosRequestConfig } from "axios";
import {
  ResetPasswordFormValues,
  resetPasswordSchema,
} from "../schemas/reset-password.schema";

type ResetPasswordResponse = {
  success: boolean;
  message: string;
  errors?: Record<string, string>;
  data?: any;
};

export default async function resetPasswordAction(
  values: ResetPasswordFormValues,
): Promise<ResetPasswordResponse> {
  const validationResult = resetPasswordSchema.safeParse(values);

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
    const verifyOptions: AxiosRequestConfig = {
      url: "https://ecommerce.routemisr.com/api/v1/auth/verifyResetCode",
      method: "POST",
      data: {
        resetCode: values.resetCode,
      },
    };

    const verifyResponse = await axios.request(verifyOptions);

    if (verifyResponse.data.status !== "Success") {
      return {
        success: false,
        message: "Invalid or expired reset code",
        errors: {
          resetCode: "The code you entered is invalid or has expired",
        },
      };
    }

    const resetOptions: AxiosRequestConfig = {
      url: "https://ecommerce.routemisr.com/api/v1/auth/resetPassword",
      method: "PUT",
      data: {
        email: values.email,
        newPassword: values.newPassword,
      },
    };

    const { data } = await axios.request(resetOptions);

    if (data.token) {
      return {
        success: true,
        message:
          "Password reset successfully! Please login with your new password.",
        data,
      };
    }

    return {
      success: false,
      message: data.message || "Failed to reset password",
    };
  } catch (error) {
    if (error instanceof AxiosError) {
      const errorMessage = error.response?.data?.message;
      if (
        errorMessage === "Invalid reset code" ||
        errorMessage === "Reset code is invalid or has expired"
      ) {
        return {
          success: false,
          message: "Invalid reset code",
          errors: {
            resetCode: "The code you entered is invalid or has expired",
          },
        };
      }
      if (errorMessage === "reset code not verified") {
        return {
          success: false,
          message: "Reset code not verified",
          errors: {
            resetCode: "Please enter a valid reset code",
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
