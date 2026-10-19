import { getByMostRecent } from './statuses';
import ApplicationList from './components/ApplicationList';
import ApplicationTracker from "./components/ApplicationTracker"
import { useState, useEffect } from 'react';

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

	useEffect(() => {
		// almost forgot how to do this
		fetch('../public/applications.json')
			.then((response) => {
				if (!response.ok) {
					throw new Error(`Applications could not be fetched! (${response.status})`);
				}
				return response.json;
			})
			.then((data) => {
				setApplications(data);
				setLoading(false);
			})
			.catch((err) => {
				setError(err.message);
				setLoading(false);
			})
	}, []);

	return (
		<>
			<header className="site-header">
				<div className="container">
					<h1>Job Application Tracker</h1>
				</div>
			</header>

			<main className="container">
				<ApplicationTracker applications={applications} />
				<ApplicationList applications={sortedApps}/>
			</main>
		</>
	);
}
