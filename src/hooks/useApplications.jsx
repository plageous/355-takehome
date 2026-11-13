import { useEffect, useState } from 'react';

export default function useApplications() {
	const [applications, setApplications] = useState([]);
	const [loading, setLoading] = useState(true);
	const [error, setError] = useState(null);

    useEffect(() => {
        const controller = new AbortController();
        // almost forgot how to do this
        fetch('../../public/applications.json', { signal: controller.signal })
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

    return { applications, loading, error };
}