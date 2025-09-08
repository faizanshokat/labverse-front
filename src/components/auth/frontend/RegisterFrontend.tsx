"use client";

import React, { useEffect } from "react";
import { useRouter } from "next/navigation";
import { useAppDispatch, useAppSelector } from "@/redux/hooks";
import { useRegisterMutation } from "@/redux/api/auth/authApi";
import { clearError } from "@/redux/slices/auth/authSlice";
import {
  selectAuthLoading,
  selectAuthError,
  selectIsAuthenticated,
} from "@/redux/selectors/auth/authSelectors";
import { RegisterData } from "@/redux/types/auth/authTypes";
import RegisterDesign from "../design/RegisterDesign";
import toast from "react-hot-toast";

const RegisterFrontend: React.FC = () => {
  const router = useRouter();
  const dispatch = useAppDispatch();

  const loading = useAppSelector(selectAuthLoading);
  const error = useAppSelector(selectAuthError);
  const isAuthenticated = useAppSelector(selectIsAuthenticated);

  const [register, { isLoading: registerLoading }] = useRegisterMutation();

  useEffect(() => {
    if (isAuthenticated) {
      router.push("/");
    }
  }, [isAuthenticated, router]);

  useEffect(() => {
    dispatch(clearError());
  }, [dispatch]);

  const handleRegister = async (data: RegisterData) => {
    try {
      await register(data).unwrap();
      // router.push("/auth/login");
      toast.success("Registration successful! Please log in.");
    } catch (error: unknown) {
      console.error("Registration failed:", error);
      const errorMessage =
        error instanceof Error
          ? error.message
          : "Registration failed. Please try again.";
      toast.error(errorMessage);
    }
  };

  return (
    <RegisterDesign
      onSubmit={handleRegister}
      loading={loading || registerLoading}
      error={error}
    />
  );
};

export default RegisterFrontend;
