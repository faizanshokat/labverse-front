import { createSlice, PayloadAction } from "@reduxjs/toolkit";
import { UsersState, UserResponse } from "@/redux/types/users/userTypes";
import { userApi } from "@/redux/api/users/userApi";

const initialState: UsersState = {
  users: [],
  selectedUser: null,
  loading: false,
  error: null,
};

const userSlice = createSlice({
  name: "users",
  initialState,
  reducers: {
    // Manual actions
    clearError: (state) => {
      state.error = null;
    },
    setSelectedUser: (state, action: PayloadAction<UserResponse | null>) => {
      state.selectedUser = action.payload;
    },
    clearUsers: (state) => {
      state.users = [];
      state.selectedUser = null;
    },
  },
  extraReducers: (builder) => {
    // Get All Users
    builder
      .addMatcher(userApi.endpoints.getAllUsers.matchPending, (state) => {
        state.loading = true;
        state.error = null;
      })
      .addMatcher(
        userApi.endpoints.getAllUsers.matchFulfilled,
        (state, action) => {
          state.loading = false;
          state.users = action.payload;
        }
      )
      .addMatcher(
        userApi.endpoints.getAllUsers.matchRejected,
        (state, action) => {
          state.loading = false;
          state.error = action.error.message || "Failed to fetch users";
        }
      );

    // Get User by ID
    builder
      .addMatcher(userApi.endpoints.getUserById.matchPending, (state) => {
        state.loading = true;
        state.error = null;
      })
      .addMatcher(
        userApi.endpoints.getUserById.matchFulfilled,
        (state, action) => {
          state.loading = false;
          state.selectedUser = action.payload;
        }
      )
      .addMatcher(
        userApi.endpoints.getUserById.matchRejected,
        (state, action) => {
          state.loading = false;
          state.error = action.error.message || "Failed to fetch user";
        }
      );

    // Create User
    builder
      .addMatcher(userApi.endpoints.createUser.matchPending, (state) => {
        state.loading = true;
        state.error = null;
      })
      .addMatcher(
        userApi.endpoints.createUser.matchFulfilled,
        (state, action) => {
          state.loading = false;
          state.users.push(action.payload);
        }
      )
      .addMatcher(
        userApi.endpoints.createUser.matchRejected,
        (state, action) => {
          state.loading = false;
          state.error = action.error.message || "Failed to create user";
        }
      );

    // Update User
    builder
      .addMatcher(userApi.endpoints.updateUser.matchPending, (state) => {
        state.loading = true;
        state.error = null;
      })
      .addMatcher(
        userApi.endpoints.updateUser.matchFulfilled,
        (state, action) => {
          state.loading = false;
          const index = state.users.findIndex(
            (user: UserResponse) => user.id === action.payload.id
          );
          if (index !== -1) {
            state.users[index] = action.payload;
          }
          if (state.selectedUser?.id === action.payload.id) {
            state.selectedUser = action.payload;
          }
        }
      )
      .addMatcher(
        userApi.endpoints.updateUser.matchRejected,
        (state, action) => {
          state.loading = false;
          state.error = action.error.message || "Failed to update user";
        }
      );
    // Delete User
    builder
      .addMatcher(userApi.endpoints.deleteUser.matchPending, (state) => {
        state.loading = true;
        state.error = null;
      })
      .addMatcher(
        userApi.endpoints.deleteUser.matchFulfilled,
        (state, action) => {
          state.loading = false;
          state.users = state.users.filter(
            (user: UserResponse) => user.id !== action.meta.arg.originalArgs
          );
          if (state.selectedUser?.id === action.meta.arg.originalArgs) {
            state.selectedUser = null;
          }
        }
      )
      .addMatcher(
        userApi.endpoints.deleteUser.matchRejected,
        (state, action) => {
          state.loading = false;
          state.error = action.error.message || "Failed to delete user";
        }
      );
  },
});

export const { clearError, setSelectedUser, clearUsers } = userSlice.actions;
export default userSlice.reducer;
