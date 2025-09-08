// Error handling utility for Redux operations
export interface ApiError {
  data?: {
    message?: string;
    errors?: Record<string, string[]>;
  };
  message?: string;
  status?: number;
  error?: string;
}

// RTK Query error interface
export interface RTKQueryError {
  status?: number | string;
  data?: unknown;
  error?: string;
  message?: string;
}

export const getErrorMessage = (error: unknown): string => {
  // Handle null, undefined, or empty object
  if (
    !error ||
    (typeof error === "object" && Object.keys(error).length === 0)
  ) {
    return "Network error. Please check your connection and try again.";
  }

  const apiError = error as ApiError & RTKQueryError;

  // Check for validation errors first
  if (apiError?.data?.errors) {
    const errorMessages = Object.values(apiError.data.errors).flat();
    return errorMessages.join(", ");
  }

  // Check for API error message
  if (apiError?.data?.message) {
    return apiError.data.message;
  }

  // Check for RTK Query error
  if (apiError?.error) {
    return apiError.error;
  }

  // Check for generic error message
  if (apiError?.message) {
    return apiError.message;
  }

  // Status-based error messages
  if (apiError?.status) {
    const status =
      typeof apiError.status === "string"
        ? parseInt(apiError.status)
        : apiError.status;
    switch (status) {
      case 400:
        return "Invalid request. Please check your input.";
      case 401:
        return "You need to log in to perform this action.";
      case 403:
        return "You don't have permission to perform this action.";
      case 404:
        return "The requested resource was not found.";
      case 409:
        return "A conflict occurred. This resource may already exist.";
      case 422:
        return "The provided data is invalid.";
      case 500:
        return "Server error. Please try again later.";
      default:
        return "An unexpected error occurred.";
    }
  }

  return "An unexpected error occurred. Please try again.";
};

export const handleApiError = (error: unknown): string => {
  const message = getErrorMessage(error);
  return message;
};

// Toast message helpers for consistent messaging
export const toastMessages = {
  employee: {
    createSuccess: (name: string) => `Employee "${name}" created successfully!`,
    createError: "Failed to create employee. Please try again.",
    updateSuccess: (name: string) => `Employee "${name}" updated successfully!`,
    updateError: "Failed to update employee. Please try again.",
    deleteSuccess: (name: string) => `Employee "${name}" deleted successfully!`,
    deleteError: "Failed to delete employee. Please try again.",
    fetchError: "Failed to load employee data.",
    notFound: "Employee not found.",
  },
  general: {
    loading: "Loading...",
    refreshed: "Data refreshed successfully!",
    unauthorized: "Please log in to continue.",
    forbidden: "You don't have permission to perform this action.",
    networkError: "Network error. Please check your connection.",
  },
} as const;
