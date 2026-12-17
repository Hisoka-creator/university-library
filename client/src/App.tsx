import { useEffect, useState } from "react";
import { getBooks } from "./api";
import type { Book } from "./types";
import BookTables from "./components/BookTables";

export default function App() {
  const [books, setBooks] = useState<Book[]>([]);
  const [loading, setLoading] = useState<boolean>(true);
  const [error, setError] = useState<string | null>(null);
  const [attempt, setAttempt] = useState<number>(0);

  
  useEffect(() => {
    const controller = new AbortController();
    setLoading(true);
    setError(null);

    getBooks(controller.signal)
      .then((data) => setBooks(data))
      .catch((err: unknown) => {
        if (controller.signal.aborted) return;
        setError(err instanceof Error ? err.message : "Something went wrong.");
      })
      .finally(() => {
        if (!controller.signal.aborted) setLoading(false);
      });

    return () => controller.abort();
  }, [attempt]);

  return (
    <main>
      <header>
        <h1>University Library</h1>
      </header>

      {loading && <p className="message" role="status">Loading books...</p>}

      {!loading && error && (
        <div className="message error" role="alert">
          <p>{error}</p>
          <button onClick={() => setAttempt((n) => n + 1)}>Try again</button>
        </div>
      )}

      {!loading && !error && books.length === 0 && <p className="message">No books found.</p>}

      {!loading && !error && books.length > 0 && <BookTables books={books} />}
    </main>
  );
}
