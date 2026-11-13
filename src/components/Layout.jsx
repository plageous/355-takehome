import { NavLink, Outlet } from 'react-router-dom';

export default function Layout() {
    const linkClass = ({ isActive }) => (isActive ? 'active' : '');

    return (
        <>
            <header className="site-header">
                <div className="container">
                    <h1>Application Tracker</h1>
                    <nav>
                        <NavLink to="/" end className={linkClass}>
                            Applications
                        </NavLink>
                    </nav>
                </div>
            </header>
            <main className="container">
                <Outlet />
            </main>
        </>
    );
}