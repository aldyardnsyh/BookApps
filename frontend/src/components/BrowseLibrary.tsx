import axios from 'axios';
import { AlertCircle, BookOpen, Filter, Loader2, Plus, RefreshCw, Search, X } from 'lucide-react';
import { useCallback, useEffect, useMemo, useState, type MouseEvent } from 'react';
import { Link, useLocation, useSearchParams } from 'react-router-dom';
import { toast } from 'sonner';
import { getBooks, updateBookStatus } from '../services/api';
import { BOOK_STATUS_LABELS, type Book } from '../types/book';
import BookCard from './BookCard';

const STATUS_BADGE_STYLES: Record<Book['status'], string> = {
  read: 'bg-green-100 text-green-700',
  reading: 'bg-blue-100 text-blue-700',
  'want-to-read': 'bg-gray-100 text-gray-700',
};

const BrowseLibrary = () => {
  const [searchParams, setSearchParams] = useSearchParams();
  const location = useLocation();
  const [books, setBooks] = useState<Book[]>([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState<string | null>(null);
  const [showFilters, setShowFilters] = useState(true);
  const [updatingBookId, setUpdatingBookId] = useState<number | null>(null);

  const searchTerm = searchParams.get('q') ?? '';
  const selectedGenre = searchParams.get('genre') ?? 'all';

  const updateFilterParams = (nextSearch: string, nextGenre: string) => {
    const nextParams = new URLSearchParams(searchParams);
    nextParams.set('tab', 'library');
    nextParams.set('view', 'browse');

    if (nextSearch) {
      nextParams.set('q', nextSearch);
    } else {
      nextParams.delete('q');
    }

    if (nextGenre && nextGenre !== 'all') {
      nextParams.set('genre', nextGenre);
    } else {
      nextParams.delete('genre');
    }

    setSearchParams(nextParams, { replace: true });
  };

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
      setError('Unable to load books right now. Please make sure the server is running and try again.');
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

  const genres = useMemo(() => {
    const uniqueGenres = Array.from(new Set(books.map((book) => book.genre).filter(Boolean)));
    return ['all', ...uniqueGenres];
  }, [books]);

  const activeGenre = genres.includes(selectedGenre) ? selectedGenre : 'all';

  const filteredBooks = useMemo(() => {
    const normalizedQuery = searchTerm.trim().toLowerCase();
    return books.filter((book) => {
      const matchesSearch =
        !normalizedQuery ||
        book.title.toLowerCase().includes(normalizedQuery) ||
        book.author.toLowerCase().includes(normalizedQuery);
      const matchesGenre = activeGenre === 'all' || book.genre === activeGenre;
      return matchesSearch && matchesGenre;
    });
  }, [books, searchTerm, activeGenre]);

  const hasActiveFilters = searchTerm.trim().length > 0 || activeGenre !== 'all';

  const handleAddToLibrary = async (event: MouseEvent<HTMLButtonElement>, book: Book) => {
    event.preventDefault();
    event.stopPropagation();

    try {
      setUpdatingBookId(book.id);
      const updatedBook = await updateBookStatus(book.id, 'reading');
      setBooks((current) =>
        current.map((item) => (item.id === book.id ? updatedBook : item))
      );
      toast.success(`Added "${book.title}" to your library`);
    } catch {
      toast.error('Failed to add book to your library. Please try again.');
    } finally {
      setUpdatingBookId(null);
    }
  };

  if (loading) {
    return (
      <div className="flex flex-col items-center justify-center h-64 space-y-3" role="status">
        <Loader2 className="h-8 w-8 animate-spin text-blue-500" />
        <p className="text-sm text-gray-500">Loading books...</p>
      </div>
    );
  }

  if (error) {
    return (
      <div className="bg-white rounded-xl border border-red-100 p-6 text-center space-y-3">
        <div className="w-12 h-12 rounded-full bg-red-50 flex items-center justify-center mx-auto">
          <AlertCircle className="text-red-500" size={24} />
        </div>
        <div className="space-y-1">
          <h3 className="font-semibold text-gray-800">Something went wrong</h3>
          <p className="text-sm text-gray-600">{error}</p>
        </div>
        <button
          type="button"
          onClick={() => loadBooks()}
          className="inline-flex items-center space-x-2 px-4 py-2 bg-blue-500 text-white text-sm font-medium rounded-lg hover:bg-blue-600 transition-colors"
        >
          <RefreshCw size={16} />
          <span>Try Again</span>
        </button>
      </div>
    );
  }

  const returnPath = `${location.pathname}${location.search}`;

  return (
    <div className="space-y-4">
      <div className="flex justify-between items-center">
        <h2 className="text-xl font-bold text-gray-800">Browse Library</h2>
        <button
          type="button"
          onClick={() => setShowFilters((prev) => !prev)}
          aria-label="Toggle genre filters"
          aria-expanded={showFilters}
          className={`relative p-2 rounded-lg transition-colors ${
            showFilters || activeGenre !== 'all'
              ? 'text-blue-600 bg-blue-50'
              : 'text-gray-600 hover:text-gray-800'
          }`}
        >
          <Filter size={20} />
          {activeGenre !== 'all' && (
            <span className="absolute top-1.5 right-1.5 w-2 h-2 bg-blue-600 rounded-full" />
          )}
        </button>
      </div>

      <div className="relative">
        <Search className="absolute left-3 top-3.5 text-gray-400" size={18} />
        <input
          type="text"
          aria-label="Search books by title or author"
          placeholder="Search by title or author..."
          value={searchTerm}
          onChange={(event) => updateFilterParams(event.target.value, activeGenre)}
          className="w-full pl-10 pr-10 py-3 bg-gray-100 rounded-xl border-none focus:outline-none focus:ring-2 focus:ring-blue-500 text-sm"
        />
        {searchTerm && (
          <button
            type="button"
            onClick={() => updateFilterParams('', activeGenre)}
            aria-label="Clear search"
            className="absolute right-3 top-3 text-gray-400 hover:text-gray-600 p-0.5"
          >
            <X size={18} />
          </button>
        )}
      </div>

      {showFilters && (
        <div className="flex space-x-2 overflow-x-auto pb-2" role="group" aria-label="Filter by genre">
          {genres.map((genre) => {
            const isSelected = activeGenre === genre;
            return (
              <button
                key={genre}
                type="button"
                aria-pressed={isSelected}
                onClick={() => updateFilterParams(searchTerm, genre)}
                className={`px-4 py-2 rounded-full text-sm font-medium whitespace-nowrap transition-colors ${
                  isSelected
                    ? 'bg-blue-500 text-white'
                    : 'bg-gray-100 text-gray-700 hover:bg-gray-200'
                }`}
              >
                {genre === 'all' ? 'All Genres' : genre}
              </button>
            );
          })}
        </div>
      )}

      <div className="flex items-center justify-between text-sm text-gray-600">
        <span>
          {filteredBooks.length} book{filteredBooks.length !== 1 ? 's' : ''} found
        </span>
        {hasActiveFilters && (
          <button
            type="button"
            onClick={() => updateFilterParams('', 'all')}
            className="text-blue-600 hover:text-blue-700 font-medium text-xs"
          >
            Clear filters
          </button>
        )}
      </div>

      {filteredBooks.length > 0 ? (
        <div className="space-y-3">
          {filteredBooks.map((book) => (
            <div key={book.id} className="relative">
              <Link
                to={`/books/${book.id}`}
                state={{ from: returnPath }}
                className="block focus:outline-none focus:ring-2 focus:ring-blue-500 rounded-xl"
              >
                <BookCard book={book} variant="discover" />
              </Link>
              {book.status === 'want-to-read' ? (
                <button
                  type="button"
                  disabled={updatingBookId === book.id}
                  aria-label={`Add ${book.title} to library`}
                  onClick={(event) => handleAddToLibrary(event, book)}
                  className="absolute top-4 right-4 bg-green-500 text-white p-2 rounded-full hover:bg-green-600 disabled:opacity-60 transition-colors shadow-sm"
                >
                  {updatingBookId === book.id ? (
                    <Loader2 size={16} className="animate-spin" />
                  ) : (
                    <Plus size={16} />
                  )}
                </button>
              ) : (
                <span
                  className={`absolute top-4 right-4 px-2.5 py-1 rounded-full text-xs font-medium pointer-events-none ${STATUS_BADGE_STYLES[book.status]}`}
                >
                  {BOOK_STATUS_LABELS[book.status]}
                </span>
              )}
            </div>
          ))}
        </div>
      ) : (
        <div className="bg-white rounded-xl border border-gray-100 py-10 px-6 text-center space-y-3">
          <div className="w-12 h-12 rounded-full bg-gray-100 flex items-center justify-center mx-auto">
            <BookOpen className="text-gray-400" size={24} />
          </div>
          <div className="space-y-1">
            <h3 className="font-semibold text-gray-800">No results found</h3>
            <p className="text-sm text-gray-500">
              Try adjusting your search or genre filter to find what you're looking for.
            </p>
          </div>
          {hasActiveFilters && (
            <button
              type="button"
              onClick={() => updateFilterParams('', 'all')}
              className="px-4 py-2 bg-gray-100 text-gray-700 text-sm font-medium rounded-lg hover:bg-gray-200 transition-colors"
            >
              Reset filters
            </button>
          )}
        </div>
      )}
    </div>
  );
};

export default BrowseLibrary;
