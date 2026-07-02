export function success<T>(data: T): Response {
  return Response.json({ data }, { status: 200 });
}

export function created<T>(data: T, location: string): Response {
  return Response.json({ data }, { status: 201, headers: { Location: location } });
}

export function noContent(): Response {
  return new Response(null, { status: 204 });
}
