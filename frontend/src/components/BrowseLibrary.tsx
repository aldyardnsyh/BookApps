import axios from 'axios';
import { ArrowUpDown, Filter, Loader2, Plus, RefreshCw, Search, X } from 'lucide-react';
import {
  useCallback,
  useEffect,
  useMemo,
  useRef,
  useState,
  type KeyboardEvent,
  type MouseEvent,
} from 'react';
import { Link, useLocation, useSearchParams } from 'react-router-dom';
import { toast } from 'sonner';
import { getBooks, updateBookStatus } from '../services/api';
import { BOOK_STATUS_LABELS, type Book } from '../types/book';
import BookCard from './BookCard';
import StateIllustration from './StateIllustration';

type SortOption = 'default' | 'rating' | 'pages' | 'title';

const VALID_SORT_OPTIONS = new Set<SortOption>(['default', 'rating', 'pages', 'title']);
const SKELETON_ITEMS = [1, 2, 3, 4];

const STATUS_BADGE_STYLES: Record<Book['status'], string> = {
  read: 'bg-green-100 text-green-700',
  reading: 'bg-blue-100 text-blue-700',
  'want-to-read': 'bg-gray-100 text-gray-700',
};

const BrowseLibrary = () => {
  const [searchParams, setSearchParams] = useSearchParams();
  const location = useLocation();
  const searchInputRef = useRef<HTMLInputElement>(null);
  const [books, setBooks] = useState<Book[]>([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState<string | null>(null);
  const [showFilters, setShowFilters] = useState(true);
  const [updatingBookId, setUpdatingBookId] = useState<number | null>(null);

  const searchTerm = searchParams.get('q') ?? '';
  const selectedGenre = searchParams.get('genre') ?? 'all';
  const rawSort = searchParams.get('sort') as SortOption | null;
  const sortBy: SortOption = rawSort && VALID_SORT_OPTIONS.has(rawSort) ? rawSort : 'default';

  const updateFilterParams = useCallback(
    (nextSearch: string, nextGenre: string, nextSort: SortOption) => {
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

      if (nextSort && nextSort !== 'default') {
        nextParams.set('sort', nextSort);
      } else {
        nextParams.delete('sort');
      }

      setSearchParams(nextParams, { replace: true });
    },
    [searchParams, setSearchParams]
  );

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

  useEffect(() => {
    const handleGlobalKeyDown = (event: globalThis.KeyboardEvent) => {
      if (event.key !== '/' || event.ctrlKey || event.metaKey || event.altKey) {
        return;
      }
      const target = event.target as HTMLElement | null;
      if (
        target &&
        (target.tagName === 'INPUT' ||
          target.tagName === 'TEXTAREA' ||
          target.tagName === 'SELECT' ||
          target.isContentEditable)
      ) {
        return;
      }
      event.preventDefault();
      searchInputRef.current?.focus();
    };

    window.addEventListener('keydown', handleGlobalKeyDown);
    return () => window.removeEventListener('keydown', handleGlobalKeyDown);
  }, []);

  const genres = useMemo(() => {
    const uniqueGenres = Array.from(new Set(books.map((book) => book.genre).filter(Boolean)));
    return ['all', ...uniqueGenres];
  }, [books]);

  const activeGenre = genres.includes(selectedGenre) ? selectedGenre : 'all';

  const filteredBooks = useMemo(() => {
    const normalizedQuery = searchTerm.trim().toLowerCase();
    const matched = books.filter((book) => {
      const matchesSearch =
        !normalizedQuery ||
        book.title.toLowerCase().includes(normalizedQuery) ||
        book.author.toLowerCase().includes(normalizedQuery);
      const matchesGenre = activeGenre === 'all' || book.genre === activeGenre;
      return matchesSearch && matchesGenre;
    });

    if (sortBy === 'rating') {
      return [...matched].sort((a, b) => b.rating - a.rating);
    }
    if (sortBy === 'pages') {
      return [...matched].sort((a, b) => b.pages - a.pages);
    }
    if (sortBy === 'title') {
      return [...matched].sort((a, b) => a.title.localeCompare(b.title));
    }
    return matched;
  }, [books, searchTerm, activeGenre, sortBy]);

  const hasActiveFilters =
    searchTerm.trim().length > 0 || activeGenre !== 'all' || sortBy !== 'default';

  const handleSearchKeyDown = (event: KeyboardEvent<HTMLInputElement>) => {
    if (event.key === 'Escape') {
      if (searchTerm) {
        updateFilterParams('', activeGenre, sortBy);
      } else {
        searchInputRef.current?.blur();
      }
    }
  };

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
      <div className="space-y-4" role="status" aria-label="Loading books">
        <div className="flex justify-between items-center">
          <div className="h-7 w-36 bg-gray-200 rounded-lg animate-pulse" />
          <div className="h-9 w-9 bg-gray-200 rounded-lg animate-pulse" />
        </div>
        <div className="h-12 w-full bg-gray-200 rounded-xl animate-pulse" />
        <div className="flex space-x-2">
          <div className="h-9 w-24 bg-gray-200 rounded-full animate-pulse" />
          <div className="h-9 w-20 bg-gray-200 rounded-full animate-pulse" />
          <div className="h-9 w-24 bg-gray-200 rounded-full animate-pulse" />
        </div>
        <div className="space-y-3">
          {SKELETON_ITEMS.map((item) => (
            <div
              key={item}
              className="bg-white rounded-xl border border-gray-100 p-4 flex space-x-3 animate-pulse"
            >
              <div className="w-16 h-20 bg-gray-200 rounded-lg flex-shrink-0" />
              <div className="flex-1 space-y-2.5 py-0.5">
                <div className="h-4 bg-gray-200 rounded w-3/4" />
                <div className="h-3.5 bg-gray-100 rounded w-1/2" />
                <div className="flex justify-between pt-1">
                  <div className="h-5 bg-gray-100 rounded-full w-16" />
                  <div className="h-4 bg-gray-100 rounded w-10" />
                </div>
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
        <h2 className="text-xl font-bold text-gray-800">Browse Library</h2>
        <button
          type="button"
          onClick={() => setShowFilters((prev) => !prev)}
          aria-label="Toggle genre filters"
          aria-expanded={showFilters}
          className={`relative p-2 rounded-lg active:scale-95 transition-all duration-150 ${
            showFilters || activeGenre !== 'all'
              ? 'text-blue-600 bg-blue-50'
              : 'text-gray-600 hover:text-gray-800 hover:bg-gray-100'
          }`}
        >
          <Filter size={20} />
          {activeGenre !== 'all' && (
            <span className="absolute top-1.5 right-1.5 w-2 h-2 bg-blue-600 rounded-full" />
          )}
        </button>
      </div>

      <div className="relative">
        <Search className="absolute left-3.5 top-3.5 text-gray-400 pointer-events-none" size={18} />
        <input
          ref={searchInputRef}
          type="text"
          aria-label="Search books by title or author"
          placeholder="Search by title or author... (Press /)"
          value={searchTerm}
          onChange={(event) => updateFilterParams(event.target.value, activeGenre, sortBy)}
          onKeyDown={handleSearchKeyDown}
          className="w-full pl-10 pr-10 py-3 bg-gray-100 rounded-xl border border-transparent focus:bg-white focus:border-blue-300 focus:outline-none focus:ring-2 focus:ring-blue-500/20 text-sm transition-all duration-150"
        />
        {searchTerm && (
          <button
            type="button"
            onClick={() => updateFilterParams('', activeGenre, sortBy)}
            aria-label="Clear search"
            className="absolute right-2.5 top-2.5 text-gray-400 hover:text-gray-600 hover:bg-gray-200/70 rounded-full p-1 active:scale-90 transition-all duration-150"
          >
            <X size={16} />
          </button>
        )}
      </div>

      {showFilters && (
        <div
          className="flex space-x-2 overflow-x-auto pb-1 scrollbar-none animate-in fade-in duration-150"
          role="group"
          aria-label="Filter by genre"
        >
          {genres.map((genre) => {
            const isSelected = activeGenre === genre;
            return (
              <button
                key={genre}
                type="button"
                aria-pressed={isSelected}
                onClick={() => updateFilterParams(searchTerm, genre, sortBy)}
                className={`px-4 py-2 rounded-full text-sm font-medium whitespace-nowrap active:scale-95 transition-all duration-150 ${
                  isSelected
                    ? 'bg-blue-600 text-white shadow-sm'
                    : 'bg-gray-100 text-gray-700 hover:bg-gray-200'
                }`}
              >
                {genre === 'all' ? 'All Genres' : genre}
              </button>
            );
          })}
        </div>
      )}

      <div className="flex items-center justify-between gap-2 text-sm text-gray-600">
        <div className="flex items-center gap-2">
          <span>
            {filteredBooks.length} book{filteredBooks.length !== 1 ? 's' : ''} found
          </span>
          {hasActiveFilters && (
            <button
              type="button"
              onClick={() => updateFilterParams('', 'all', 'default')}
              className="text-blue-600 hover:text-blue-700 font-medium text-xs active:scale-95 transition-transform"
            >
              Reset
            </button>
          )}
        </div>
        <label className="inline-flex items-center gap-1.5 text-xs text-gray-600">
          <ArrowUpDown size={14} className="text-gray-400" />
          <select
            aria-label="Sort books"
            value={sortBy}
            onChange={(event) =>
              updateFilterParams(searchTerm, activeGenre, event.target.value as SortOption)
            }
            className="bg-white border border-gray-200 rounded-lg px-2 py-1 text-xs font-medium text-gray-700 hover:border-gray-300 focus:outline-none focus:ring-2 focus:ring-blue-500/30 transition-colors cursor-pointer"
          >
            <option value="default">Default</option>
            <option value="rating">Highest Rated</option>
            <option value="pages">Most Pages</option>
            <option value="title">Title A–Z</option>
          </select>
        </label>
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
                  className="absolute top-4 right-4 bg-green-500 text-white p-2 rounded-full hover:bg-green-600 active:scale-90 disabled:opacity-60 transition-all duration-150 shadow-sm"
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
        <StateIllustration
          variant="not-found"
          size="sm"
          title="No results found"
          description="Try adjusting your search keyword or genre filter to discover more books."
          action={
            hasActiveFilters ? (
              <button
                type="button"
                onClick={() => updateFilterParams('', 'all', 'default')}
                className="px-4 py-2 bg-gray-100 text-gray-700 text-sm font-medium rounded-xl hover:bg-gray-200 active:scale-95 transition-all duration-150"
              >
                Reset filters
              </button>
            ) : undefined
          }
        />
      )}
    </div>
  );
};

export default BrowseLibrary;
