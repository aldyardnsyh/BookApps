import { useEffect } from 'react';
import { Link, useLocation } from 'react-router-dom';
import StateIllustration from '../components/StateIllustration';

const NotFound = () => {
  const location = useLocation();

  useEffect(() => {
    console.error('404 Error: User attempted to access non-existent route:', location.pathname);
  }, [location.pathname]);

  return (
    <div className="min-h-screen bg-gray-50 max-w-md mx-auto flex items-center justify-center px-4 py-8">
      <div className="w-full">
        <StateIllustration
          variant="not-found"
          title="Page not found"
          description="We couldn't find the page you were looking for. Let's get you back to your books."
          action={
            <Link
              to="/"
              className="px-5 py-2.5 bg-blue-600 text-white text-sm font-medium rounded-xl hover:bg-blue-700 active:scale-95 transition-all duration-150 shadow-sm"
            >
              Return to Home
            </Link>
          }
        />
      </div>
    </div>
  );
};

export default NotFound;
