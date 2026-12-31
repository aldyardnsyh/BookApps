import axios from 'axios';
import { Plus, RefreshCw } from 'lucide-react';
import { useCallback, useEffect, useMemo, useState } from 'react';
import { Link, useLocation } from 'react-router-dom';
import { getBooks } from '../services/api';
import type { Book } from '../types/book';
import BookCard from './BookCard';
import StateIllustration from './StateIllustration';

type LibraryFilter = 'all' | 'reading' | 'read';

interface MyLibraryProps {
  onBrowseClick: () => void;
}

const FILTER_OPTIONS: { value: LibraryFilter; label: string }[] = [
  { value: 'all', label: 'All' },
  { value: 'reading', label: 'Reading' },
  { value: 'read', label: 'Read' },
];

const SKELETON_CARDS = [1, 2, 3, 4];

const MyLibrary = ({ onBrowseClick }: MyLibraryProps) => {
  const location = useLocation();
  const [books, setBooks] = useState<Book[]>([]);
  const [statusFilter, setStatusFilter] = useState<LibraryFilter>('all');
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState<string | null>(null);

  const loadBooks = useCallback(async (signal?: AbortSignal) => {
    try {
      setLoading(true);
      setError(null);
      const data = await getBooks(signal);
      setBooks(data);
    } catch (err) {
      if (axios.isCancel(err)) {
        return;
      }
      setError('Unable to load your library right now. Please make sure the server is running.');
    } finally {
      if (!signal?.aborted) {
        setLoading(false);
      }
    }
  }, []);

  useEffect(() => {
    const controller = new AbortController();
    loadBooks(controller.signal);
    return () => controller.abort();
  }, [loadBooks]);

  const savedBooks = useMemo(
    () => books.filter((book) => book.status === 'reading' || book.status === 'read'),
    [books]
  );

  const visibleBooks = useMemo(() => {
    if (statusFilter === 'all') {
      return savedBooks;
    }
    return savedBooks.filter((book) => book.status === statusFilter);
  }, [savedBooks, statusFilter]);

  if (loading) {
    return (
      <div className="space-y-4" role="status" aria-label="Loading your library">
        <div className="flex justify-between items-center">
          <div className="space-y-1.5">
            <div className="h-6 w-28 bg-gray-200 rounded-lg animate-pulse" />
            <div className="h-3.5 w-20 bg-gray-100 rounded animate-pulse" />
          </div>
          <div className="h-9 w-9 bg-gray-200 rounded-full animate-pulse" />
        </div>
        <div className="flex space-x-2">
          <div className="h-7 w-14 bg-gray-200 rounded-full animate-pulse" />
          <div className="h-7 w-20 bg-gray-200 rounded-full animate-pulse" />
          <div className="h-7 w-16 bg-gray-200 rounded-full animate-pulse" />
        </div>
        <div className="grid grid-cols-2 gap-4">
          {SKELETON_CARDS.map((card) => (
            <div
              key={card}
              className="bg-white rounded-xl border border-gray-100 overflow-hidden animate-pulse"
            >
              <div className="aspect-[3/4] bg-gray-200" />
              <div className="p-3 space-y-2">
                <div className="h-4 bg-gray-200 rounded w-4/5" />
                <div className="h-3 bg-gray-100 rounded w-3/5" />
              </div>
            </div>
          ))}
        </div>
      </div>
    );
  }

  if (error) {
    return (
      <StateIllustration
        variant="error"
        tone="error"
        title="Something went wrong"
        description={error}
        action={
          <button
            type="button"
            onClick={() => loadBooks()}
            className="inline-flex items-center space-x-2 px-4 py-2.5 bg-blue-600 text-white text-sm font-medium rounded-xl hover:bg-blue-700 active:scale-95 transition-all duration-150 shadow-sm"
          >
            <RefreshCw size={16} />
            <span>Try Again</span>
          </button>
        }
      />
    );
  }

  const returnPath = `${location.pathname}${location.search}`;

  return (
    <div className="space-y-4 animate-in fade-in duration-200">
      <div className="flex justify-between items-center">
        <div>
          <h2 className="text-xl font-bold text-gray-800">My Library</h2>
          <p className="text-xs text-gray-500">
            {savedBooks.length} book{savedBooks.length !== 1 ? 's' : ''} saved
          </p>
        </div>
        <button
          type="button"
          onClick={onBrowseClick}
          aria-label="Browse books to add"
          className="bg-blue-600 text-white p-2 rounded-full hover:bg-blue-700 active:scale-90 transition-all duration-150 shadow-sm"
        >
          <Plus size={20} />
        </button>
      </div>

      <div className="flex space-x-2" role="group" aria-label="Filter saved books by status">
        {FILTER_OPTIONS.map((option) => {
          const isSelected = statusFilter === option.value;
          return (
            <button
              key={option.value}
              type="button"
              aria-pressed={isSelected}
              onClick={() => setStatusFilter(option.value)}
              className={`px-3.5 py-1.5 rounded-full text-xs font-medium active:scale-95 transition-all duration-150 ${
                isSelected
                  ? 'bg-blue-600 text-white shadow-sm'
                  : 'bg-gray-100 text-gray-700 hover:bg-gray-200'
              }`}
            >
              {option.label}
            </button>
          );
        })}
      </div>

      {visibleBooks.length > 0 ? (
        <div className="grid grid-cols-2 gap-4">
          {visibleBooks.map((book) => (
            <Link
              key={book.id}
              to={`/books/${book.id}`}
              state={{ from: returnPath }}
              className="block focus:outline-none focus:ring-2 focus:ring-blue-500 rounded-xl"
            >
              <BookCard book={book} variant="library" />
            </Link>
          ))}
        </div>
      ) : (
        <StateIllustration
          variant="empty"
          size="sm"
          title="No books in this view"
          description="Explore the catalog to add your next great read to your personal shelf."
          action={
            <button
              type="button"
              onClick={onBrowseClick}
              className="px-4 py-2.5 bg-blue-600 text-white text-sm font-medium rounded-xl hover:bg-blue-700 active:scale-95 transition-all duration-150 shadow-sm"
            >
              Browse Catalog
            </button>
          }
        />
      )}
    </div>
  );
};

export default MyLibrary;
