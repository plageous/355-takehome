import { STATUSES, STATUS_LABELS } from "../statuses";

export default function SearchBar({ query, onQueryChange, status, onStatusChange }) {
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
            {STATUSES.map((val) => (
                <button
                    key={val}
                    type="button"
                    className={`chip ${status === val ? 'active' : ''}`}
                    onClick={() => onStatusChange(val)}
                >
                    {STATUS_LABELS[val]}
                </button>
            ))}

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