import React from 'react';
import { WifiOff, SearchX, AlertCircle, RefreshCw } from 'lucide-react';

interface ErrorStateProps {
    type: 'offline' | 'no-results' | 'api-error';
    query?: string;
    onRetry?: () => void;
}

const ErrorState: React.FC<ErrorStateProps> = ({ type, query, onRetry }) => {
    const configs = {
        offline: {
            icon: <WifiOff size={56} />,
            title: 'No Internet Connection',
            message: "It looks like you're offline. Check your connection and try again.",
            color: 'var(--color-warning)',
        },
        'no-results': {
            icon: <SearchX size={56} />,
            title: 'No Results Found',
            message: query
                ? `We couldn't find any movies matching "${query}". Try a different keyword.`
                : 'No results found. Try a different search term.',
            color: 'var(--color-accent)',
        },
        'api-error': {
            icon: <AlertCircle size={56} />,
            title: 'Something Went Wrong',
            message: 'We encountered an error fetching movies. Please try again.',
            color: 'var(--color-danger)',
        },
    };

    const config = configs[type];

    return (
        <div className="error-state" id={`error-state-${type}`}>
            <div className="error-icon" style={{ color: config.color }}>
                {config.icon}
            </div>
            <h2 className="error-title">{config.title}</h2>
            <p className="error-message">{config.message}</p>
            {onRetry && (
                <button className="retry-btn" onClick={onRetry}>
                    <RefreshCw size={16} />
                    Try Again
                </button>
            )}
        </div>
    );
};

export default ErrorState;
