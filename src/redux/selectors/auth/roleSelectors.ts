import { RootState } from "@/redux/store";

export const selectRolesState = (state: RootState) => state.roles;
export const selectAllRoles = (state: RootState) => state.roles.roles;
export const selectSelectedRole = (state: RootState) =>
  state.roles.selectedRole;
export const selectRolesLoading = (state: RootState) => state.roles.loading;
export const selectRolesError = (state: RootState) => state.roles.error;

// Utility selectors
export const selectRoleById = (state: RootState, roleId: string) =>
  state.roles.roles.find((role: { id: string }) => role.id === roleId);
