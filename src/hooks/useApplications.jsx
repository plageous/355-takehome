import { useContext } from 'react';
import { ApplicationStateContext, ApplicationDispatchContext } from '../context/ApplicationContext';
 
/**
 * Reads the shared store. Same { applications, loading, error } shape as before,
 * plus `dispatch` for { type: 'added' | 'updated' | 'deleted', payload }.
 */
export default function useApplications() {
    const state = useContext(ApplicationsStateContext);
    const dispatch = useContext(ApplicationsDispatchContext);
 
    if (!state || !dispatch) {
        throw new Error('useApplications must be used inside <ApplicationsProvider>');
    }
 
    return { ...state, dispatch };
}