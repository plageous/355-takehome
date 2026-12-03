const KEY = 'application-tracker:applications';
 
function isValidApplication(a) {
    return (
        a !== null &&
        typeof a === 'object' &&
        typeof a.id === 'string' &&
        typeof a.company === 'string' &&
        typeof a.role === 'string' &&
        typeof a.status === 'string' &&
        typeof a.appliedOn === 'string'
    );
}
 
export function loadApplications() {
    try {
        const raw = localStorage.getItem(KEY);
        if (raw === null) return null;
        const parsed = JSON.parse(raw); // throws on invalid JSON
        if (!Array.isArray(parsed) || !parsed.every(isValidApplication)) return null;
        return parsed;
    } catch {
        return null;
    }
}
 
export function saveApplications(applications) {
    try {
        localStorage.setItem(KEY, JSON.stringify(applications));
    } catch {
        // Ignore: app keeps working in memory, will die on reload
    }
}
 