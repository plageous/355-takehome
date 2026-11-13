import { Route, Routes} from 'react-router-dom';
import Layout from "./components/Layout";
import ApplicationsListPage from "./pages/ApplicationsListPage";
import ApplicationPage from "./pages/ApplicationPage";
import NotFound from "./pages/NotFound";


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
	return (
		<Routes>
			<Route path="/" element={<Layout />}>
				<Route index element={<ApplicationsListPage />} />
				<Route path="applications/:id" element={<ApplicationPage />} />
				<Route path="*" element={<NotFound />} />
			</Route>
		</Routes>
	);
}
