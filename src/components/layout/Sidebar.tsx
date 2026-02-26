
import { NavLink } from 'react-router-dom';
import { LayoutDashboard, BookOpen, Calendar, Timer } from 'lucide-react';
import './Sidebar.css';

export default function Sidebar() {
    const navItems = [
        { to: '/', icon: LayoutDashboard, label: 'Dashboard' },
        { to: '/courses', icon: BookOpen, label: 'Courses' },
        { to: '/schedule', icon: Calendar, label: 'Schedule' },
        { to: '/timer', icon: Timer, label: 'Focus Timer' },
    ];

    return (
        <aside className="sidebar">
            <div className="sidebar-header">
                <div className="logo-icon">S</div>
                <span className="logo-text">StudyFlow</span>
            </div>

            <nav className="sidebar-nav">
                {navItems.map((item) => (
                    <NavLink
                        key={item.to}
                        to={item.to}
                        className={({ isActive }) => `nav-item ${isActive ? 'active' : ''}`}
                    >
                        <item.icon size={20} />
                        <span>{item.label}</span>
                    </NavLink>
                ))}
            </nav>

            <div className="sidebar-footer">
                {/* Placeholder for settings or profile */}
                <div className="user-mini-profile">
                    <div className="avatar">U</div>
                    <div className="user-info">
                        <span className="name">User</span>
                        <span className="status">Offline</span>
                    </div>
                </div>
            </div>
        </aside>
    );
}
