import ApplicationCard from "./ApplicationCard";

export default function ApplicationList({ applications, empty = 'No applications!... yet.' }) {
    if (applications.length === 0) return <p className="empty">{empty}</p>;

    return (
        <ul className="job-list">
            {applications.map((application) => (
                <ApplicationCard key={application.id} application={application}/>
            ))}
        </ul>
    );
}