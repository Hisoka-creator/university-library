import type { Book } from "./types";

const API_URL: string = import.meta.env.VITE_API_URL ?? "http://localhost:3000";

export async function getBooks(signal: AbortSignal): Promise<Book[]> {
  let response: Response;

  try {
    response = await fetch(`${API_URL}/api/books`, { signal });
  } catch (error) {
    if (signal.aborted) throw error;
    throw new Error("Cannot reach the API. Check that the server is running.");
  }

  if (!response.ok) {
    throw new Error(`The API returned an error (status ${response.status}).`);
  }

  const data: unknown = await response.json();
  if (!Array.isArray(data)) {
    throw new Error("The API sent data in an unexpected format.");
  }
  return data as Book[];
}
