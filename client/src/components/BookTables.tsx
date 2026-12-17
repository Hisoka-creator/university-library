import type { Book } from "../types";

export default function BookTables({ books }: { books: Book[] }) {
  return (
    <table>
      <thead>
        <tr>
          <th>Title</th>
          <th>Author</th>
          <th>Genre</th>
          <th>Availability</th>
        </tr>
      </thead>
      <tbody>
        {books.map((book) => (
          <tr key={book.id}>
            <td>{book.title}</td>
            <td>{book.author}</td>
            <td>{book.genre}</td>
            <td>{book.availability}</td>
          </tr>
        ))}
      </tbody>
    </table>
  );
}
