export interface ProjectsState {
  projects: Project[];
  selectedProject: Project | null;
  loading: boolean;
  error: string | null;
}

export interface Project {
  id: string;
  name: string;
  description?: string;
  startDate?: Date;
  endDate?: Date;
  status: ProjectStatus;
  budget?: number;
  creatorId?: string;
  creator?: Creator;
  createdAt: string;
  updatedAt: string;
}

export interface Creator {
  id: string;
  // Add other client properties as needed based on your Client entity
}

export interface CreateProject {
  name: string;
  description?: string;
  startDate?: Date;
  endDate?: Date;
  status?: ProjectStatus;
  budget?: number;
  creatorId?: string;
}

export interface UpdateProject {
  id: string;
  name?: string;
  description?: string;
  startDate?: Date;
  endDate?: Date;
  status?: ProjectStatus;
  budget?: number;
  creatorId?: string;
}

export interface ProjectResponse {
  success: boolean;
  message: string;
  data: Project;
}

export interface ProjectsResponse {
  success: boolean;
  message: string;
  data: Project[];
}

export interface ProjectDetailsResponse {
  success: boolean;
  message: string;
  data: ProjectDetails;
}

export interface ProjectDetails {
  id: string;
  name: string;
  description?: string;
  status: ProjectStatus;
  startDate?: Date;
  endDate?: Date;
  technologies: Technology[];
  members: ProjectMember[];
}

export interface Technology {
  id: string;
  name: string;
}

export interface ProjectMember {
  id: string;
  name: string;
}

export interface ProjectError {
  message: string;
  statusCode?: number;
}

export enum ProjectStatus {
  PLANNING = 'Planning',
  IN_PROGRESS = 'In Progress',
  COMPLETED = 'Completed',
  ON_HOLD = 'On Hold',
  CANCELLED = 'Cancelled',
}