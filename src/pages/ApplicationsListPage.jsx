import { Link } from 'react-router-dom';
import ApplicationList from '../components/ApplicationList';
import ApplicationTracker from "../components/ApplicationTracker"
import SearchBar from '../components/SearchBar';
import useApplications from "../hooks/useApplications";
import useFilteredApps from "../hooks/useFilteredApps";
import useFilter from "../hooks/useFilter";
 
export default function ApplicationsListPage() {
    const { applications, loading, error} = useApplications();
    const { status, query, setStatus, setQuery } = useFilter();
    const filtered = useFilteredApps(applications, { status, query });
 
    if (loading) return <p className="loading">Applications are loading, one moment...</p>
    if (error) return <p className="error">Whoops! There's been an error: {error}</p>;
 
    return (
        <>
            <ApplicationTracker applications={applications} />
 
            <div className="page-head">
                <h2>Applications</h2>
                <span className="spacer" />
                <Link className="btn btn-primary" to="/applications/new">
                    + New application
                </Link>
            </div>
 
            <SearchBar
                status={status}
                query={query}
                onStatusChange={setStatus}
                onQueryChange={setQuery}
            />
 
            <ApplicationList
                applications={filtered}
                empty="No applications match your search parameters!"
            />
        </>
    );
}