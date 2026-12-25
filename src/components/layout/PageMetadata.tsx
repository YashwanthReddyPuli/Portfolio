import { useEffect } from 'react';
import { useLocation } from 'react-router-dom';
import { metadata } from '../../data/metadata';

export function PageMetadata() {
  const { pathname } = useLocation();
  useEffect(() => {
    const { title, description, url } = metadata(pathname);
    document.title = title;
    document.querySelector('link[rel="canonical"]')?.setAttribute('href', url);
    for (const [key, value] of Object.entries({
      description, 'og:title': title, 'og:description': description, 'og:url': url,
      'twitter:title': title, 'twitter:description': description,
    })) {
      document.querySelector(`meta[name="${key}"],meta[property="${key}"]`)?.setAttribute('content', value);
    }
  }, [pathname]);
  return null;
}
