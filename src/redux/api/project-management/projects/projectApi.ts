import { createApi, fetchBaseQuery } from "@reduxjs/toolkit/query/react";
import { RootState } from "@/redux/store";
import {
  CreateProject,
  UpdateProject,
  ProjectResponse,
  ProjectsResponse,
  ProjectDetailsResponse,
  Project,
} from "@/redux/types/project-management/projects/projectTypes";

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
});

export const projectApi = createApi({
  reducerPath: "projectApi",
  baseQuery,
  tagTypes: ["Project", "Projects"],
  endpoints: (builder) => ({
    // Get all projects
    getAllProjects: builder.query<ProjectsResponse, void>({
      query: () => "/projects",
      providesTags: (result) =>
        result?.data
          ? [
              ...result.data.map(({ id }) => ({ type: "Project" as const, id })),
              { type: "Projects", id: "LIST" },
            ]
          : [{ type: "Projects", id: "LIST" }],
    }),

    // Get project by ID
    getProjectById: builder.query<ProjectResponse, string>({
      query: (id) => `/projects/${id}`,
      providesTags: (result, error, id) => [{ type: "Project", id }],
    }),

    // Get project details
    getProjectDetails: builder.query<ProjectDetailsResponse, string>({
      query: (id) => `/projects/${id}/detail`,
      providesTags: (result, error, id) => [{ type: "Project", id: `${id}-details` }],
    }),

    // Get projects by client
    getProjectsByClient: builder.query<ProjectsResponse, string>({
      query: (clientId) => `/projects/client/${clientId}`,
      providesTags: (result, error, clientId) => [
        { type: "Projects", id: `client-${clientId}` },
      ],
    }),

    // Create project
    createProject: builder.mutation<ProjectResponse, CreateProject>({
      query: (projectData) => ({
        url: "/projects",
        method: "POST",
        body: projectData,
      }),
      invalidatesTags: [{ type: "Projects", id: "LIST" }],
    }),

    // Update project
    updateProject: builder.mutation<ProjectResponse, UpdateProject>({
      query: ({ id, ...projectData }) => ({
        url: `/projects/${id}`,
        method: "PATCH",
        body: projectData,
      }),
      invalidatesTags: (result, error, { id }) => [
        { type: "Project", id },
        { type: "Projects", id: "LIST" },
      ],
    }),

    // Delete project
    deleteProject: builder.mutation<{ success: boolean; message: string }, string>({
      query: (id) => ({
        url: `/projects/${id}`,
        method: "DELETE",
      }),
      invalidatesTags: (result, error, id) => [
        { type: "Project", id },
        { type: "Projects", id: "LIST" },
      ],
    }),
  }),
});

export const {
  useGetAllProjectsQuery,
  useGetProjectByIdQuery,
  useGetProjectDetailsQuery,
  useGetProjectsByClientQuery,
  useCreateProjectMutation,
  useUpdateProjectMutation,
  useDeleteProjectMutation,
  useLazyGetAllProjectsQuery,
  useLazyGetProjectByIdQuery,
  useLazyGetProjectDetailsQuery,
  useLazyGetProjectsByClientQuery,
} = projectApi;