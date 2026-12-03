import { Link, useNavigate, useParams } from 'react-router-dom';
import ApplicationForm from '../components/ApplicationForm';
import useApplications from '../hooks/useApplications';
 
export default function EditApplicationPage() {
    const { id } = useParams();
    const { applications, loading, error, dispatch } = useApplications();
    const navigate = useNavigate();
 
    if (loading) return <p className="loading">Applications are loading, one moment...</p>;
    if (error) return <p className="error">Whoops! There's been an error: {error}</p>;
 
    const application = applications.find((a) => a.id === id);
 
    if (!application) {
        return (
            <div className="empty">
                <h2>No application found!</h2>
                <p>Looks like this application doesn't exist.</p>
                <Link className="btn" to="/">Go to applications</Link>
            </div>
        );
    }
 
    function handleSubmit(values) {
        dispatch({ type: 'updated', payload: { ...application, ...values } });
        navigate(`/applications/${id}`);
    }
 
    return (
        <>
            <div className="page-head">
                <Link className="back-link" to={`/applications/${id}`}>← Go back</Link>
            </div>
            <div className="page-head">
                <h2>Edit application</h2>
            </div>
            <ApplicationForm
                key={id}
                initialValues={application}
                onSubmit={handleSubmit}
                submitLabel="Save changes"
                cancelTo={`/applications/${id}`}
            />
        </>
    );
}