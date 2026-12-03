import { useContext } from 'react';
import { ApplicationStateContext, ApplicationDispatchContext } from '../context/ApplicationContext';
 
/**
 * Reads the shared store. Returns { applications, loading, error, dispatch }.
 * dispatch takes { type: 'added' | 'updated' | 'deleted', payload }.
 */
export default function useApplications() {
    const state = useContext(ApplicationStateContext);
    const dispatch = useContext(ApplicationDispatchContext);
 
    if (!state || !dispatch) {
        throw new Error('useApplications must be used inside <ApplicationProvider>');
    }
 
    return { ...state, dispatch };
}