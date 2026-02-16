"use client";
import { faArrowRight, faSpinner } from "@fortawesome/free-solid-svg-icons";
import { FontAwesomeIcon } from "@fortawesome/react-fontawesome";
import Link from "next/link";
import { SubmitHandler, useForm, useWatch } from "react-hook-form";
import { LoginFormValues, loginSchema } from "../../schemas/login.schema";
import { zodResolver } from "@hookform/resolvers/zod";
import loginAction from "../../server/login.actions";
import { toast } from "react-toastify";
import { useRouter } from "next/navigation";
import { setToken } from "../../server/auth.actions";
import { setAuthInfo } from "../../store/auth.slice";
import { useDispatch } from "react-redux";
import { useCart } from "@/src/features/cart/hooks/useCart";
import { useWishlist } from "@/src/features/wishlist/hooks/useWishlist";

export default function LoginForm() {
  const router = useRouter();
  const dispatch = useDispatch();
  const { refreshCart } = useCart();
  const { refreshWishlist } = useWishlist();

  const {
    register,
    handleSubmit,
    formState: { errors, isSubmitting },
    setError,
  } = useForm<LoginFormValues>({
    defaultValues: {
      email: "",
      password: "",
      rememberMe: false,
    },

    resolver: zodResolver(loginSchema),
    mode: "onSubmit",
    reValidateMode: "onSubmit",
  });

  const onSubmit: SubmitHandler<LoginFormValues> = async (values) => {
    try {
      const response = await loginAction(values);
      if (response.success) {
        await setToken(response.data.token, values.rememberMe);
        dispatch(
          setAuthInfo({ isAuthenticated: true, userInfo: response.data.user }),
        );
        toast.success(response.message);
        await refreshCart();
        await refreshWishlist();
        setTimeout(() => {
          router.push("/");
        }, 3000);
      } else {
        if (response.errors) {
          Object.keys(response.errors).forEach((key) => {
            setError(key as keyof LoginFormValues, {
              message: response.errors[key],
            });
          });
        }
      }
    } catch (error) {
      console.log(error);
    }
  };

  return (
    <div className="px-6 py-12 space-y-8 shadow-xl rounded-xl">
      <div className="text-center">
        <h1 className="text-4xl font-bold mb-4">
          <span className="text-primary-600">Fresh</span>Cart
        </h1>
        <h2 className="text-3xl font-semibold">Welcome Back!</h2>
        <p className="mt-1">
          Sign in to continue your fresh shopping experience
        </p>
      </div>

      <form className="space-y-6" onSubmit={handleSubmit(onSubmit)}>
        <div className="email flex flex-col">
          <label htmlFor="email">E-Mail*</label>
          <input
            type="email"
            id="email"
            placeholder="Enter your E-Mail"
            className="form-control"
            {...register("email")}
          />
        </div>
        {errors.email && <p className="text-red-500">{errors.email.message}</p>}

        <div className="password flex flex-col">
          <div>
            <label htmlFor="password">Password*</label>
            <Link
              href="/forgot-password"
              className="text-sm text-primary-600 float-right"
            >
              Forgot Password?
            </Link>
          </div>
          <input
            type="password"
            id="password"
            placeholder="Enter your password"
            className="form-control"
            {...register("password")}
          />
        </div>
        {errors.password && (
          <p className="text-red-500">{errors.password.message}</p>
        )}

        <div className="terms flex gap-2 items-center">
          <input
            type="checkbox"
            id="rememberMe"
            className="accent-primary-600"
            {...register("rememberMe")}
          />
          <label htmlFor="rememberMe">Keep me signed in</label>
        </div>

        <button
          type="submit"
          className="btn w-full bg-primary-600 hover:bg-primary-700 text-white flex items-center justify-center gap-2 cursor-pointer disabled:cursor-not-allowed"
          disabled={isSubmitting}
        >
          {isSubmitting ? (
            <>
              <span>Logging in</span>
              <FontAwesomeIcon icon={faSpinner} spin />
            </>
          ) : (
            <>
              <span>Login</span>
              <FontAwesomeIcon icon={faArrowRight} />
            </>
          )}
        </button>
      </form>

      <p className="text-center pt-7 border-t border-t-gray-300/50">
        New to FreshCart?{" "}
        <Link href="/signup" className="text-primary-600 underline">
          Create an Account
        </Link>
      </p>
    </div>
  );
}
