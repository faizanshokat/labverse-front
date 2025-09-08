import { configureStore } from "@reduxjs/toolkit";
import { setupListeners } from "@reduxjs/toolkit/query";
import authReducer from "@/redux/slices/auth/authSlice";
import userReducer from "@/redux/slices/users/userSlice";
import roleReducer from "@/redux/slices/auth/roleSlice";
import clientReducer from "@/redux/slices/users/clientSlice";
import ProjectReducer from "@/redux/slices/project-management/projects/projectSlice";
import { authApi } from "@/redux/api/auth/authApi";
import { userApi } from "@/redux/api/users/userApi";
import { roleApi } from "@/redux/api/auth/roleApi";
import { clientApi } from "@/redux/api/users/clientApi";
import { projectApi } from "@/redux/api/project-management/projects/projectApi";

export const store = configureStore({
  reducer: {
    auth: authReducer,
    users: userReducer,
    roles: roleReducer,
    clients: clientReducer,
    projects: ProjectReducer,
    [authApi.reducerPath]: authApi.reducer,
    [userApi.reducerPath]: userApi.reducer,
    [roleApi.reducerPath]: roleApi.reducer,
    [clientApi.reducerPath]: clientApi.reducer,
    [projectApi.reducerPath]: projectApi.reducer,
  },
  middleware: (getDefaultMiddleware) =>
    getDefaultMiddleware().concat(
      authApi.middleware,
      userApi.middleware,
      roleApi.middleware,
      clientApi.middleware,
      projectApi.middleware
    ),
});

setupListeners(store.dispatch);

export type RootState = ReturnType<typeof store.getState>;
export type AppDispatch = typeof store.dispatch;
