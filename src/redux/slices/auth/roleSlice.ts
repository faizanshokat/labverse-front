import { createSlice, PayloadAction } from "@reduxjs/toolkit";
import { RolesState, Role } from "@/redux/types/auth/roleTypes";
import { roleApi } from "@/redux/api/auth/roleApi";

const initialState: RolesState = {
  roles: [],
  selectedRole: null,
  loading: false,
  error: null,
};

const roleSlice = createSlice({
  name: "roles",
  initialState,
  reducers: {
    // Manual actions
    clearRoleError: (state) => {
      state.error = null;
    },
    setSelectedRole: (state, action: PayloadAction<Role | null>) => {
      state.selectedRole = action.payload;
    },
    clearRoles: (state) => {
      state.roles = [];
      state.selectedRole = null;
    },
  },
  extraReducers: (builder) => {
    // Get All Roles
    builder
      .addMatcher(roleApi.endpoints.getAllRoles.matchPending, (state) => {
        state.loading = true;
        state.error = null;
      })
      .addMatcher(
        roleApi.endpoints.getAllRoles.matchFulfilled,
        (state, action) => {
          state.loading = false;
          state.roles = action.payload;
        }
      )
      .addMatcher(
        roleApi.endpoints.getAllRoles.matchRejected,
        (state, action) => {
          state.loading = false;
          state.error = action.error.message || "Failed to fetch roles";
        }
      );

    // Get Role by ID
    builder
      .addMatcher(roleApi.endpoints.getRoleById.matchPending, (state) => {
        state.loading = true;
        state.error = null;
      })
      .addMatcher(
        roleApi.endpoints.getRoleById.matchFulfilled,
        (state, action) => {
          state.loading = false;
          state.selectedRole = action.payload;
        }
      )
      .addMatcher(
        roleApi.endpoints.getRoleById.matchRejected,
        (state, action) => {
          state.loading = false;
          state.error = action.error.message || "Failed to fetch role";
        }
      );

    // Create Role
    builder
      .addMatcher(roleApi.endpoints.createRole.matchPending, (state) => {
        state.loading = true;
        state.error = null;
      })
      .addMatcher(roleApi.endpoints.createRole.matchFulfilled, (state) => {
        state.loading = false;
        // RTK Query handles cache invalidation, but you might want to add to local state immediately
      })
      .addMatcher(
        roleApi.endpoints.createRole.matchRejected,
        (state, action) => {
          state.loading = false;
          state.error = action.error.message || "Failed to create role";
        }
      );

    // Update Role
    builder
      .addMatcher(roleApi.endpoints.updateRole.matchPending, (state) => {
        state.loading = true;
        state.error = null;
      })
      .addMatcher(
        roleApi.endpoints.updateRole.matchFulfilled,
        (state, action) => {
          state.loading = false;
          // RTK Query handles cache invalidation for updated role
          if (state.selectedRole?.id === action.payload.id) {
            state.selectedRole = action.payload;
          }
        }
      )
      .addMatcher(
        roleApi.endpoints.updateRole.matchRejected,
        (state, action) => {
          state.loading = false;
          state.error = action.error.message || "Failed to update role";
        }
      );

    // Delete Role
    builder
      .addMatcher(roleApi.endpoints.deleteRole.matchPending, (state) => {
        state.loading = true;
        state.error = null;
      })
      .addMatcher(
        roleApi.endpoints.deleteRole.matchFulfilled,
        (state, action) => {
          state.loading = false;
          // RTK Query handles cache invalidation for deleted role
          if (state.selectedRole?.id === action.meta.arg.originalArgs) {
            state.selectedRole = null;
          }
        }
      )
      .addMatcher(
        roleApi.endpoints.deleteRole.matchRejected,
        (state, action) => {
          state.loading = false;
          state.error = action.error.message || "Failed to delete role";
        }
      );
  },
});

export const { clearRoleError, setSelectedRole, clearRoles } =
  roleSlice.actions;
export default roleSlice.reducer;
