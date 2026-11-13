import { useSearchParams } from "react-router-dom";

export default function useFilter() {
    const [parameters, setParameters] = useSearchParams();
    const status = parameters.get('status') ?? 'all';
    const query = parameters.get('q') ?? '';

    function update(changes, { replace }) {
        const next = new URLSearchParams(parameters) 
        for (const [key, value] of Object.entries(changes)) {
            if (!value || value === "all") next.delete(key);
            else next.set(key, value);
        }
        setParameters(next, { replace });
    }

    return { status, query,
        setStatus: (value) => update({ status: value }, { replace: false }),
        setQuery: (value) => update({ q:value}, { replace: true })
    };
}