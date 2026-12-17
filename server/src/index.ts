import express, { NextFunction, Request, Response } from "express";
import cors from "cors";
import bookRoutes from "./routes/books";

const app = express();
const PORT = Number(process.env.PORT) || 3000;

app.use(cors({ origin: ["http://localhost:5173", "http://127.0.0.1:5173"] }));
app.use(express.json());

app.use("/api/books", bookRoutes);

// request to any other route will return a 404 error
app.use((_req: Request, res: Response) => {
  res.status(404).json({ error: "Route not found." });
});

// Unexpected errors (for example, malformed JSON)
app.use((err: Error & { status?: number }, _req: Request, res: Response, _next: NextFunction) => {
  console.error(err);
  const status = err.status ?? 500;
  res.status(status).json({ error: status === 500 ? "Internal server error." : "Bad request." });
});

app.listen(PORT, () => {
  console.log(`API running at http://localhost:${PORT}/api/books`);
});
