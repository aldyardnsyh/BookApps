export type BookStatus = 'read' | 'reading' | 'want-to-read';

export interface Book {
  id: number;
  title: string;
  author: string;
  cover: string;
  rating: number;
  pages: number;
  genre: string;
  status: BookStatus;
}

export const BOOK_STATUS_LABELS: Record<BookStatus, string> = {
  read: 'Read',
  reading: 'Reading',
  'want-to-read': 'Want to Read',
};
