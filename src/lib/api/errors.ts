export class ApiError extends Error {
  constructor(
    public status: number,
    public type: string,
    message: string,
    public errors?: { field: string; message: string }[]
  ) {
    super(message);
    this.name = 'ApiError';
  }
}

export function handleApiError(error: unknown): Response {
  if (error instanceof ApiError) {
    return Response.json(
      {
        error: {
          type: error.type,
          detail: error.message,
          ...(error.errors ? { errors: error.errors } : {}),
        },
      },
      { status: error.status }
    );
  }

  console.error('Unhandled API error:', error);
  return Response.json(
    {
      error: {
        type: 'internal_error',
        detail: 'An unexpected error occurred',
      },
    },
    { status: 500 }
  );
}
