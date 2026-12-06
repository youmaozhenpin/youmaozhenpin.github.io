import { useEffect } from 'react';
import { useLocation } from 'react-router-dom';

/* 切页时回到顶部，否则从详情页点进另一页会停在半截 */
export default function ScrollToTop() {
  const { pathname } = useLocation();

  useEffect(() => {
    window.scrollTo(0, 0);
  }, [pathname]);

  return null;
}