"use client";

import { useState } from "react";
import { useForm } from "react-hook-form";
import { useRouter } from "next/navigation";
import Link from "next/link";
import { toast } from "sonner";

import { useAuth } from "../../../Context/AuthContext";

import {
  InputField,
  PasswordField,
  MuiPhoneInput,
} from "../../../shared/ui/InputFields";

import Button from "../../../shared/ui/Button";
import PasswordValidator from "../../../shared/ui/PasswordValidator";
import { apiErrorHandler } from "@/src/api/api-error-handler";

const Signup = () => {
  const router = useRouter();

  const [step, setStep] = useState(1);

  const { validateDetails, signup } = useAuth();

  const {
    register,
    handleSubmit,
    getValues,
    watch,
    control,
    formState: { errors, isSubmitting },
  } = useForm({
    defaultValues: {
      password: "",
      confirm_password: "",
    },
  });

  const password = watch("password");

  const handleCheckDetails = async () => {
    const values = getValues();

    if (
      !values.name ||
      !values.company_name ||
      !values.email ||
      !values.company_size ||
      !values.phone
    ) {
      toast.error("Please fill all fields");
      return;
    }

    try {
      await validateDetails({
        email: values.email,
        company_name: values.company_name,
      });

      toast.success(response?.message || "Details verified");

      setStep(2);
    } catch (error) {
      toast.error(apiErrorHandler(error));
    }
  };

  const onSubmit = async (data) => {
    try {
      if (data.password !== data.confirm_password) {
        toast.error("Passwords do not match");
        return;
      }

      await signup(data);

      toast.success(response?.message || "Registration Successful");

      router.push("/login");
    } catch (error) {
      toast.error(apiErrorHandler(error));
    }
  };

  return (
    <div className="min-h-screen flex items-center justify-center px-4 py-4 bg-background">
      <div className="w-full max-w-lg rounded-xl border border-gray-200 dark:border-gray-700 bg-white dark:bg-gray-900 p-8 shadow-lg">
        <h1 className="text-3xl font-bold text-center">Create Account</h1>

        <form onSubmit={handleSubmit(onSubmit)} className="space-y-1">
          {step === 1 && (
            <>
              <InputField
                label="Name"
                name="name"
                register={register}
                errors={errors}
                rules={{
                  required: "Name is required",
                }}
              />

              <InputField
                label="Company Name"
                name="company_name"
                register={register}
                errors={errors}
                rules={{
                  required: "Company name is required",
                }}
              />

              <InputField
                label="Email"
                name="email"
                type="email"
                register={register}
                errors={errors}
                rules={{
                  required: "Email is required",
                  pattern: {
                    value: /\S+@\S+\.\S+/,
                    message: "Invalid email",
                  },
                }}
              />

              <InputField
                label="Company Size"
                name="company_size"
                register={register}
                errors={errors}
                rules={{
                  required: "Company size is required",
                }}
              />

              <MuiPhoneInput
                feildName="Enter Your Phone Number"
                className="w-full"
                name="phone"
                control={control}
                errors={errors.phone}
              />

              <Button type="button" fullWidth onClick={handleCheckDetails}>
                Continue
              </Button>
            </>
          )}

          {step === 2 && (
            <>
              <PasswordField
                label="Password"
                name="password"
                register={register}
                errors={errors}
                rules={{
                  required: "Password is required",
                }}
              />

              {password && password.length > 0 && (
                <PasswordValidator password={password} />
              )}

              <PasswordField
                label="Confirm Password"
                name="confirm_password"
                register={register}
                errors={errors}
                rules={{
                  required: "Confirm Password is required",
                }}
              />

              <div className="flex gap-3">
                <Button
                  type="button"
                  variant="secondary"
                  fullWidth
                  onClick={() => setStep(1)}
                >
                  Back
                </Button>

                <Button type="submit" fullWidth loading={isSubmitting}>
                  Create Account
                </Button>
              </div>
            </>
          )}

          <p className="text-center text-sm text-gray-500 pt-4">
            Already have an account?{" "}
            <Link href="/login" className="text-blue-600 hover:underline">
              Login
            </Link>
          </p>
        </form>
      </div>
    </div>
  );
};

export default Signup;
