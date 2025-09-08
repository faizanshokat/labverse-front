"use client";

import React, { useEffect } from "react";
import { useRouter } from "next/navigation";
import toast from "react-hot-toast";
import { useAppDispatch, useAppSelector } from "@/redux/hooks";
import { useLoginMutation } from "@/redux/api/auth/authApi";
import { setCredentials, clearError } from "@/redux/slices/auth/authSlice";
import {
  selectAuthLoading,
  selectAuthError,
  selectIsAuthenticated,
} from "@/redux/selectors/auth/authSelectors";
import { LoginCredentials } from "@/redux/types/auth/authTypes";
import LoginDesign from "@/components/auth/design/LoginDesign";

const LoginFrontend: React.FC = () => {
  const router = useRouter();
  const dispatch = useAppDispatch();
  const loading = useAppSelector(selectAuthLoading);
  const error = useAppSelector(selectAuthError);
  const isAuthenticated = useAppSelector(selectIsAuthenticated);
  const [login, { isLoading: loginLoading }] = useLoginMutation();

  useEffect(() => {
    if (isAuthenticated) {
      router.push("/");
    }
  }, [isAuthenticated, router]);

  useEffect(() => {
    dispatch(clearError());
  }, [dispatch]);

  const handleLogin = async (data: LoginCredentials) => {
    try {
      const result = await login(data).unwrap();
      dispatch(setCredentials(result));
      toast.success("Login successful! Welcome back.");
      router.push("/");
    } catch (error: unknown) {
      console.error("Login failed:", error);
      toast.error("Login failed. Please check your credentials and try again.");
    }
  };

  return (
    <LoginDesign
      onSubmit={handleLogin}
      loading={loading || loginLoading}
      error={error}
    />
  );
};

export default LoginFrontend;
