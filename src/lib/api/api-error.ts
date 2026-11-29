const NOT_FOUND_STATUS = 404;

export class ApiError extends Error {
  readonly status: number;

  constructor(message: string, status = 400) {
    super(message);
    this.name = 'ApiError';
    this.status = status;
  }
}

export function isNotFoundError(error: unknown) {
  return error instanceof ApiError && error.status === NOT_FOUND_STATUS;
}

export function getErrorMessage(
  error: unknown,
  fallback = 'Something went wrong. Please try again.',
) {
  if (error instanceof Error && error.message) {
    return error.message;
  }
  return fallback;
}
