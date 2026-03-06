import { useQuery } from '@tanstack/react-query';
import apiClient from '../services/api';
import type { TMDBSearchResponse } from '../types/movie';

async function searchMovies(query: string): Promise<TMDBSearchResponse> {
    const { data } = await apiClient.get<TMDBSearchResponse>('/search/movie', {
        params: { query, include_adult: false, language: 'en-US', page: 1 },
    });
    return data;
}

async function getTrending(): Promise<TMDBSearchResponse> {
    const { data } = await apiClient.get<TMDBSearchResponse>('/trending/movie/week');
    return data;
}

function useMovieSearch(query: string) {
    const isTrending = query.trim() === '';

    return useQuery<TMDBSearchResponse, Error>({
        queryKey: isTrending ? ['trending'] : ['movies', query],
        queryFn: () => (isTrending ? getTrending() : searchMovies(query)),
        enabled: true,
        staleTime: 1000 * 60 * 5, // 5 minutes
        retry: 1,
    });
}

export default useMovieSearch;
