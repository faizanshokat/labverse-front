import { User, Role } from "@/redux/types/auth/authTypes";

export interface UsersState {
  users: User[];
  selectedUser: User | null;
  loading: boolean;
  error: string | null;
}

export interface CreateUser {
  email: string;
  password: string;
  fullName: string;
  roleId?: string;
}

export interface UpdateUser {
  id: string;
  email?: string;
  password?: string;
  fullName?: string;
  roleId?: string;
}

export interface UserResponse {
  id: string;
  email: string;
  fullName: string;
  role?: Role;
  createdAt: string;
  updatedAt: string;
}

export interface UserError {
  message: string;
  statusCode?: number;
}

export type { User };
