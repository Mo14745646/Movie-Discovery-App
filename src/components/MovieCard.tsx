import React from 'react';
import { Star } from 'lucide-react';
import type { Movie } from '../types/movie';

const POSTER_BASE_URL = 'https://image.tmdb.org/t/p/w500';
const FALLBACK_POSTER = 'https://via.placeholder.com/500x750/1a1a2e/a855f7?text=No+Poster';

interface MovieCardProps {
    movie: Movie;
}

const MovieCard: React.FC<MovieCardProps> = ({ movie }) => {
    const posterUrl = movie.poster_path
        ? `${POSTER_BASE_URL}${movie.poster_path}`
        : FALLBACK_POSTER;

    const releaseYear = movie.release_date
        ? new Date(movie.release_date).getFullYear()
        : 'N/A';

    const rating = movie.vote_average ? movie.vote_average.toFixed(1) : 'N/A';
    const ratingNum = Number(movie.vote_average);

    const ratingClass =
        ratingNum >= 7 ? 'rating-high' : ratingNum >= 5 ? 'rating-mid' : 'rating-low';

    return (
        <div className="movie-card" id={`movie-card-${movie.id}`}>
            <div className="movie-card-poster-wrap">
                <img
                    src={posterUrl}
                    alt={`${movie.title} poster`}
                    className="movie-poster"
                    loading="lazy"
                    onError={(e) => {
                        (e.target as HTMLImageElement).src = FALLBACK_POSTER;
                    }}
                />
                <div className={`rating-badge ${ratingClass}`}>
                    <Star size={12} fill="currentColor" />
                    <span>{rating}</span>
                </div>
            </div>
            <div className="movie-card-body">
                <h3 className="movie-title">{movie.title}</h3>
                <span className="movie-year">{releaseYear}</span>
                {movie.overview && (
                    <p className="movie-overview">{movie.overview}</p>
                )}
            </div>
        </div>
    );
};

export default MovieCard;
