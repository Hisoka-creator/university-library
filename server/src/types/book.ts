export interface Book {
  id: number;
  title: string;
  author: string;
  genre: string;
  availability: string;
}

export interface ApiError {
  error: string;
}
