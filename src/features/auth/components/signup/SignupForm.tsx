"use client";
import { faSpinner, faUserPlus } from "@fortawesome/free-solid-svg-icons";
import { FontAwesomeIcon } from "@fortawesome/react-fontawesome";
import Link from "next/link";
import { SubmitHandler, useForm } from "react-hook-form";
import { useState, useEffect } from "react";

import { zodResolver } from "@hookform/resolvers/zod";
import { SignupFormValues, signupSchema } from "../../schemas/signup.schema";
import signupAction from "../../server/signup.actions";
import { toast } from "react-toastify";
import { useRouter } from "next/navigation";

export default function SignupForm() {
  const router = useRouter();
  const [passwordStrength, setPasswordStrength] = useState({
    score: 0,
    label: "",
    color: "bg-gray-300",
    width: "w-0",
  });

  const {
    register,
    handleSubmit,
    setError,
    watch,
    formState: { errors, isSubmitting },
  } = useForm<SignupFormValues>({
    defaultValues: {
      name: "",
      email: "",
      password: "",
      rePassword: "",
      phone: "",
      terms: false,
    },
    resolver: zodResolver(signupSchema),
    mode: "onSubmit",
    reValidateMode: "onChange",
  });

  const password = watch("password");

  // Calculate password strength
  useEffect(() => {
    if (!password) {
      setPasswordStrength({
        score: 0,
        label: "",
        color: "bg-gray-300",
        width: "w-0",
      });
      return;
    }

    let score = 0;

    // Length check
    if (password.length >= 8) score++;
    if (password.length >= 12) score++;

    // Has lowercase
    if (/[a-z]/.test(password)) score++;

    // Has uppercase
    if (/[A-Z]/.test(password)) score++;

    // Has number
    if (/[0-9]/.test(password)) score++;

    // Has special character
    if (/[#?!@$ %^&*-]/.test(password)) score++;

    // Determine strength
    let label = "";
    let color = "";
    let width = "";

    if (score <= 2) {
      label = "Weak";
      color = "bg-red-500";
      width = "w-1/4";
    } else if (score <= 4) {
      label = "Medium";
      color = "bg-yellow-500";
      width = "w-2/4";
    } else if (score === 5) {
      label = "Strong";
      color = "bg-blue-500";
      width = "w-3/4";
    } else {
      label = "Very Strong";
      color = "bg-green-500";
      width = "w-full";
    }

    setPasswordStrength({ score, label, color, width });
  }, [password]);
  const onSubmit: SubmitHandler<SignupFormValues> = async (values) => {
    try {
      const response = await signupAction(values);
      if (response.success) {
        toast.success(response.message);
        setTimeout(() => {
          router.push("/login");
        }, 2000);
      } else {
        if (response.errors) {
          Object.keys(response.errors).forEach((key) => {
            setError(key as keyof SignupFormValues, {
              message: (response.errors as Record<string, string>)[key],
            });
          });
        }
      }
    } catch (error) {
      console.log("ERROR: " + error);
    }
  };
  return (
    <div className="px-6 py-12 space-y-8 shadow-xl rounded-xl">
      <div className="text-center">
        <h2 className="text-3xl font-semibold">Create Your Account</h2>
        <p className="mt-1">Start your fresh journey with us today</p>
      </div>

      <form className="space-y-6" onSubmit={handleSubmit(onSubmit)}>
        <div className="name flex flex-col">
          <label htmlFor="name">Name*</label>
          <input
            type="text"
            id="name"
            placeholder="Ali"
            className="form-control"
            {...register("name")}
          />
          {errors.name && (
            <p className="text-red-500 mt-0.5">*{errors.name.message}</p>
          )}
        </div>

        <div className="email flex flex-col">
          <label htmlFor="email">E-Mail*</label>
          <input
            type="email"
            id="email"
            placeholder="ali.route@gmail.com"
            className="form-control"
            {...register("email")}
          />
          {errors.email && (
            <p className="text-red-500 mt-0.5">*{errors.email.message}</p>
          )}
        </div>

        <div className="phone flex flex-col">
          <label htmlFor="phone">Phone Number*</label>
          <input
            type="tel"
            id="phone"
            placeholder="+2 010 9751 4862"
            className="form-control"
            {...register("phone")}
          />
          {errors.phone && (
            <p className="text-red-500 mt-0.5">*{errors.phone.message}</p>
          )}
        </div>

        <div className="password flex flex-col">
          <label htmlFor="password">Password*</label>
          <input
            type="password"
            id="password"
            placeholder="Enter a strong password"
            className="form-control"
            {...register("password")}
          />
        </div>

        <div className="password-strength flex gap-2 items-center">
          <div className="bar w-full h-2 bg-gray-200 rounded-xl overflow-hidden">
            <div
              className={`progress ${passwordStrength.width} ${passwordStrength.color} h-full transition-all duration-300`}
            ></div>
          </div>
          {passwordStrength.label && (
            <span
              className={`text-sm font-medium whitespace-nowrap ${
                passwordStrength.color === "bg-red-500"
                  ? "text-red-500"
                  : passwordStrength.color === "bg-yellow-500"
                    ? "text-yellow-500"
                    : passwordStrength.color === "bg-blue-500"
                      ? "text-blue-500"
                      : "text-green-500"
              }`}
            >
              {passwordStrength.label}
            </span>
          )}
        </div>

        {errors.password ? (
          <p className="text-red-500 mt-0.5">*{errors.password.message}</p>
        ) : (
          <p className="text-sm -mt-2">
            Must be at least 8 characters with numbers and symbols.
          </p>
        )}

        <div className="repassword flex flex-col">
          <label htmlFor="repassword">Confirm Password*</label>
          <input
            type="password"
            id="repassword"
            placeholder="Repeat your password"
            className="form-control"
            {...register("rePassword")}
          />
          {errors.rePassword && (
            <p className="text-red-500 mt-0.5">*{errors.rePassword.message}</p>
          )}
        </div>

        <div className="terms flex gap-2 items-center">
          <input
            type="checkbox"
            id="terms"
            className="accent-primary-600"
            {...register("terms")}
          />
          <label htmlFor="terms">
            I agree to the{" "}
            <Link href="/terms" className="text-primary-600 underline">
              Terms of Service
            </Link>{" "}
            and{" "}
            <Link href="/privacy-policy" className="text-primary-600 underline">
              Privacy Policy
            </Link>
          </label>
        </div>
        {errors.terms && (
          <p className="text-red-500 mt-0.5">*{errors.terms.message}</p>
        )}

        <button
          type="submit"
          disabled={isSubmitting}
          className="btn w-full bg-primary-600 hover:bg-primary-700 text-white flex items-center justify-center gap-2 cursor-pointer disabled:cursor-not-allowed"
        >
          {isSubmitting ? (
            <>
              <FontAwesomeIcon icon={faSpinner} spin />
              <span>Creating an account</span>
            </>
          ) : (
            <>
              <FontAwesomeIcon icon={faUserPlus} />
              <span>Create my account</span>
            </>
          )}
        </button>
      </form>

      <p className="text-center pt-7 border-t border-t-gray-300/50">
        Already have an account?{" "}
        <Link href="/login" className="text-primary-600 underline">
          Login
        </Link>
      </p>
    </div>
  );
}
