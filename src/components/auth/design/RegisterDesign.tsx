"use client";

import React, { useState } from "react";
import { RegisterData } from "@/redux/types/auth/authTypes";
import Input from "@/components/ui/Input";
import Button from "@/components/ui/Button";

interface RegisterDesignProps {
  onSubmit: (data: RegisterData) => void;
  loading?: boolean;
  error?: string | null;
}

const RegisterDesign: React.FC<RegisterDesignProps> = ({
  onSubmit,
  loading,
  error,
}) => {
  const [formData, setFormData] = useState<RegisterData>({
    email: "",
    password: "",
    fullName: "",
  });

  const [confirmPassword, setConfirmPassword] = useState("");
  const [formErrors, setFormErrors] = useState<
    Partial<RegisterData & { confirmPassword: string }>
  >({});

  const handleChange = (
    e: React.ChangeEvent<HTMLInputElement | HTMLSelectElement>
  ) => {
    const { name, value } = e.target;

    if (name === "confirmPassword") {
      setConfirmPassword(value);
    } else {
      setFormData((prev) => ({
        ...prev,
        [name]: value,
      }));
    }

    if (
      formErrors[name as keyof (RegisterData & { confirmPassword: string })]
    ) {
      setFormErrors((prev) => ({
        ...prev,
        [name]: "",
      }));
    }
  };

  const validateForm = (): boolean => {
    const errors: Partial<RegisterData & { confirmPassword: string }> = {};

    if (!formData.fullName) {
      errors.fullName = "Full name is required";
    } else if (formData.fullName.length < 2) {
      errors.fullName = "Full name must be at least 2 characters";
    }

    if (!formData.email) {
      errors.email = "Email is required";
    } else if (!/\S+@\S+\.\S+/.test(formData.email)) {
      errors.email = "Please enter a valid email address";
    }

    if (!formData.password) {
      errors.password = "Password is required";
    } else {
      const passwordErrors = [];
      if (formData.password.length < 8)
        passwordErrors.push("at least 8 characters");
      if (!/[A-Z]/.test(formData.password))
        passwordErrors.push("one uppercase letter");
      if (!/[a-z]/.test(formData.password))
        passwordErrors.push("one lowercase letter");
      if (!/\d/.test(formData.password)) passwordErrors.push("one number");
      if (!/[!@#$%^&*(),.?":{}|<>]/.test(formData.password))
        passwordErrors.push("one special character");

      if (passwordErrors.length > 0) {
        errors.password = `Password must contain ${passwordErrors.join(", ")}`;
      }
    }

    if (!confirmPassword) {
      errors.confirmPassword = "Please confirm your password";
    } else if (formData.password !== confirmPassword) {
      errors.confirmPassword = "Passwords do not match";
    }

    setFormErrors(errors);
    return Object.keys(errors).length === 0;
  };

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (validateForm()) {
      const submitData = { ...formData };
      onSubmit(submitData);
    }
  };

  return (
    <div className="min-h-screen flex items-center justify-center bg-white py-12 px-4 sm:px-6 lg:px-8">
      <div className="max-w-md w-full space-y-8 bg-primary p-8 rounded-lg">
        <div>
          <h2 className="mt-6 text-center text-3xl font-extrabold text-quinary">
            Create your account
          </h2>
          <p className="mt-2 text-center text-sm text-quaternary">
            Join us today! Please fill in your details.
          </p>
        </div>

        <form className="mt-8 space-y-6" onSubmit={handleSubmit}>
          <div className="space-y-4">
            <div>
              <Input
                label="Full Name"
                type="text"
                id="fullName"
                name="fullName"
                autoComplete="name"
                value={formData.fullName}
                onChange={handleChange}
                placeholder="Enter your full name"
                error={formErrors.fullName}
              />
            </div>

            <div>
              <Input
                label="Email address"
                type="email"
                id="email"
                name="email"
                autoComplete="email"
                value={formData.email}
                onChange={handleChange}
                placeholder="Enter your email"
                error={formErrors.email}
              />
            </div>

            <div>
              <Input
                label="Password"
                type="password"
                id="password"
                name="password"
                autoComplete="new-password"
                value={formData.password}
                onChange={handleChange}
                placeholder="Enter your password"
                error={formErrors.password}
              />
            </div>

            <div>
              <Input
                label="Confirm Password"
                type="password"
                id="confirmPassword"
                name="confirmPassword"
                autoComplete="new-password"
                value={confirmPassword}
                onChange={handleChange}
                placeholder="Confirm your password"
                error={formErrors.confirmPassword}
              />
            </div>
          </div>

          {error && (
            <div className="bg-red-50 border border-red-200 text-red-700 px-4 py-3 rounded relative">
              {error}
            </div>
          )}

          <div>
            <Button
              type="submit"
              disabled={loading}
              label="Create Account"
              isLoading={loading}
            />
          </div>

          <div className="text-center">
            <p className="text-sm text-quaternary">
              Already have an account?{" "}
              <a
                href="/auth/login"
                className="font-medium text-quinary hover:text-quinary/80"
              >
                Sign in
              </a>
            </p>
          </div>
        </form>
      </div>
    </div>
  );
};

export default RegisterDesign;
