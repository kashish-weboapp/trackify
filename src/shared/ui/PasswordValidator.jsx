"use client";
import React from "react";
import { useState, useEffect } from "react";
import { Check } from "lucide-react";

const PasswordValidator = ({ password }) => {
  const [hasLower, setHasLower] = useState(false);
  const [hasUpper, setHasupper] = useState(false);
  const [hasnumber, setHasnumber] = useState(false);
  const [hasspecialchar, setHasspecialchar] = useState(false);
  const [lengthvalidation, setLengthvalidation] = useState(false);

useEffect(() => {
  setLengthvalidation(password?.length >= 8);

  setHasupper(/[A-Z]/.test(password));

  setHasLower(/[a-z]/.test(password));

  setHasnumber(/[0-9]/.test(password));

  setHasspecialchar(
    /[!@#$%^&*(),.?":{}|<>]/.test(password)
  );
}, [password]);
  const validations = [
    { label: "At least 8 characters", isValid: lengthvalidation },
    { label: "At least one uppercase letter (A-Z)", isValid: hasUpper },
    { label: "At least one lowercase letter (a-z)", isValid: hasLower },
    { label: "At least one number (0-9)", isValid: hasnumber },
    {
      label: "At least one special character (!@#$%^&*)",
      isValid: hasspecialchar,
    },
  ];
  return (
    <div className="w-full bg-transparent">
      <ul className="space-y-2">
        {validations.map((validation, index) => (
          <li
            key={index}
            className={`flex items-center gap-2 text-sm transition-colors ${
              validation.isValid ? "text-green-600" : "text-gray-400"
            }`}
          >
            <div
              className={`w-5 h-5 rounded-full flex items-center justify-center transition-colors ${
                validation.isValid ? "bg-green-500" : "bg-gray-300"
              }`}
            >
              <Check className="w-3 h-3 text-white" strokeWidth={3} />
            </div>
            <span className={validation.isValid ? "font-medium" : ""}>
              {validation.label}
            </span>
          </li>
        ))}
      </ul>
    </div>
  );
};

export default PasswordValidator;
