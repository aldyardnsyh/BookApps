import { useEffect, useState, type SyntheticEvent } from 'react';
import { BookOpen } from 'lucide-react';

interface BookCoverProps {
  src?: string;
  alt: string;
  className?: string;
  fallbackClassName?: string;
  iconClassName?: string;
  iconSize?: number;
  showTitleFallback?: boolean;
}

const BookCover = ({
  src,
  alt,
  className = 'w-full h-full object-cover',
  fallbackClassName = 'bg-gradient-to-br from-blue-100 to-purple-100',
  iconClassName = 'text-blue-500',
  iconSize = 28,
  showTitleFallback = false,
}: BookCoverProps) => {
  const [imageFailed, setImageFailed] = useState(false);
  const [imageLoaded, setImageLoaded] = useState(false);

  useEffect(() => {
    setImageFailed(false);
    setImageLoaded(false);
  }, [src]);

  const handleImageLoad = (event: SyntheticEvent<HTMLImageElement>) => {
    const { naturalWidth, naturalHeight } = event.currentTarget;
    if (naturalWidth <= 1 || naturalHeight <= 1) {
      setImageFailed(true);
      return;
    }
    setImageLoaded(true);
  };

  if (!src || imageFailed) {
    return (
      <div
        className={`relative isolate w-full h-full flex flex-col items-center justify-center p-3 text-center overflow-hidden ${fallbackClassName}`}
      >
        <div className="absolute inset-y-0 left-0 w-2 bg-black/5 pointer-events-none" />
        <div className="absolute -top-6 -right-6 w-16 h-16 rounded-full bg-white/30 pointer-events-none" />
        <BookOpen className={`${iconClassName} relative`} size={iconSize} />
        {showTitleFallback && (
          <p className="relative mt-3 text-xs font-semibold text-gray-700 line-clamp-3 px-2 leading-snug">
            {alt}
          </p>
        )}
      </div>
    );
  }

  return (
    <div className={`relative w-full h-full overflow-hidden ${fallbackClassName}`}>
      {!imageLoaded && (
        <div className="absolute inset-0 flex items-center justify-center animate-pulse">
          <BookOpen className={`${iconClassName} opacity-50`} size={iconSize} />
        </div>
      )}
      <img
        src={src}
        alt={alt}
        loading="lazy"
        onLoad={handleImageLoad}
        onError={() => setImageFailed(true)}
        className={`${className} transition-opacity duration-300 ${
          imageLoaded ? 'opacity-100' : 'opacity-0'
        }`}
      />
    </div>
  );
};

export default BookCover;
