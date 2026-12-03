import { Link, useParams } from "react-router-dom";
import StatusBadge from "../components/StatusBadge";
import useApplications from "../hooks/useApplications";
import { formatDate } from "../statuses";
 
export default function ApplicationPage() {
    const { id } = useParams();
    const { applications, loading, error } = useApplications();
 
    if (loading) return <p className="loading">Applications are loading, one moment...</p>
    if (error) return <p className="error">Whoops! There's been an error: {error}</p>;
 
    const application = applications.find((e) => e.id === id);
 
    if (!application) {
        return (
            <div className="empty">
                <h2>No application found!</h2>
                <p>Looks like this application doesn't exist.</p>
                <Link className="btn" to="/">
                    Go to applications
                </Link>
            </div>
        );
    }
 
    return (
        <>
            <div className="page-head">
                <Link className="back-link" to="/">
                    ← Go back
                </Link>
                <span className="spacer" />
                <Link className="btn" to={`/applications/${id}/edit`}>
                    Edit
                </Link>
            </div>
 
            <article className="panel">
                <div className="page-head">
                    <div>
                        <h2>{application.role}</h2>
                        <div className="company">{application.company}</div>
                    </div>
                    <span className="spacer" />
                    <StatusBadge status={application.status} />
                </div>
 
                <dl className="detail-grid">
                    <dt>Applied</dt>
                    <dd>{formatDate(application.appliedOn)}</dd>
 
                    <dt>Source</dt>
                    <dd>{application.source || '—'}</dd>
 
                    <dt>Posting</dt>
                    <dd>
                        {application.url ? (
                            <a href={application.url} target="_blank" rel="noreferrer">
                                {application.url}
                            </a>
                        ) : (
                            '—'
                        )}
                    </dd>
 
                    <dt>Notes</dt>
                    <dd>{application.notes || '—'}</dd>
                </dl>
            </article>
        </>
    )
}