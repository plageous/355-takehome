import { Link, useNavigate } from 'react-router-dom';
import ApplicationForm from '../components/ApplicationForm';
import useApplications from '../hooks/useApplications';
 
export default function NewApplication() {
    const { dispatch } = useApplications();
    const navigate = useNavigate();
 
    function handleSubmit(values) {
        const application = { ...values, id: crypto.randomUUID() };
        dispatch({ type: 'added', payload: application });
        navigate(`/applications/${application.id}`);
    }
 
    return (
        <>
            <div className="page-head">
                <Link className="back-link" to="/">← Go back</Link>
            </div>
            <div className="page-head">
                <h2>New application</h2>
            </div>
            <ApplicationForm onSubmit={handleSubmit} submitLabel="Add application" />
        </>
    );
}