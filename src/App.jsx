import { Route, Routes} from 'react-router-dom';
import { getByMostRecent } from './statuses';
import ApplicationList from './components/ApplicationList';
import ApplicationTracker from "./components/ApplicationTracker"
import { useState, useEffect } from 'react';
import SearchBar from './components/SearchBar';

/**
 * The starting point. Right now it dumps the raw data on the page so you can
 * see it is loading — replace all of this with your components.
 *
 * The stylesheet already has classes for everything you need, so you do not
 * have to write any CSS: container, site-header, summary, summary-tile,
 * job-list, job-card, badge, badge-applied (and one per status), page-head,
 * empty.
 */
export default function App() {
	const [applications, setApplications] = useState([]);
	const [loading, setLoading] = useState(true);
	const [error, setError] = useState(null);

	const [status, setStatus] = useState('all');
	const [query, setQuery] = useState('');
	
	useEffect(() => {
		const controller = new AbortController();
		// almost forgot how to do this
		fetch('../public/applications.json', { signal: controller.signal })
			.then((response) => {
				if (!response.ok) {
					throw new Error(`Applications could not be fetched! (${response.status})`);
				}
				return response.json();
			})
			.then((data) => {
				setApplications(data);
				setLoading(false);
			})
			.catch((err) => {
				if (err.name === 'AbortError') return;
				setError(err.message);
				setLoading(false);
			})

		return () => controller.abort();
	}, []);

	// empty application handling
	const cleanQuery = query.trim().toLowerCase();

	const filtered = applications.filter(
		(application) => status === 'all' || application.status === status).filter(
			(application) => !cleanQuery ||
			application.company.toLowerCase().includes(cleanQuery) ||
			application.role.toLowerCase().includes(cleanQuery)
		).sort(getByMostRecent);


	return (
		<>
			<header className="site-header">
				<div className="container">
					<h1>Job Application Tracker</h1>
				</div>
			</header>

			<main className="container">
				{loading && <p className="loading">Applications are loading...</p>}
				{error && <p className="error">Oops! There's been an error: {error}</p>}

				{/* if there's no loading or errors, continue below */}
				{!loading && !error && (
					<>
						<ApplicationTracker applications={applications} />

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
				)}

			</main>
		</>
	);
}
