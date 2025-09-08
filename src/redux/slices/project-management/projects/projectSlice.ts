import { createSlice, PayloadAction } from "@reduxjs/toolkit";
import { ProjectsState, Project } from "@/redux/types/project-management/projects/projectTypes";
import { projectApi } from "@/redux/api/project-management/projects/projectApi";

const initialState: ProjectsState = {
  projects: [],
  selectedProject: null,
  loading: false,
  error: null,
};

const projectSlice = createSlice({
  name: "projects",
  initialState,
  reducers: {
    // Manual actions
    clearError: (state) => {
      state.error = null;
    },
    setSelectedProject: (state, action: PayloadAction<Project | null>) => {
      state.selectedProject = action.payload;
    },
    clearProjects: (state) => {
      state.projects = [];
      state.selectedProject = null;
    },
  },
  extraReducers: (builder) => {
    // Get All Projects
    builder
      .addMatcher(projectApi.endpoints.getAllProjects.matchPending, (state) => {
        state.loading = true;
        state.error = null;
      })
      .addMatcher(
        projectApi.endpoints.getAllProjects.matchFulfilled,
        (state, action) => {
          state.loading = false;
          state.projects = action.payload.data;
        }
      )
      .addMatcher(
        projectApi.endpoints.getAllProjects.matchRejected,
        (state, action) => {
          state.loading = false;
          state.error = action.error.message || "Failed to fetch projects";
        }
      );

    // Get Project by ID
    builder
      .addMatcher(projectApi.endpoints.getProjectById.matchPending, (state) => {
        state.loading = true;
        state.error = null;
      })
      .addMatcher(
        projectApi.endpoints.getProjectById.matchFulfilled,
        (state, action) => {
          state.loading = false;
          state.selectedProject = action.payload.data;
        }
      )
      .addMatcher(
        projectApi.endpoints.getProjectById.matchRejected,
        (state, action) => {
          state.loading = false;
          state.error = action.error.message || "Failed to fetch project";
        }
      );

    // Get Projects by Client
    builder
      .addMatcher(projectApi.endpoints.getProjectsByClient.matchPending, (state) => {
        state.loading = true;
        state.error = null;
      })
      .addMatcher(
        projectApi.endpoints.getProjectsByClient.matchFulfilled,
        (state, action) => {
          state.loading = false;
          state.projects = action.payload.data;
        }
      )
      .addMatcher(
        projectApi.endpoints.getProjectsByClient.matchRejected,
        (state, action) => {
          state.loading = false;
          state.error = action.error.message || "Failed to fetch client projects";
        }
      );

    // Create Project
    builder
      .addMatcher(projectApi.endpoints.createProject.matchPending, (state) => {
        state.loading = true;
        state.error = null;
      })
      .addMatcher(
        projectApi.endpoints.createProject.matchFulfilled,
        (state, action) => {
          state.loading = false;
          state.projects.push(action.payload.data);
        }
      )
      .addMatcher(
        projectApi.endpoints.createProject.matchRejected,
        (state, action) => {
          state.loading = false;
          state.error = action.error.message || "Failed to create project";
        }
      );

    // Update Project
    builder
      .addMatcher(projectApi.endpoints.updateProject.matchPending, (state) => {
        state.loading = true;
        state.error = null;
      })
      .addMatcher(
        projectApi.endpoints.updateProject.matchFulfilled,
        (state, action) => {
          state.loading = false;
          const index = state.projects.findIndex(
            (project: Project) => project.id === action.payload.data.id
          );
          if (index !== -1) {
            state.projects[index] = action.payload.data;
          }
          if (state.selectedProject?.id === action.payload.data.id) {
            state.selectedProject = action.payload.data;
          }
        }
      )
      .addMatcher(
        projectApi.endpoints.updateProject.matchRejected,
        (state, action) => {
          state.loading = false;
          state.error = action.error.message || "Failed to update project";
        }
      );

    // Delete Project
    builder
      .addMatcher(projectApi.endpoints.deleteProject.matchPending, (state) => {
        state.loading = true;
        state.error = null;
      })
      .addMatcher(
        projectApi.endpoints.deleteProject.matchFulfilled,
        (state, action) => {
          state.loading = false;
          state.projects = state.projects.filter(
            (project: Project) => project.id !== action.meta.arg.originalArgs
          );
          if (state.selectedProject?.id === action.meta.arg.originalArgs) {
            state.selectedProject = null;
          }
        }
      )
      .addMatcher(
        projectApi.endpoints.deleteProject.matchRejected,
        (state, action) => {
          state.loading = false;
          state.error = action.error.message || "Failed to delete project";
        }
      );
  },
});

export const { clearError, setSelectedProject, clearProjects } = projectSlice.actions;
export default projectSlice.reducer;