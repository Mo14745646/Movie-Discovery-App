import React from 'react';
import { Search, X } from 'lucide-react';

interface SearchBarProps {
    query: string;
    setQuery: (value: string) => void;
}

const SearchBar: React.FC<SearchBarProps> = ({ query, setQuery }) => {
    return (
        <div className="search-bar-wrapper">
            <div className="search-bar">
                <Search className="search-icon" size={20} />
                <input
                    id="movie-search-input"
                    type="text"
                    placeholder="Search for movies..."
                    value={query}
                    onChange={(e) => setQuery(e.target.value)}
                    className="search-input"
                    autoComplete="off"
                    spellCheck={false}
                />
                {query && (
                    <button
                        className="clear-btn"
                        onClick={() => setQuery('')}
                        aria-label="Clear search"
                    >
                        <X size={18} />
                    </button>
                )}
            </div>
        </div>
    );
};

export default SearchBar;
