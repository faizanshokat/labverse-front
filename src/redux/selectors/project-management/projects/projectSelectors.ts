import { RootState } from "@/redux/store";
import { ProjectStatus } from "@/redux/types/project-management/projects/projectTypes";

export const selectProjects = (state: RootState) => state.projects;
export const selectAllProjects = (state: RootState) => state.projects.projects;
export const selectSelectedProject = (state: RootState) =>
  state.projects.selectedProject;
export const selectProjectsLoading = (state: RootState) => state.projects.loading;
export const selectProjectsError = (state: RootState) => state.projects.error;

// Utility selectors
export const selectProjectById = (state: RootState, projectId: string) =>
  state.projects.projects.find((project) => project.id === projectId);

export const selectProjectsByStatus = (state: RootState, status: ProjectStatus) =>
  state.projects.projects.filter((project) => project.status === status);

export const selectProjectsByClient = (state: RootState, clientId: string) =>
  state.projects.projects.filter((project) => project.creatorId === clientId);

export const selectActiveProjects = (state: RootState) =>
  state.projects.projects.filter((project) => 
    project.status === ProjectStatus.IN_PROGRESS || 
    project.status === ProjectStatus.PLANNING
  );

export const selectCompletedProjects = (state: RootState) =>
  state.projects.projects.filter((project) => 
    project.status === ProjectStatus.COMPLETED
  );

export const selectProjectsCount = (state: RootState) => 
  state.projects.projects.length;

export const selectProjectsCountByStatus = (state: RootState) => {
  const projects = state.projects.projects;
  return {
    [ProjectStatus.PLANNING]: projects.filter(p => p.status === ProjectStatus.PLANNING).length,
    [ProjectStatus.IN_PROGRESS]: projects.filter(p => p.status === ProjectStatus.IN_PROGRESS).length,
    [ProjectStatus.COMPLETED]: projects.filter(p => p.status === ProjectStatus.COMPLETED).length,
    [ProjectStatus.ON_HOLD]: projects.filter(p => p.status === ProjectStatus.ON_HOLD).length,
    [ProjectStatus.CANCELLED]: projects.filter(p => p.status === ProjectStatus.CANCELLED).length,
  };
};