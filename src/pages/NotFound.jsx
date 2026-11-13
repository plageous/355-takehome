import { Link } from 'react-router-dom';

export default function NotFound() {
    return (
        <div className="empty">
            <h2>Oops!</h2>
            <p>Looks like this page doesn't exist.</p>
            <Link className="btn" to="/">
                Go to applications
            </Link>
        </div>
    )
}