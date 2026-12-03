import { useEffect, useReducer, useState } from 'react';
import applicationReducer, { initialState } from './applicationReducer';
import { ApplicationStateContext, ApplicationDispatchContext } from './ApplicationContext';
import { loadApplications, saveApplications } from './applicationStorage';
 
function init(base) {
    const saved = loadApplications();
    return saved ? { applications: saved, loading: false, error: null } : base;
}
 
export default function ApplicationProvider({ children }) {
    const [state, dispatch] = useReducer(applicationReducer, initialState, init);
 
    const [needsFetch] = useState(state.loading);
 
    useEffect(() => {
        if (!needsFetch) return;
        const controller = new AbortController();
 
        fetch(`${import.meta.env.BASE_URL}applications.json`, { signal: controller.signal })
            .then((response) => {
                if (!response.ok) {
                    throw new Error(`Applications could not be fetched! (${response.status})`);
                }
                return response.json();
            })
            .then((data) => dispatch({ type: 'loaded', payload: data }))
            .catch((err) => {
                if (err.name === 'AbortError') return;
                dispatch({ type: 'failed', payload: err.message });
            });
 
        return () => controller.abort();
    }, [needsFetch]);
 
    useEffect(() => {
        if (state.loading || state.error) return;
        saveApplications(state.applications);
    }, [state.applications, state.loading, state.error]);
 
    return (
        <ApplicationStateContext.Provider value={state}>
            <ApplicationDispatchContext.Provider value={dispatch}>
                {children}
            </ApplicationDispatchContext.Provider>
        </ApplicationStateContext.Provider>
    );
}