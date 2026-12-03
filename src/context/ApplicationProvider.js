import { useEffect, useReducer } from 'react';
import applicationReducer, { initialState } from './applicationReducer';
import { ApplicationStateContext, ApplicationDispatchContext } from './ApplicationContext';
 
export default function ApplicationProvider({ children }) {
    const [state, dispatch] = useReducer(applicationReducer, initialState);
 
    // Fetch once, here, instead of once per page.
    useEffect(() => {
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
    }, []);
 
    return (
        <ApplicationStateContext.Provider value={state}>
            <ApplicationDispatchContext.Provider value={dispatch}>
                {children}
            </ApplicationDispatchContext.Provider>
        </ApplicationStateContext.Provider>
    );
}