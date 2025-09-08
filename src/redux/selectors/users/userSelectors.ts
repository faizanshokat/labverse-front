import { RootState } from "@/redux/store";

export const selectUsers = (state: RootState) => state.users;
export const selectAllUsers = (state: RootState) => state.users.users;
export const selectSelectedUser = (state: RootState) =>
  state.users.selectedUser;
export const selectUsersLoading = (state: RootState) => state.users.loading;
export const selectUsersError = (state: RootState) => state.users.error;

// Utility selectors
export const selectUserById = (state: RootState, userId: string) =>
  state.users.users.find((user: { id: string }) => user.id === userId);

export const selectUsersByRole = (state: RootState, roleName: string) =>
  state.users.users.filter(
    (user: { role?: { name: string } }) => user.role?.name === roleName
  );
