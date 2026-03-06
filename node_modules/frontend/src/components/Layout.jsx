import React from 'react';
import { Outlet, NavLink, useNavigate } from 'react-router-dom';
import { LayoutDashboard, Inbox as InboxIcon, BarChart3, Settings, LogOut, Bell } from 'lucide-react';

const SidebarItem = ({ to, icon: Icon, label }) => {
    return (
        <NavLink
            to={to}
            className={({ isActive }) =>
                `flex items-center px-4 py-3 my-1 rounded-xl transition-colors duration-200 ${isActive
                    ? 'bg-primary-50 text-primary-700 font-medium'
                    : 'text-slate-600 hover:bg-slate-50 hover:text-slate-900'
                }`
            }
        >
            <Icon className="w-5 h-5 mr-3" />
            {label}
        </NavLink>
    );
};

const Header = ({ user, handleLogout }) => {
    return (
        <header className="h-16 bg-white border-b border-slate-200 flex items-center justify-between px-6 z-10 sticky top-0">
            <div className="text-xl font-semibold text-slate-800">
                Dashboard
            </div>
            <div className="flex items-center gap-4">
                <button className="p-2 relative text-slate-500 hover:bg-slate-100 rounded-full transition-colors">
                    <Bell className="w-5 h-5" />
                    <span className="absolute top-1.5 right-1.5 w-2 h-2 bg-red-500 rounded-full border border-white"></span>
                </button>
                <div className="h-8 border-l border-slate-200 mx-1"></div>
                <div className="flex items-center gap-3">
                    <div className="text-right flex flex-col justify-center">
                        <span className="text-sm font-semibold text-slate-700 leading-tight">{user?.name || 'User'}</span>
                        <span className="text-xs text-slate-500 leading-tight">{user?.role || 'Agent'}</span>
                    </div>
                    <div className="w-10 h-10 rounded-full bg-primary-100 flex items-center justify-center text-primary-700 font-bold border-2 border-primary-200">
                        {user?.name?.charAt(0) || 'U'}
                    </div>
                </div>
            </div>
        </header>
    );
};

const Layout = () => {
    const navigate = useNavigate();
    const userInfo = JSON.parse(localStorage.getItem('userInfo') || '{}');

    const handleLogout = () => {
        localStorage.removeItem('userInfo');
        navigate('/login');
    };

    return (
        <div className="flex h-screen bg-slate-50 overflow-hidden font-sans">
            {/* Sidebar */}
            <aside className="w-64 bg-white border-r border-slate-200 flex flex-col justify-between hidden md:flex">
                <div>
                    <div className="h-16 flex items-center px-6 border-b border-slate-200">
                        <div className="flex items-center gap-2 text-primary-600">
                            <svg className="w-6 h-6" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M13 10V3L4 14h7v7l9-11h-7z" />
                            </svg>
                            <h1 className="text-xl font-bold tracking-tight text-slate-900">Resolve<span className="text-primary-600">360</span></h1>
                        </div>
                    </div>
                    <div className="p-4 space-y-1 mt-2">
                        <div className="text-xs font-semibold text-slate-400 uppercase tracking-wider mb-2 px-4">Menu</div>
                        <SidebarItem to="/dashboard" icon={LayoutDashboard} label="Dashboard" />
                        <SidebarItem to="/inbox" icon={InboxIcon} label="Inbox" />
                        <SidebarItem to="/analytics" icon={BarChart3} label="Analytics" />
                    </div>
                </div>

                <div className="p-4 border-t border-slate-200">
                    <button
                        onClick={handleLogout}
                        className="flex items-center w-full px-4 py-3 rounded-xl text-slate-600 hover:bg-red-50 hover:text-red-600 transition-colors"
                    >
                        <LogOut className="w-5 h-5 mr-3" />
                        Logout
                    </button>
                </div>
            </aside>

            {/* Main Content View */}
            <main className="flex-1 flex flex-col relative w-full h-full overflow-hidden">
                <Header user={userInfo} handleLogout={handleLogout} />
                <div className="flex-1 p-6 overflow-y-auto">
                    <div className="max-w-7xl mx-auto w-full">
                        <Outlet />
                    </div>
                </div>
            </main>
        </div>
    );
};

export default Layout;
