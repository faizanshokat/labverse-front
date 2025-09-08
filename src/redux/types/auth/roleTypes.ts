import { User } from "@/redux/types/users/userTypes";

export enum RoleEnum {
  USER = "user",
  ADMIN = "admin",
  SUPER_ADMIN = "super_admin",
}

export interface Role {
  id: string;
  name: RoleEnum;
  users?: User[];
  createdAt: Date;
  updatedAt: Date;
}

export interface CreateRoleData {
  name: RoleEnum;
}

export interface UpdateRoleData {
  name?: RoleEnum;
}

export interface RolesState {
  roles: Role[];
  selectedRole: Role | null;
  loading: boolean;
  error: string | null;
}

export interface RoleError {
  message: string;
  statusCode?: number;
}
