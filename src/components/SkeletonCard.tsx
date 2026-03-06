import React from 'react';

const SkeletonCard: React.FC = () => {
    return (
        <div className="skeleton-card" aria-hidden="true">
            <div className="skeleton-poster" />
            <div className="skeleton-body">
                <div className="skeleton-line skeleton-title" />
                <div className="skeleton-line skeleton-year" />
                <div className="skeleton-line skeleton-overview" />
                <div className="skeleton-line skeleton-overview short" />
            </div>
        </div>
    );
};

export const SkeletonGrid: React.FC<{ count?: number }> = ({ count = 12 }) => {
    return (
        <div className="movies-grid">
            {Array.from({ length: count }).map((_, i) => (
                <SkeletonCard key={i} />
            ))}
        </div>
    );
};

export default SkeletonCard;
