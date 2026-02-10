export function parsePaginationQuery(query?: {
  page?: number | string | null;
  limit?: number | string | null;
  search?: string | null;
}) {
  const page = Math.max(Number(query?.page ?? 1), 1);
  const limit = Math.min(Math.max(Number(query?.limit ?? 0), 25), 100);
  const search = query?.search as string | undefined;
  const numberStarts = (page - 1) * limit + 1;

  return { page, limit, search, numberStarts };
}
