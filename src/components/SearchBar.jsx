import { STATUSES, STATUS_LABELS } from "../statuses";

export default function SearchBar({ query, onQueryChange, status, onQueryChange }) {
    return (
        <div className="filters">
            {/* "All" button */}
            <button
                type="button"
                className={`chip ${status === 'all' ? 'active' : ''}`}
                onClick={() => onStatusChange('all')}
            >
                All
            </button>
            {/* other buttons (use mapping) */}


            <input
                type="search"
                value={query}
                placeholder="Search for a company or role"
                aria-label="Search for applications"
                onChange={(e) => onQueryChange(e.target.value)}
            />
        </div>
    );
}