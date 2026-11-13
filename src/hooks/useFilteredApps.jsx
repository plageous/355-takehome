import { useMemo } from 'react';
import { getByMostRecent } from "../statuses";

export default function useFilteredApps(applications, { status, query }) {
    return useMemo(() => {
        // query cleaning
        const cleanQuery = query.trim().toLowerCase();

        const filtered = applications.filter(
		(application) => status === 'all' || application.status === status).filter(
			(application) => !cleanQuery ||
			application.company.toLowerCase().includes(cleanQuery) ||
			application.role.toLowerCase().includes(cleanQuery)
		).sort(getByMostRecent);

        return filtered;
    }, [applications, status, query]);
}