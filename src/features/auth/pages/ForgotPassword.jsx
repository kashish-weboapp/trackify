"use client";

import { useState } from "react";
import { useForm } from "react-hook-form";
import { useRouter } from "next/navigation";
import { toast } from "sonner";

import { useAuth } from "../../../Context/AuthContext";
import {
  InputField,
  PasswordField,
  OtpInputField,
} from "../../../shared/ui/InputFields";
import Button from "../../../shared/ui/Button";
import PasswordValidator from "../../../shared/ui/PasswordValidator";

const ForgotPassword = () => {
  const router = useRouter();

  const { sendOtp, verifyOtpCode, updatePassword } = useAuth();

  const [step, setStep] = useState(1);
  const [email, setEmail] = useState("");
  const [otp, setOtp] = useState("");

  const {
    register,
    getValues,
    watch,
    formState: { errors },
  } = useForm();

  const password = watch("new_password", "");

  const showError = (error, fallback) => {
    toast.error(
      error?.response?.data?.message ||
        error?.message ||
        fallback
    );
  };

  const handleSendOtp = async () => {
    try {
      const emailValue = getValues("email");

      if (!emailValue) {
        return toast.error("Email is required");
      }

      const response = await sendOtp({
        email: emailValue,
      });

      setEmail(emailValue);

      toast.success(
        response?.message ||
          "OTP sent successfully"
      );

      setStep(2);
    } catch (error) {
      showError(error, "Failed to send OTP");
    }
  };

  const handleVerifyOtp = async () => {
    try {
      if (!otp || otp.length !== 6) {
        return toast.error(
          "Please enter a valid OTP"
        );
      }

      const response =
        await verifyOtpCode({
          email,
          otp,
        });

      toast.success(
        response?.message ||
          "OTP verified successfully"
      );

      setStep(3);
    } catch (error) {
      showError(error, "Invalid OTP");
    }
  };

  const handleResetPassword = async () => {
    try {
      const values = getValues();

      if (
        values.new_password !==
        values.confirm_password
      ) {
        return toast.error(
          "Passwords do not match"
        );
      }

      const response =
        await updatePassword({
          email,
          new_password:
            values.new_password,
        });

      toast.success(
        response?.message ||
          "Password reset successfully"
      );

      setTimeout(() => {
        router.push("/login");
      });
    } catch (error) {
      showError(
        error,
        "Failed to reset password"
      );
    }
  };

  return (
    <div className="min-h-screen flex items-center justify-center px-4 bg-background">
      <div className="w-full max-w-md rounded-xl border border-border bg-card p-8 shadow-lg">
        <h1 className="text-3xl font-bold text-center mb-6">
          Forgot Password
        </h1>

        <div className="space-y-5">
          {step === 1 && (
            <>
              <InputField
                label="Email"
                name="email"
                type="email"
                register={register}
                errors={errors}
                rules={{
                  required:
                    "Email is required",
                }}
              />

              <Button
                fullWidth
                onClick={handleSendOtp}
              >
                Send OTP
              </Button>
            </>
          )}

          {step === 2 && (
            <>
              <div>
                <label className="block text-sm font-medium mb-3 text-center">
                  Enter OTP
                </label>

                <div className="flex justify-center">
                  <OtpInputField
                    value={otp}
                    onChange={setOtp}
                  />
                </div>
              </div>

              <Button
                fullWidth
                onClick={handleVerifyOtp}
              >
                Verify OTP
              </Button>
            </>
          )}

          {step === 3 && (
            <>
              <PasswordField
                label="New Password"
                name="new_password"
                register={register}
                errors={errors}
              />

              {password && (
                <PasswordValidator
                  password={password}
                />
              )}

              <PasswordField
                label="Confirm Password"
                name="confirm_password"
                register={register}
                errors={errors}
              />

              <Button
                fullWidth
                onClick={
                  handleResetPassword
                }
              >
                Reset Password
              </Button>
            </>
          )}
        </div>
      </div>
    </div>
  );
};

export default ForgotPassword;
