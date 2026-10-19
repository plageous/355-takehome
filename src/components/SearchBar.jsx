export default function SearchBar({ query, onQueryChange }) {
    return (
        <div className="filters">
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