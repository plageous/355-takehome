export const initialState = {
    applications: [],
    loading: true,
    error: null
};
 
export default function applicationReducer(state, action) {
    switch (action.type) {
        case 'loaded':
            return { applications: action.payload, loading: false, error: null };
 
        case 'failed':
            return { ...state, loading: false, error: action.payload };
 
        case 'added':
            return { ...state, applications: [...state.applications, action.payload] };
 
        case 'updated':
            return {
                ...state,
                applications: state.applications.map((application) =>
                    application.id === action.payload.id ? action.payload : application
                )
            };
 
        case 'deleted':
            return {
                ...state,
                applications: state.applications.filter(
                    (application) => application.id !== action.payload
                )
            };
 
        default:
            // occurs on typo
            throw new Error(`Unknown action type: "${action.type}"`);
    }
}