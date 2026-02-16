import React from 'react';
import { Link, Outlet, useLocation } from 'react-router-dom';
import { LayoutDashboard, AlertTriangle, Users, FileText, Settings, Menu } from 'lucide-react';

const Layout = () => {
    const location = useLocation();

    const isActive = (path) => {
        return location.pathname === path ? 'bg-blue-50 text-blue-600' : 'text-gray-600 hover:bg-gray-50';
    };

    return (
        <div className="flex h-screen bg-gray-50">
            {/* Sidebar */}
            <aside className="w-64 bg-white border-r border-gray-200">
                <div className="p-6">
                    <h1 className="text-xl font-bold text-gray-800 flex items-center gap-2">
                        <div className="w-8 h-8 bg-blue-600 rounded-lg flex items-center justify-center text-white">
                            S
                        </div>
                        StitchRisk
                    </h1>
                </div>

                <nav className="mt-6 px-3">
                    <div className="space-y-1">
                        <Link to="/" className={`flex items-center gap-3 px-3 py-2 rounded-lg transition-colors ${isActive('/')}`}>
                            <LayoutDashboard size={20} />
                            <span className="font-medium">Dashboard</span>
                        </Link>

                        <Link to="/alerts" className={`flex items-center gap-3 px-3 py-2 rounded-lg transition-colors ${isActive('/alerts')}`}>
                            <AlertTriangle size={20} />
                            <span className="font-medium">High-Risk Alerts</span>
                        </Link>

                        <Link to="/customer" className={`flex items-center gap-3 px-3 py-2 rounded-lg transition-colors ${isActive('/customer')}`}>
                            <Users size={20} />
                            <span className="font-medium">Customer Deep-Dive</span>
                        </Link>

                        <Link to="/model-performance" className={`flex items-center gap-3 px-3 py-2 rounded-lg transition-colors ${isActive('/model-performance')}`}>
                            <FileText size={20} />
                            <span className="font-medium">Model Performance</span>
                        </Link>
                    </div>

                    <div className="mt-8 px-3">
                        <h3 className="text-xs font-semibold text-gray-400 uppercase tracking-wider mb-2">Settings</h3>
                        <Link to="/settings" className={`flex items-center gap-3 px-3 py-2 rounded-lg transition-colors ${isActive('/settings')}`}>
                            <Settings size={20} />
                            <span className="font-medium">Settings</span>
                        </Link>
                    </div>
                </nav>
            </aside>

            {/* Main Content */}
            <main className="flex-1 overflow-auto">
                <header className="bg-white border-b border-gray-200 px-8 py-4 flex items-center justify-between sticky top-0 z-10">
                    <h2 className="text-xl font-semibold text-gray-800">
                        {location.pathname === '/' && 'Executive Overview'}
                        {location.pathname === '/alerts' && 'Risk Alerts'}
                        {location.pathname === '/customer' && 'Customer Profile'}
                        {location.pathname === '/model-performance' && 'Model Performance'}
                    </h2>
                    <div className="flex items-center gap-4">
                        <button className="p-2 text-gray-500 hover:bg-gray-100 rounded-full">
                            <Menu size={20} />
                        </button>
                        <div className="w-8 h-8 bg-gray-200 rounded-full flex items-center justify-center text-gray-600 font-medium">
                            JD
                        </div>
                    </div>
                </header>

                <div className="p-8">
                    <Outlet />
                </div>
            </main>
        </div>
    );
};

export default Layout;
