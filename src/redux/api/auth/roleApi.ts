import { createApi, fetchBaseQuery } from "@reduxjs/toolkit/query/react";
import { RootState } from "@/redux/store";
import {
  Role,
  CreateRoleData,
  UpdateRoleData,
} from "@/redux/types/auth/roleTypes";
import { SEGMENT_EXPLORER_SIMULATED_ERROR_MESSAGE } from "next/dist/next-devtools/userspace/app/segment-explorer-node";

// Base query with authentication
const baseQuery = fetchBaseQuery({
  baseUrl: process.env.NEXT_PUBLIC_API_URL,
  prepareHeaders: (headers, { getState }) => {
    const token = (getState() as RootState).auth.token;
    if (token) {
      headers.set("authorization", `Bearer ${token}`);
    }
    headers.set("content-type", "application/json");
    return headers;
  },
})

export const roleApi = createApi({
  reducerPath: "roleApi",
  baseQuery,
  tagTypes: ["Role", "Roles"],
  endpoints: (builder) => ({
    // Get all roles
    getAllRoles: builder.query<Role[], void>({
      query: () => "/roles", //
      providesTags: (result) =>
        result
          ? [
              ...result.map(({ id }) => ({ type: "Role" as const, id })),
              { type: "Roles", id: "LIST" },
            ]
          : [{ type: "Roles", id: "LIST" }],
    }),

    // Get role by ID
    getRoleById: builder.query<Role, string>({
      query: (id) => `/roles/${id}`, //
      providesTags: (result, error, id) => [{ type: "Role", id }],
    }),

    // Create role
    createRole: builder.mutation<Role, CreateRoleData>({
      query: (roleData) => ({
        url: "/roles", //
        method: "POST",
        body: roleData,
      }),
      invalidatesTags: [{ type: "Roles", id: "LIST" }],
    }),

    // Update role
    updateRole: builder.mutation<
      Role,
      { id: string; roleData: UpdateRoleData }
    >({
      query: ({ id, roleData }) => ({
        url: `/roles/${id}`, //
        method: "PATCH",
        body: roleData,
      }),
      invalidatesTags: (result, error, { id }) => [
        { type: "Role", id },
        { type: "Roles", id: "LIST" },
      ],
    }),

    deleteRole: builder.mutation<void, string>({
      query: (id) => ({
        url: `/roles/${id}`, //
        method: "DELETE",
      }),
      invalidatesTags: (result, error, id) => [
        { type: "Role", id },
        { type: "Roles", id: "LIST" },
      ],
    }),
  }),
});

export const {
  useGetAllRolesQuery,
  useGetRoleByIdQuery,
  useCreateRoleMutation,
  useUpdateRoleMutation,
  useDeleteRoleMutation,
  useLazyGetAllRolesQuery,
  useLazyGetRoleByIdQuery,
} = roleApi;
