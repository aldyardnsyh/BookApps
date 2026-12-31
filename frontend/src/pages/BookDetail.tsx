import axios from 'axios';
import {
  AlertCircle,
  ArrowLeft,
  BookOpen,
  Check,
  Loader2,
  Plus,
  RefreshCw,
  Star,
  Tag,
} from 'lucide-react';
import { useCallback, useEffect, useState } from 'react';
import { useLocation, useNavigate, useParams } from 'react-router-dom';
import { toast } from 'sonner';
import BookCover from '../components/BookCover';
import { getBookById, updateBookStatus } from '../services/api';
import { BOOK_STATUS_LABELS, type Book, type BookStatus } from '../types/book';

interface BookDetailLocationState {
  from?: string;
}

const READING_STATUSES: BookStatus[] = ['want-to-read', 'reading', 'read'];

const STATUS_BADGE_STYLES: Record<BookStatus, string> = {
  read: 'bg-green-100 text-green-700',
  reading: 'bg-blue-100 text-blue-700',
  'want-to-read': 'bg-gray-100 text-gray-700',
};

const BookDetail = () => {
  const { id } = useParams<{ id: string }>();
  const navigate = useNavigate();
  const location = useLocation();
  const locationState = location.state as BookDetailLocationState | null;
  const backTarget = locationState?.from || '/?tab=library&view=browse';

  const [book, setBook] = useState<Book | null>(null);
  const [loading, setLoading] = useState(true);
  const [notFound, setNotFound] = useState(false);
  const [error, setError] = useState<string | null>(null);
  const [saving, setSaving] = useState(false);

  const loadBook = useCallback(
    async (signal?: AbortSignal) => {
      if (!id || !/^\d+$/.test(id)) {
        setNotFound(true);
        setLoading(false);
        return;
      }

      try {
        setLoading(true);
        setNotFound(false);
        setError(null);
        const data = await getBookById(id, signal);
        setBook(data);
      } catch (err) {
        if (axios.isCancel(err)) {
          return;
        }
        if (axios.isAxiosError(err) && err.response?.status === 404) {
          setNotFound(true);
        } else {
          setError(
            'Unable to load book details right now. Please make sure the server is running and try again.'
          );
        }
      } finally {
        if (!signal?.aborted) {
          setLoading(false);
        }
      }
    },
    [id]
  );

  useEffect(() => {
    const controller = new AbortController();
    loadBook(controller.signal);
    return () => controller.abort();
  }, [loadBook]);

  const handleBack = () => {
    navigate(backTarget);
  };

  const handleStatusChange = async (nextStatus: BookStatus) => {
    if (!book || book.status === nextStatus) {
      return;
    }

    try {
      setSaving(true);
      const updatedBook = await updateBookStatus(book.id, nextStatus);
      setBook(updatedBook);
      const message =
        nextStatus === 'reading' && book.status === 'want-to-read'
          ? `Added "${book.title}" to your library`
          : `Updated status to "${BOOK_STATUS_LABELS[nextStatus]}"`;
      toast.success(message);
    } catch {
      toast.error('Failed to update book status. Please try again.');
    } finally {
      setSaving(false);
    }
  };

  return (
    <div className="min-h-screen bg-gray-50 max-w-md mx-auto">
      <header className="bg-white border-b border-gray-200 px-4 py-3 sticky top-0 z-40">
        <div className="flex items-center space-x-3">
          <button
            type="button"
            onClick={handleBack}
            aria-label="Back to browse library"
            className="p-1.5 -ml-1.5 text-gray-600 hover:text-gray-900 hover:bg-gray-100 rounded-lg transition-colors"
          >
            <ArrowLeft size={20} />
          </button>
          <h1 className="text-lg font-bold text-gray-800 truncate">Book Details</h1>
        </div>
      </header>

      <main className="px-4 py-6">
        {loading ? (
          <div className="flex flex-col items-center justify-center h-64 space-y-3" role="status">
            <Loader2 className="h-8 w-8 animate-spin text-blue-500" />
            <p className="text-sm text-gray-500">Loading book details...</p>
          </div>
        ) : notFound ? (
          <div className="bg-white rounded-2xl border border-gray-100 p-8 text-center space-y-4">
            <div className="w-14 h-14 rounded-full bg-gray-100 flex items-center justify-center mx-auto">
              <BookOpen className="text-gray-400" size={28} />
            </div>
            <div className="space-y-1">
              <h2 className="text-lg font-bold text-gray-800">Book not found</h2>
              <p className="text-sm text-gray-500">
                The book you're looking for doesn't exist or may have been removed.
              </p>
            </div>
            <button
              type="button"
              onClick={handleBack}
              className="px-5 py-2.5 bg-blue-500 text-white text-sm font-medium rounded-xl hover:bg-blue-600 transition-colors"
            >
              Back to Browse
            </button>
          </div>
        ) : error ? (
          <div className="bg-white rounded-2xl border border-red-100 p-8 text-center space-y-4">
            <div className="w-14 h-14 rounded-full bg-red-50 flex items-center justify-center mx-auto">
              <AlertCircle className="text-red-500" size={28} />
            </div>
            <div className="space-y-1">
              <h2 className="text-lg font-bold text-gray-800">Unable to load book</h2>
              <p className="text-sm text-gray-600">{error}</p>
            </div>
            <div className="flex items-center justify-center space-x-3">
              <button
                type="button"
                onClick={() => loadBook()}
                className="inline-flex items-center space-x-2 px-4 py-2.5 bg-blue-500 text-white text-sm font-medium rounded-xl hover:bg-blue-600 transition-colors"
              >
                <RefreshCw size={16} />
                <span>Try Again</span>
              </button>
              <button
                type="button"
                onClick={handleBack}
                className="px-4 py-2.5 bg-gray-100 text-gray-700 text-sm font-medium rounded-xl hover:bg-gray-200 transition-colors"
              >
                Back
              </button>
            </div>
          </div>
        ) : book ? (
          <div className="bg-white rounded-2xl shadow-sm border border-gray-100 overflow-hidden">
            <div className="bg-gradient-to-br from-blue-50 via-purple-50 to-indigo-50 px-6 py-8 flex justify-center">
              <div className="w-44 aspect-[2/3] rounded-xl overflow-hidden shadow-md bg-white">
                <BookCover
                  src={book.cover}
                  alt={book.title}
                  fallbackClassName="bg-gradient-to-br from-blue-100 to-purple-100"
                  iconClassName="text-blue-500"
                  iconSize={48}
                />
              </div>
            </div>

            <div className="p-6 space-y-5">
              <div className="space-y-2 text-center">
                <div className="flex items-center justify-center space-x-2">
                  <span className="inline-flex items-center space-x-1 text-xs font-medium bg-purple-100 text-purple-700 px-2.5 py-1 rounded-full">
                    <Tag size={12} />
                    <span>{book.genre}</span>
                  </span>
                  <span
                    className={`text-xs font-medium px-2.5 py-1 rounded-full ${STATUS_BADGE_STYLES[book.status]}`}
                  >
                    {BOOK_STATUS_LABELS[book.status]}
                  </span>
                </div>
                <h2 className="text-2xl font-bold text-gray-900 leading-tight">{book.title}</h2>
                <p className="text-sm text-gray-600">by {book.author}</p>
              </div>

              <div className="grid grid-cols-3 gap-3 py-4 border-y border-gray-100">
                <div className="text-center">
                  <div className="flex items-center justify-center space-x-1 text-base font-bold text-gray-900">
                    <Star size={16} className="text-yellow-400 fill-yellow-400" />
                    <span>{book.rating}</span>
                  </div>
                  <p className="text-xs text-gray-500 mt-0.5">Rating</p>
                </div>
                <div className="text-center border-x border-gray-100">
                  <div className="text-base font-bold text-gray-900">{book.pages}</div>
                  <p className="text-xs text-gray-500 mt-0.5">Pages</p>
                </div>
                <div className="text-center">
                  <div className="text-base font-bold text-gray-900 truncate px-1">{book.genre}</div>
                  <p className="text-xs text-gray-500 mt-0.5">Genre</p>
                </div>
              </div>

              {book.status === 'want-to-read' ? (
                <button
                  type="button"
                  disabled={saving}
                  onClick={() => handleStatusChange('reading')}
                  className="w-full flex items-center justify-center space-x-2 py-3 px-4 bg-blue-600 text-white font-medium rounded-xl hover:bg-blue-700 disabled:opacity-60 transition-colors"
                >
                  {saving ? <Loader2 size={18} className="animate-spin" /> : <Plus size={18} />}
                  <span>Add to Library</span>
                </button>
              ) : (
                <div className="space-y-3">
                  <div className="w-full flex items-center justify-center space-x-2 py-2.5 px-4 bg-green-50 text-green-700 font-medium text-sm rounded-xl border border-green-100">
                    <Check size={16} />
                    <span>In Your Library ({BOOK_STATUS_LABELS[book.status]})</span>
                  </div>
                  <div className="space-y-1.5">
                    <p className="text-xs font-medium text-gray-500 text-center">
                      Update reading status
                    </p>
                    <div className="grid grid-cols-3 gap-2">
                      {READING_STATUSES.map((statusOption) => {
                        const isActive = book.status === statusOption;
                        return (
                          <button
                            key={statusOption}
                            type="button"
                            disabled={saving || isActive}
                            onClick={() => handleStatusChange(statusOption)}
                            className={`py-2 px-2 rounded-lg text-xs font-medium transition-colors ${
                              isActive
                                ? 'bg-blue-500 text-white'
                                : 'bg-gray-100 text-gray-700 hover:bg-gray-200 disabled:opacity-60'
                            }`}
                          >
                            {BOOK_STATUS_LABELS[statusOption]}
                          </button>
                        );
                      })}
                    </div>
                  </div>
                </div>
              )}
            </div>
          </div>
        ) : null}
      </main>
    </div>
  );
};

export default BookDetail;
