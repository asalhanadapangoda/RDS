import { QueryClient, QueryClientProvider } from '@tanstack/react-query';
import { renderToString } from 'react-dom/server';
import { StaticRouter } from 'react-router-dom';
import AppRoutes from './AppRoutes.jsx';
import { HeadCollectorContext } from './components/seo/headContext.js';

export function renderRoute(url) {
  const queryClient = new QueryClient({
    defaultOptions: { queries: { retry: false, staleTime: Infinity } },
  });
  let head = {
    title: 'RDS Group | Engineering Strength. Building Excellence.',
    description: '',
    canonical: '',
    ogImage: '',
    ogType: 'website',
    noIndex: false,
    schemas: [],
  };

  const collectHead = (nextHead) => {
    head = nextHead;
  };

  const html = renderToString(
    <HeadCollectorContext.Provider value={collectHead}>
      <QueryClientProvider client={queryClient}>
        <StaticRouter location={url}>
          <AppRoutes />
        </StaticRouter>
      </QueryClientProvider>
    </HeadCollectorContext.Provider>
  );

  return { html, head };
}
