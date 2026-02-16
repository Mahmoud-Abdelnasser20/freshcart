"use client";

import { faSpinner, faKey } from "@fortawesome/free-solid-svg-icons";
import { FontAwesomeIcon } from "@fortawesome/react-fontawesome";
import Link from "next/link";
import { SubmitHandler, useForm } from "react-hook-form";
import { zodResolver } from "@hookform/resolvers/zod";
import { ResetPasswordFormValues, resetPasswordSchema } from "../../schemas/reset-password.schema";
import resetPasswordAction from "../../server/reset-password.actions";
import { toast } from "react-toastify";
import { useRouter } from "next/navigation";

export default function ResetPasswordForm() {
  const router = useRouter();

  const {
    register,
    handleSubmit,
    formState: { errors, isSubmitting },
    setError,
  } = useForm<ResetPasswordFormValues>({
    defaultValues: {
      resetCode: "",
      email: "",
      newPassword: "",
      rePassword: "",
    },
    resolver: zodResolver(resetPasswordSchema),
    mode: "onSubmit",
    reValidateMode: "onChange",
  });

  const onSubmit: SubmitHandler<ResetPasswordFormValues> = async (values) => {
    try {
      const response = await resetPasswordAction(values);

      if (response.success) {
        toast.success(response.message);
        setTimeout(() => {
          router.push("/login");
        }, 2000);
      } else {
        if (response.errors) {
          Object.keys(response.errors).forEach((key) => {
            setError(key as keyof ResetPasswordFormValues, {
              message: response.errors![key],
            });
          });
        } else {
          toast.error(response.message);
        }
      }
    } catch (error) {
      console.log("ERROR: " + error);
      toast.error("An unexpected error occurred");
    }
  };

  return (
    <div className="px-6 py-12 space-y-8 shadow-xl rounded-xl">
      <div className="text-center">
        <div className="w-16 h-16 bg-green-100 rounded-full flex items-center justify-center text-primary-600 text-2xl mx-auto mb-4">
          <FontAwesomeIcon icon={faKey} />
        </div>
        <h2 className="text-3xl font-semibold">Reset Your Password</h2>
        <p className="mt-1">Enter the code from your email and set a new password</p>
      </div>

      <form className="space-y-6" onSubmit={handleSubmit(onSubmit)}>
        <div className="reset-code flex flex-col">
          <label htmlFor="resetCode">Reset Code*</label>
          <input
            type="text"
            id="resetCode"
            placeholder="Enter code"
            className="form-control text-center text-2xl tracking-widest"
            maxLength={6}
            {...register("resetCode")}
          />
          {errors.resetCode && (
            <p className="text-red-500 mt-0.5">*{errors.resetCode.message}</p>
          )}
          <p className="text-sm text-gray-600 mt-1">
            Check your email for the code
          </p>
        </div>

        <div className="email flex flex-col">
          <label htmlFor="email">E-Mail*</label>
          <input
            type="email"
            id="email"
            placeholder="Enter your E-Mail"
            className="form-control"
            {...register("email")}
          />
          {errors.email && (
            <p className="text-red-500 mt-0.5">*{errors.email.message}</p>
          )}
        </div>

        <div className="password flex flex-col">
          <label htmlFor="newPassword">New Password*</label>
          <input
            type="password"
            id="newPassword"
            placeholder="Enter a strong password"
            className="form-control"
            {...register("newPassword")}
          />
        </div>

        {errors.newPassword ? (
          <p className="text-red-500 mt-0.5">*{errors.newPassword.message}</p>
        ) : (
          <p className="text-sm -mt-2">
            Must be at least 8 characters with uppercase, lowercase, numbers and symbols.
          </p>
        )}

        <div className="repassword flex flex-col">
          <label htmlFor="rePassword">Confirm Password*</label>
          <input
            type="password"
            id="rePassword"
            placeholder="Repeat your password"
            className="form-control"
            {...register("rePassword")}
          />
          {errors.rePassword && (
            <p className="text-red-500 mt-0.5">*{errors.rePassword.message}</p>
          )}
        </div>

        <button
          type="submit"
          disabled={isSubmitting}
          className="btn w-full bg-primary-600 hover:bg-primary-700 text-white flex items-center justify-center gap-2 cursor-pointer disabled:cursor-not-allowed"
        >
          {isSubmitting ? (
            <>
              <FontAwesomeIcon icon={faSpinner} spin />
              <span>Resetting password...</span>
            </>
          ) : (
            <>
              <FontAwesomeIcon icon={faKey} />
              <span>Reset Password</span>
            </>
          )}
        </button>
      </form>

      <p className="text-center pt-7 border-t border-t-gray-300/50">
        Remember your password?{" "}
        <Link href="/login" className="text-primary-600 underline">
          Login
        </Link>
      </p>
    </div>
  );
}