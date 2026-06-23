"use client";

import { useForm } from "react-hook-form";
import { useRouter } from "next/navigation";
import Link from "next/link";
import { useAuth } from "../../../Context/AuthContext";
import { toast } from "sonner";
import Button from "../../../shared/ui/Button";
import { InputField, PasswordField } from "../../../shared/ui/InputFields";
import { apiErrorHandler } from "@/src/api/api-error-handler";

const Login = () => {
  const router = useRouter();
  const { login } = useAuth();
  const {
    register,
    handleSubmit,
    formState: { errors, isSubmitting },
  } = useForm();

  const onSubmit = async (data) => {
    try {
      const response = await login(data);

      toast.success(response?.message || "Login Successful");

      router.push("/");
    } catch (error) {
      toast.error(apiErrorHandler(error));
    }
  };
  return (
    <div className="min-h-screen flex items-center justify-center bg-black-50">
      <div className="w-full max-w-md rounded-xl shadow-md border border-white-200 p-8">
        <h1 className="text-3xl text-center font-bold mb-2">WELCOME BACK</h1>

        <p className="text-white-500 text-center mb-8">
          Sign in to your account
        </p>

        <form onSubmit={handleSubmit(onSubmit)} className="space-y-5">
          <InputField
            label="Email"
            name="email"
            type="email"
            register={register}
            errors={errors}
            rules={{
              required: "Email is required",
            }}
          />

          <PasswordField
            label="Password"
            name="password"
            register={register}
            errors={errors}
            rules={{
              required: "Password is required",
            }}
          />

          <div className="flex items-center justify-between w-full">
            <Link href="/signup">
              <span className="text-sm font-medium hover:underline lg:text-base">
                Sign Up
              </span>
            </Link>

            <Link href="/forgotpassword">
              <span className="text-sm font-medium hover:underline lg:text-base">
                Forgot Password?
              </span>
            </Link>
          </div>

          <Button type="submit" fullWidth loading={isSubmitting}>
            Sign In
          </Button>
        </form>
      </div>
    </div>
  );
};

export default Login;
