import React, { useState } from 'react';
import { QueryClient, QueryClientProvider } from '@tanstack/react-query';
import SearchBar from './components/SearchBar';
import MovieCard from './components/MovieCard';
import { SkeletonGrid } from './components/SkeletonCard';
import ErrorState from './components/ErrorState';
import useDebounce from './hooks/useDebounce';
import useMovieSearch from './hooks/useMovieSearch';
import { Film } from 'lucide-react';

const queryClient = new QueryClient();

function MovieApp() {
  const [query, setQuery] = useState('');
  const debouncedQuery = useDebounce(query, 500);
  const { data, isLoading, isFetching, isError, error, refetch } = useMovieSearch(debouncedQuery);

  const isOffline = isError && !navigator.onLine;
  const movies = data?.results ?? [];
  const isEmpty = !isLoading && !isError && movies.length === 0;
  const showSkeletons = isLoading || (isFetching && movies.length === 0);

  return (
    <div className="app">
      {/* Header */}
      <header className="app-header">
        <div className="header-content">
          <div className="logo">
            <Film size={32} className="logo-icon" />
            <span className="logo-text">CineSearch</span>
          </div>
          <p className="header-tagline">Discover your next favorite film</p>
        </div>
      </header>

      {/* Search */}
      <section className="search-section">
        <SearchBar query={query} setQuery={setQuery} />
        {data && !isLoading && (
          <p className="results-count">
            {query.trim()
              ? `Found ${data.total_results.toLocaleString()} results for "${debouncedQuery}"`
              : 'Trending this week'}
          </p>
        )}
      </section>

      {/* Main Content */}
      <main className="main-content">
        {showSkeletons && <SkeletonGrid count={12} />}

        {!showSkeletons && isOffline && (
          <ErrorState type="offline" onRetry={() => refetch()} />
        )}

        {!showSkeletons && isError && !isOffline && (
          <ErrorState type="api-error" onRetry={() => refetch()} />
        )}

        {!showSkeletons && isEmpty && (
          <ErrorState type="no-results" query={debouncedQuery} />
        )}

        {!showSkeletons && !isError && movies.length > 0 && (
          <div className="movies-grid">
            {movies.map((movie) => (
              <MovieCard key={movie.id} movie={movie} />
            ))}
          </div>
        )}
      </main>

      {/* Footer */}
      <footer className="app-footer">
        <p>
          Powered by{' '}
          <a href="https://www.themoviedb.org" target="_blank" rel="noopener noreferrer">
            TMDB
          </a>
        </p>
      </footer>
    </div>
  );
}

function App() {
  return (
    <QueryClientProvider client={queryClient}>
      <MovieApp />
    </QueryClientProvider>
  );
}

export default App;
