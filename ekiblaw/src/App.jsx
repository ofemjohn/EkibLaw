import { useEffect } from 'react';
import { Outlet, useLocation } from 'react-router-dom';
import ScrollUpButton from './components/ScrollUpButton';

// Start every new page at the top. The body is the scroll container
// (see index.css), so reset it as well as the document element.
function ScrollToTop() {
  const { pathname, hash } = useLocation();
  useEffect(() => {
    if (hash) return; // let hash links scroll to their section
    document.documentElement.scrollTo({ top: 0, behavior: 'instant' });
    document.body.scrollTo({ top: 0, behavior: 'instant' });
  }, [pathname, hash]);
  return null;
}

export default function App() {
  return (
    <div>
      <main>
        <ScrollToTop />
        <Outlet />
        <ScrollUpButton />
      </main>
    </div>
  );
}
