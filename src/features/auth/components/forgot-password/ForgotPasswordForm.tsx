"use client";

import { faLock, faPaperPlane, faSpinner } from "@fortawesome/free-solid-svg-icons";
import { FontAwesomeIcon } from "@fortawesome/react-fontawesome";
import Link from "next/link";
import { SubmitHandler, useForm } from "react-hook-form";
import { zodResolver } from "@hookform/resolvers/zod";
import { ForgotPasswordFormValues, forgotPasswordSchema } from "../../schemas/forgot-password.schema";
import getForgotPasswordCode from "../../server/forgot-password.actions";
import { toast } from "react-toastify";
import { useRouter } from "next/navigation";

export default function ForgotPasswordForm() {
  const router = useRouter();

  const {
    register,
    handleSubmit,
    formState: { errors, isSubmitting },
    setError,
  } = useForm<ForgotPasswordFormValues>({
    defaultValues: {
      email: "",
    },
    resolver: zodResolver(forgotPasswordSchema),
    mode: "onSubmit",
    reValidateMode: "onSubmit",
  });

  const onSubmit: SubmitHandler<ForgotPasswordFormValues> = async (values) => {
    try {
      const response = await getForgotPasswordCode(values.email);
      
      if (response.success) {
        toast.success(response.message);
        setTimeout(() => {
          router.push("/reset-password");
        }, 2000);
      } else {
        if (response.errors) {
          Object.keys(response.errors).forEach((key) => {
            setError(key as keyof ForgotPasswordFormValues, {
              message: response.errors![key],
            });
          });
        } else {
          toast.error(response.message);
        }
      }
    } catch (error) {
      console.log(error);
      toast.error("An unexpected error occurred");
    }
  };

  return (
    <div className="py-4 px-8 shadow flex flex-col w-100 gap-3 rounded-xl">
      <div className="flex flex-col gap-3 items-center justify-center">
        <div className="w-16 h-16 bg-green-100 rounded-full flex items-center justify-center text-primary-600 text-2xl">
          <FontAwesomeIcon icon={faLock} />
        </div>

        <h2 className="text-3xl font-bold">Forgot Your Password?</h2>
        <p className="text-center text-sm">
          No worries! Enter your E-Mail address and we'll send you a code to
          reset your password.
        </p>
      </div>

      <form className="flex flex-col gap-3 mt-3" onSubmit={handleSubmit(onSubmit)}>
        <div className="email flex flex-col">
          <label htmlFor="email">E-Mail Address</label>
          <input
            type="email"
            id="email"
            placeholder="Your registered E-Mail address"
            className="form-control"
            {...register("email")}
          />
          {errors.email && (
            <p className="text-red-500 mt-0.5">*{errors.email.message}</p>
          )}
        </div>

        <button
          type="submit"
          disabled={isSubmitting}
          className="btn w-full bg-primary-600 text-white flex gap-3 items-center justify-center hover:bg-primary-700 transition-colors duration-200 disabled:cursor-not-allowed"
        >
          {isSubmitting ? (
            <>
              <FontAwesomeIcon icon={faSpinner} spin />
              <span>Sending...</span>
            </>
          ) : (
            <>
              <FontAwesomeIcon icon={faPaperPlane} />
              <span>Send Reset Code</span>
            </>
          )}
        </button>

        <div className="flex justify-center items-center">
          <span>
            Remember your password?{" "}
            <Link href={"/login"} className="text-primary-600 hover:underline">
              Sign in
            </Link>
          </span>
        </div>
      </form>
    </div>
  );
}