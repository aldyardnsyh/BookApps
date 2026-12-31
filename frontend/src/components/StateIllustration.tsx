import { useState, type ReactNode } from 'react';
import { AlertCircle, BookOpen, SearchX } from 'lucide-react';

export type IllustrationVariant = 'error' | 'not-found' | 'empty';

interface StateIllustrationProps {
  variant: IllustrationVariant;
  title: string;
  description: string;
  action?: ReactNode;
  size?: 'sm' | 'md';
  tone?: 'neutral' | 'error';
}

const ILLUSTRATION_ASSETS: Record<IllustrationVariant, { src: string; alt: string }> = {
  error: {
    src: '/illustrations/error-bookshelf.jpg',
    alt: 'Books scattered from a tilted bookshelf',
  },
  'not-found': {
    src: '/illustrations/not-found-search.jpg',
    alt: 'Reader examining an open book with a magnifying glass',
  },
  empty: {
    src: '/illustrations/empty-shelf.jpg',
    alt: 'Minimalist wooden bookshelf ready for books',
  },
};

const StateIllustration = ({
  variant,
  title,
  description,
  action,
  size = 'md',
  tone = 'neutral',
}: StateIllustrationProps) => {
  const [imageFailed, setImageFailed] = useState(false);
  const asset = ILLUSTRATION_ASSETS[variant];
  const imageSizeClass = size === 'sm' ? 'w-32 h-32' : 'w-40 h-40';
  const borderClass = tone === 'error' ? 'border-red-100' : 'border-gray-100';

  const renderFallbackIcon = () => {
    if (variant === 'error') {
      return (
        <div className="w-14 h-14 rounded-full bg-red-50 flex items-center justify-center mx-auto">
          <AlertCircle className="text-red-500" size={28} />
        </div>
      );
    }
    if (variant === 'not-found') {
      return (
        <div className="w-14 h-14 rounded-full bg-blue-50 flex items-center justify-center mx-auto">
          <SearchX className="text-blue-500" size={28} />
        </div>
      );
    }
    return (
      <div className="w-14 h-14 rounded-full bg-gray-100 flex items-center justify-center mx-auto">
        <BookOpen className="text-gray-400" size={28} />
      </div>
    );
  };

  return (
    <div
      className={`bg-white rounded-2xl border ${borderClass} px-6 py-8 text-center space-y-4 shadow-sm animate-in fade-in zoom-in-95 duration-300`}
    >
      <div className="flex justify-center">
        {imageFailed ? (
          renderFallbackIcon()
        ) : (
          <img
            src={asset.src}
            alt={asset.alt}
            onError={() => setImageFailed(true)}
            className={`${imageSizeClass} object-contain mix-blend-multiply select-none`}
          />
        )}
      </div>
      <div className="space-y-1.5 max-w-xs mx-auto">
        <h3 className="text-base font-bold text-gray-800">{title}</h3>
        <p className="text-sm text-gray-500 leading-relaxed">{description}</p>
      </div>
      {action && <div className="pt-1 flex items-center justify-center gap-3">{action}</div>}
    </div>
  );
};

export default StateIllustration;
