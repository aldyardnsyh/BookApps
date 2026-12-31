import { useEffect, useState } from 'react';
import { BookOpen } from 'lucide-react';

interface BookCoverProps {
  src?: string;
  alt: string;
  className?: string;
  fallbackClassName?: string;
  iconClassName?: string;
  iconSize?: number;
}

const BookCover = ({
  src,
  alt,
  className = 'w-full h-full object-cover',
  fallbackClassName = 'bg-gradient-to-br from-blue-100 to-purple-100',
  iconClassName = 'text-blue-500',
  iconSize = 28,
}: BookCoverProps) => {
  const [imageFailed, setImageFailed] = useState(false);

  useEffect(() => {
    setImageFailed(false);
  }, [src]);

  if (!src || imageFailed) {
    return (
      <div className={`w-full h-full flex items-center justify-center ${fallbackClassName}`}>
        <BookOpen className={iconClassName} size={iconSize} />
      </div>
    );
  }

  return (
    <img
      src={src}
      alt={alt}
      loading="lazy"
      onError={() => setImageFailed(true)}
      className={className}
    />
  );
};

export default BookCover;
