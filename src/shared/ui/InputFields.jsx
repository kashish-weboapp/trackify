"use client";

import {
  FormControl,
  InputLabel,
  MenuItem,
  Select,
  TextField,
} from "@mui/material";
import { Eye, EyeOff } from "lucide-react";
import { useState } from "react";
import {
  InputOTP,
  InputOTPGroup,
  InputOTPSlot,
} from "@/components/ui/input-otp";
import { Controller } from "react-hook-form";
import { MuiTelInput } from "mui-tel-input";

export const InputField = ({
  label,
  register,
  name,
  errors,
  rules = {},
  ...props
}) => {
  return (
    <div className="w-full">
      <TextField
        fullWidth
        variant="outlined"
        margin="normal"
        label={label}
        error={!!errors?.[name]}
        helperText={errors?.[name]?.message}
        {...register(name, rules)}
        {...props}
      />
    </div>
  );
};

export const PasswordField = ({
  label,
  register,
  name,
  errors,
  rules = {},
}) => {
  const [show, setShow] = useState(false);

  return (
    <div className="relative w-full">
      <TextField
        fullWidth
        margin="normal"
        variant="outlined"
        label={label}
        type={show ? "text" : "password"}
        error={!!errors?.[name]}
        helperText={errors?.[name]?.message}
        {...register(name, rules)}
      />

      <button
        type="button"
        onClick={() => setShow(!show)}
        className="absolute right-4 top-7"
      >
        {show ? <EyeOff size={24} /> : <Eye size={24} />}
      </button>
    </div>
  );
};


export const SelectField = ({ label, value, onChange, options }) => (
  <FormControl fullWidth>
    <InputLabel>{label}</InputLabel>

    <Select value={value} label={label} onChange={onChange}>
      {options.map((item) => (
        <MenuItem key={item.value} value={item.value}>
          {item.label}
        </MenuItem>
      ))}
    </Select>
  </FormControl>
);
export function MuiPhoneInput({
  className,
  feildName = "Phone number",
  name = "phone",
  control,
  errors,
  ...rest
}) {
  if (!control) {
    console.error("MuiPhoneInput: control prop is required");
    return null;
  }

  return (
    <div className="w-full">
      <Controller
        name={name}
        control={control}
        defaultValue=""
        rules={{
          required: "Phone number is required",
          maxLength: {value: 15, message: "Phone number cannot be more then the 15"}
        }}
        render={({ field: { onChange, value, ref } }) => (
          <MuiTelInput
            value={value || ""}
            onChange={onChange}
            inputRef={ref}
            label={feildName}
            variant="outlined"
            className={className}
            error={!!errors}
            fullWidth
            defaultCountry="US"
            placeholder="Enter phone number"
            {...rest}
          />
        )}
      />

      {errors && (
        <span className="text-red-500 text-sm block mt-1">
          {errors.message}
        </span>
      )}
    </div>
  );
}
export const OtpInputField = ({
  value,
  onChange,
}) => (
  <InputOTP
    maxLength={6}
    value={value}
    onChange={onChange}
  >
    <InputOTPGroup className="flex gap-2">
      {[...Array(6)].map((_, index) => (
        <InputOTPSlot
          key={index}
          index={index}
          className="
            h-12
            w-12
            rounded-xl
            border
            border-gray-300
            bg-white
            text-lg
            font-semibold
            shadow-sm
          "
        />
      ))}
    </InputOTPGroup>
  </InputOTP>
);

export const PhoneField = ({ control, name }) => (
  <Controller
    name={name}
    control={control}
    render={({ field }) => <MuiTelInput {...field} fullWidth />}
  />
);
