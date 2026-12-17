import { Router, Request, Response } from "express";
import { books } from "../data/books";
import { ApiError, Book } from "../types/book";

const router = Router();

// GET /api/books : all records as a JSON array
router.get("/", (_req: Request, res: Response<Book[]>) => {
  res.status(200).json(books);
});

// GET /api/books/:id : one record
router.get("/:id", (req: Request<{ id: string }>, res: Response<Book | ApiError>) => {
  const { id } = req.params;

  if (!/^[1-9]\d*$/.test(id)) {
    res.status(400).json({ error: "Invalid ID. Use a positive whole number." });
    return;
  }

  const book = books.find((item) => item.id === Number(id));

  if (!book) {
    res.status(404).json({ error: `Book with ID ${id} was not found.` });
    return;
  }

  res.status(200).json(book);
});

export default router;
