import React from 'react';
import { Search, Bell, Calendar, ChevronDown, MoreHorizontal, TrendingUp, TrendingDown, MoreVertical } from 'lucide-react';

const ExecutiveDashboard = () => {
    return (
        <div className="flex bg-background-light dark:bg-background-dark font-display text-gray-800 dark:text-gray-100 min-h-screen overflow-hidden">
            {/* Sidebar Navigation */}
            <aside className="w-20 lg:w-64 flex-shrink-0 border-r border-gray-200 dark:border-gray-800 bg-white/50 dark:bg-surface-dark/50 backdrop-blur-md flex flex-col justify-between transition-all duration-300 z-20">
                <div>
                    {/* Logo */}
                    <div className="h-20 flex items-center justify-center lg:justify-start lg:px-6 border-b border-gray-200 dark:border-gray-800">
                        <div className="w-10 h-10 bg-primary rounded-xl flex items-center justify-center shadow-lg shadow-primary/30">
                            <span className="material-icons text-white">security</span>
                        </div>
                        <span className="hidden lg:block ml-3 font-bold text-xl tracking-tight">RiskGuard</span>
                    </div>
                    {/* Nav Links */}
                    <nav className="mt-6 px-4 space-y-2">
                        <a className="flex items-center px-4 py-3 bg-primary text-white rounded-xl shadow-lg shadow-primary/20 group transition-all" href="/">
                            <span className="material-icons">dashboard</span>
                            <span className="hidden lg:block ml-3 font-medium">Overview</span>
                        </a>
                        <a className="flex items-center px-4 py-3 text-gray-500 dark:text-gray-400 hover:bg-gray-100 dark:hover:bg-white/5 hover:text-primary dark:hover:text-white rounded-xl transition-all group" href="/alerts">
                            <span className="material-icons group-hover:text-primary dark:group-hover:text-white transition-colors">pie_chart</span>
                            <span className="hidden lg:block ml-3 font-medium">High-Risk Alerts</span>
                        </a>
                        <a className="flex items-center px-4 py-3 text-gray-500 dark:text-gray-400 hover:bg-gray-100 dark:hover:bg-white/5 hover:text-primary dark:hover:text-white rounded-xl transition-all group" href="/model-performance">
                            <span className="material-icons group-hover:text-primary dark:group-hover:text-white transition-colors">analytics</span>
                            <span className="hidden lg:block ml-3 font-medium">Model Performance</span>
                        </a>
                        <a className="flex items-center px-4 py-3 text-gray-500 dark:text-gray-400 hover:bg-gray-100 dark:hover:bg-white/5 hover:text-primary dark:hover:text-white rounded-xl transition-all group" href="/customer">
                            <span className="material-icons group-hover:text-primary dark:group-hover:text-white transition-colors">people</span>
                            <span className="hidden lg:block ml-3 font-medium">Customer Deep-Dive</span>
                        </a>
                    </nav>
                </div>
                {/* Bottom Actions */}
                <div className="p-4 border-t border-gray-200 dark:border-gray-800">
                    <a className="flex items-center px-4 py-3 text-gray-500 dark:text-gray-400 hover:bg-gray-100 dark:hover:bg-white/5 rounded-xl transition-all mb-2" href="#">
                        <span className="material-icons">settings</span>
                        <span className="hidden lg:block ml-3 font-medium">Settings</span>
                    </a>
                    <div className="flex items-center gap-3 mt-4 px-2">
                        <img alt="Profile" className="w-10 h-10 rounded-full object-cover border-2 border-primary/50" src="https://lh3.googleusercontent.com/aida-public/AB6AXuASdhKaDXdDWBtHTPsBqcxY_RqhiyZ2J9M3wIEDN_Oia1rsDn6nnUDx-oZjd55-sE5cG_jS3LyEog5uMKVvDgV5k-e_8LNUYEw0oa-lJZwR6oAqTWQxtuspfYErbr2fWww_O0P9Ap8AVceC5tb2v0izCIyUt-JmV41osL-s_DW7ydis9XGLYiM9hjf0nIp6WLs_w3KFBNzhdeRMLRjqXD5kj1HswTzGV9m_1Ho-0CnxvJLLyC6bJvaTKj2o6byB8HJRj8EZrnNckW-f" />
                        <div className="hidden lg:block">
                            <p className="text-sm font-semibold">Alex Morgan</p>
                            <p className="text-xs text-gray-500 dark:text-gray-400">Chief Risk Officer</p>
                        </div>
                    </div>
                </div>
            </aside>

            {/* Main Content Wrapper */}
            <div className="flex-1 flex flex-col overflow-hidden relative min-h-screen">
                {/* Background Gradient decorative */}
                <div className="absolute top-0 left-0 w-full h-96 bg-gradient-to-b from-primary/5 to-transparent pointer-events-none z-0"></div>
                <div className="absolute -top-40 -right-40 w-96 h-96 bg-primary/20 rounded-full blur-[100px] pointer-events-none z-0"></div>

                {/* Header */}
                <header className="h-20 flex-shrink-0 flex items-center justify-between z-10">
                    <div>
                        <h1 className="text-2xl font-bold tracking-tight text-gray-900 dark:text-white">Executive Risk Overview</h1>
                        <p className="text-sm text-gray-500 dark:text-gray-400">Real-time predictive insights & portfolio health</p>
                    </div>
                    <div className="flex items-center gap-4">
                        <div className="relative hidden md:block">
                            <span className="absolute inset-y-0 left-3 flex items-center text-gray-500">
                                <Search size={20} />
                            </span>
                            <input
                                className="pl-10 pr-4 py-2 bg-white dark:bg-surface-dark border border-gray-200 dark:border-gray-700 rounded-lg text-sm focus:outline-none focus:ring-2 focus:ring-primary/50 w-64 placeholder-gray-500"
                                placeholder="Search accounts, regions..."
                                type="text"
                            />
                        </div>
                        <button className="w-10 h-10 rounded-lg bg-white dark:bg-surface-dark border border-gray-200 dark:border-gray-700 flex items-center justify-center text-gray-500 hover:text-primary hover:border-primary transition-colors relative">
                            <Bell size={20} />
                            <span className="absolute top-2 right-2 w-2 h-2 bg-red-500 rounded-full animate-pulse"></span>
                        </button>
                        <div className="flex items-center gap-2 bg-white dark:bg-surface-dark border border-gray-200 dark:border-gray-700 rounded-lg px-3 py-2 cursor-pointer hover:bg-gray-50">
                            <Calendar size={18} className="text-gray-500" />
                            <span className="text-sm font-medium">Last 30 Days</span>
                            <ChevronDown size={18} className="text-gray-500" />
                        </div>
                    </div>
                </header>

                {/* Scrollable Content Area */}
                <div className="flex-1 overflow-y-auto pb-8 z-10 w-full">
                    {/* KPI Section */}
                    <div className="grid grid-cols-1 md:grid-cols-2 xl:grid-cols-4 gap-6 mb-8 mt-4">
                        {/* KPI Card 1 */}
                        <div className="glass-card p-6 rounded-2xl relative overflow-hidden group hover:bg-white/80 transition-all bg-white/60">
                            <div className="flex justify-between items-start mb-4">
                                <div>
                                    <p className="text-sm text-gray-400 font-medium uppercase tracking-wider mb-1">Total Customers</p>
                                    <h3 className="text-3xl font-bold text-gray-900">1.2M</h3>
                                </div>
                                <span className="px-2 py-1 bg-emerald-500/10 text-emerald-500 text-xs font-semibold rounded-md flex items-center">
                                    <TrendingUp size={14} className="mr-1" /> +4.2%
                                </span>
                            </div>
                            {/* Sparkline */}
                            <div className="absolute bottom-0 left-0 right-0 h-12 opacity-20 pointer-events-none">
                                <svg className="w-full h-full text-emerald-500 fill-current" preserveAspectRatio="none" viewBox="0 0 100 25">
                                    <path d="M0 25 L0 15 L10 18 L20 12 L30 16 L40 10 L50 14 L60 8 L70 12 L80 5 L90 8 L100 2 L100 25 Z"></path>
                                </svg>
                            </div>
                        </div>

                        {/* KPI Card 2 */}
                        <div className="glass-card p-6 rounded-2xl relative overflow-hidden group hover:bg-white/80 transition-all bg-white/60">
                            <div className="flex justify-between items-start mb-4">
                                <div>
                                    <p className="text-sm text-gray-400 font-medium uppercase tracking-wider mb-1">High-Risk Count</p>
                                    <h3 className="text-3xl font-bold text-gray-900">84,320</h3>
                                </div>
                                <span className="px-2 py-1 bg-red-500/10 text-red-500 text-xs font-semibold rounded-md flex items-center">
                                    <TrendingUp size={14} className="mr-1" /> +12.5%
                                </span>
                            </div>
                            <div className="absolute bottom-0 left-0 right-0 h-12 opacity-20 pointer-events-none">
                                <svg className="w-full h-full text-red-500 fill-current" preserveAspectRatio="none" viewBox="0 0 100 25">
                                    <path d="M0 25 L0 20 L10 18 L20 15 L30 18 L40 12 L50 10 L60 14 L70 8 L80 10 L90 5 L100 8 L100 25 Z"></path>
                                </svg>
                            </div>
                        </div>

                        {/* KPI Card 3 */}
                        <div className="glass-card p-6 rounded-2xl relative overflow-hidden group hover:bg-white/80 transition-all border-l-4 border-l-blue-500 bg-white/60">
                            <div className="flex justify-between items-start mb-4">
                                <div>
                                    <p className="text-sm text-primary font-medium uppercase tracking-wider mb-1">Predicted Defaults</p>
                                    <h3 className="text-3xl font-bold text-gray-900">$4.2M</h3>
                                </div>
                                <span className="px-2 py-1 bg-emerald-500/10 text-emerald-500 text-xs font-semibold rounded-md flex items-center">
                                    <TrendingDown size={14} className="mr-1" /> -2.1%
                                </span>
                            </div>
                            <div className="absolute bottom-0 left-0 right-0 h-12 opacity-20 pointer-events-none">
                                <svg className="w-full h-full text-blue-500 fill-current" preserveAspectRatio="none" viewBox="0 0 100 25">
                                    <path d="M0 25 L0 10 L10 12 L20 8 L30 10 L40 15 L50 12 L60 18 L70 14 L80 16 L90 12 L100 14 L100 25 Z"></path>
                                </svg>
                            </div>
                        </div>

                        {/* KPI Card 4 */}
                        <div className="glass-card p-6 rounded-2xl relative overflow-hidden group hover:bg-white/80 transition-all bg-white/60">
                            <div className="flex justify-between items-start mb-4">
                                <div>
                                    <p className="text-sm text-gray-400 font-medium uppercase tracking-wider mb-1">Projected Savings</p>
                                    <h3 className="text-3xl font-bold text-gray-900">$1.8M</h3>
                                </div>
                                <span className="px-2 py-1 bg-emerald-500/10 text-emerald-500 text-xs font-semibold rounded-md flex items-center">
                                    <TrendingUp size={14} className="mr-1" /> +8.4%
                                </span>
                            </div>
                            <div className="absolute bottom-0 left-0 right-0 h-12 opacity-20 pointer-events-none">
                                <svg className="w-full h-full text-emerald-500 fill-current" preserveAspectRatio="none" viewBox="0 0 100 25">
                                    <path d="M0 25 L0 18 L10 15 L20 12 L30 14 L40 10 L50 8 L60 6 L70 8 L80 4 L90 2 L100 0 L100 25 Z"></path>
                                </svg>
                            </div>
                        </div>
                    </div>

                    {/* Charts Grid */}
                    <div className="grid grid-cols-1 lg:grid-cols-3 gap-6 mb-8">
                        {/* Risk Distribution Histogram */}
                        <div className="glass-card rounded-2xl p-6 lg:col-span-1 flex flex-col bg-white/60">
                            <div className="flex justify-between items-center mb-6">
                                <h3 className="font-semibold text-lg text-gray-900">Risk Distribution</h3>
                                <button className="text-gray-400 hover:text-gray-600">
                                    <MoreHorizontal size={20} />
                                </button>
                            </div>
                            <div className="flex-1 flex flex-col justify-end space-y-6">
                                {/* High Risk Bar */}
                                <div className="space-y-2">
                                    <div className="flex justify-between text-sm">
                                        <span className="text-gray-500">High Risk (Ruby)</span>
                                        <span className="font-bold text-red-500">18%</span>
                                    </div>
                                    <div className="w-full bg-gray-200 rounded-full h-3">
                                        <div className="bg-red-500 h-3 rounded-full relative" style={{ width: '18%' }}>
                                            <div className="absolute -right-1 -top-1 w-5 h-5 bg-red-500/30 rounded-full animate-ping"></div>
                                        </div>
                                    </div>
                                </div>
                                {/* Medium Risk Bar */}
                                <div className="space-y-2">
                                    <div className="flex justify-between text-sm">
                                        <span className="text-gray-500">Medium Risk (Amber)</span>
                                        <span className="font-bold text-amber-500">32%</span>
                                    </div>
                                    <div className="w-full bg-gray-200 rounded-full h-3">
                                        <div className="bg-amber-500 h-3 rounded-full" style={{ width: '32%' }}></div>
                                    </div>
                                </div>
                                {/* Low Risk Bar */}
                                <div className="space-y-2">
                                    <div className="flex justify-between text-sm">
                                        <span className="text-gray-500">Low Risk (Emerald)</span>
                                        <span className="font-bold text-emerald-500">50%</span>
                                    </div>
                                    <div className="w-full bg-gray-200 rounded-full h-3">
                                        <div className="bg-emerald-500 h-3 rounded-full" style={{ width: '50%' }}></div>
                                    </div>
                                </div>
                            </div>
                            <div className="mt-8 pt-6 border-t border-gray-200 grid grid-cols-3 gap-2 text-center">
                                <div>
                                    <p className="text-xs text-gray-500">Avg Score</p>
                                    <p className="font-bold text-gray-900 mt-1">724</p>
                                </div>
                                <div>
                                    <p className="text-xs text-gray-500">Drift</p>
                                    <p className="font-bold text-red-500 mt-1">-12pts</p>
                                </div>
                                <div>
                                    <p className="text-xs text-gray-500">Vol</p>
                                    <p className="font-bold text-gray-900 mt-1">High</p>
                                </div>
                            </div>
                        </div>

                        {/* Geographic Heatmap Placeholder */}
                        <div className="glass-card rounded-2xl p-6 lg:col-span-2 flex flex-col relative overflow-hidden bg-white/60">
                            <div className="flex justify-between items-center mb-4 z-10 relative">
                                <h3 className="font-semibold text-lg text-gray-900">Regional Risk Density</h3>
                                <div className="flex gap-2">
                                    <span className="flex items-center text-xs text-gray-500"><span className="w-2 h-2 rounded-full bg-red-500 mr-2"></span>High Exposure</span>
                                    <span className="flex items-center text-xs text-gray-500"><span className="w-2 h-2 rounded-full bg-blue-500 mr-2"></span>Moderate</span>
                                </div>
                            </div>
                            {/* Map Background Image Placeholder */}
                            <div className="flex-1 rounded-xl overflow-hidden relative min-h-[300px] bg-gray-900">
                                {/* Using a solid background for now as the image link might not work without token or specific domain, mocking the heatmap visually */}
                                <div className="absolute inset-0 opacity-20 bg-[radial-gradient(ellipse_at_center,_var(--tw-gradient-stops))] from-gray-700 via-gray-900 to-black"></div>

                                {/* Simulated Heatmap Dots */}
                                <div className="absolute top-[30%] left-[25%] w-24 h-24 bg-red-500/30 rounded-full blur-xl animate-pulse"></div>
                                <div className="absolute top-[35%] left-[28%] w-3 h-3 bg-red-500 rounded-full shadow-[0_0_15px_3px_rgba(239,68,68,0.6)]"></div>

                                <div className="absolute top-[40%] right-[30%] w-32 h-32 bg-blue-500/30 rounded-full blur-xl"></div>
                                <div className="absolute top-[42%] right-[32%] w-2 h-2 bg-blue-500 rounded-full shadow-[0_0_15px_3px_rgba(59,130,246,0.6)]"></div>

                                <div className="absolute bottom-[30%] left-[45%] w-16 h-16 bg-amber-500/30 rounded-full blur-xl"></div>
                                <div className="absolute bottom-[32%] left-[46%] w-2 h-2 bg-amber-500 rounded-full shadow-[0_0_15px_3px_rgba(245,158,11,0.6)]"></div>

                                {/* Map Overlay UI */}
                                <div className="absolute bottom-4 right-4 bg-gray-900/90 backdrop-blur border border-gray-700/50 p-3 rounded-lg text-xs space-y-1 w-40 z-20">
                                    <div className="flex justify-between">
                                        <span className="text-gray-400">North America</span>
                                        <span className="text-red-400 font-bold">High</span>
                                    </div>
                                    <div className="w-full bg-gray-700 h-1 rounded-full"><div className="bg-red-500 w-3/4 h-1 rounded-full"></div></div>
                                    <div className="flex justify-between mt-2">
                                        <span className="text-gray-400">Europe</span>
                                        <span className="text-amber-400 font-bold">Med</span>
                                    </div>
                                    <div className="w-full bg-gray-700 h-1 rounded-full"><div className="bg-amber-500 w-1/2 h-1 rounded-full"></div></div>
                                </div>
                            </div>
                        </div>
                    </div>

                    {/* Bottom Section: NPA Trend Line Graph */}
                    <div className="glass-card rounded-2xl p-6 mb-6 bg-white/60">
                        <div className="flex flex-wrap justify-between items-center mb-6">
                            <div>
                                <h3 className="font-semibold text-lg text-gray-900">NPA Trend Forecast (Non-Performing Assets)</h3>
                                <p className="text-sm text-gray-500">6-Month historical analysis + 3-month AI prediction</p>
                            </div>
                            <div className="flex items-center gap-4 mt-4 sm:mt-0">
                                <div className="flex items-center gap-2">
                                    <span className="w-3 h-3 rounded-full bg-blue-500"></span>
                                    <span className="text-xs text-gray-600">Actual</span>
                                </div>
                                <div className="flex items-center gap-2">
                                    <span className="w-3 h-3 rounded-full bg-gray-400 border border-white/20 border-dashed"></span>
                                    <span className="text-xs text-gray-600">Predicted</span>
                                </div>
                                <select className="bg-white border border-gray-200 text-sm rounded-lg px-3 py-1 text-gray-700 focus:outline-none focus:border-primary">
                                    <option>All Products</option>
                                    <option>Loans</option>
                                    <option>Credit Cards</option>
                                </select>
                            </div>
                        </div>
                        {/* Chart Container */}
                        <div className="relative h-64 w-full">
                            {/* Grid Lines */}
                            <div className="absolute inset-0 flex flex-col justify-between text-xs text-gray-400">
                                <div className="border-b border-gray-200 w-full h-0 flex items-end pb-1"><span>$10M</span></div>
                                <div className="border-b border-gray-200 w-full h-0 flex items-end pb-1"><span>$7.5M</span></div>
                                <div className="border-b border-gray-200 w-full h-0 flex items-end pb-1"><span>$5.0M</span></div>
                                <div className="border-b border-gray-200 w-full h-0 flex items-end pb-1"><span>$2.5M</span></div>
                                <div className="border-b border-gray-200 w-full h-0 flex items-end pb-1"><span>$0</span></div>
                            </div>
                            {/* Chart SVG */}
                            <svg className="absolute inset-0 h-full w-full pt-6 pb-6 pl-8" preserveAspectRatio="none" viewBox="0 0 100 100">
                                <defs>
                                    <linearGradient id="gradientPrimary" x1="0" x2="0" y1="0" y2="1">
                                        <stop offset="0%" stopColor="#3b82f6" stopOpacity="0.5"></stop>
                                        <stop offset="100%" stopColor="#3b82f6" stopOpacity="0"></stop>
                                    </linearGradient>
                                </defs>
                                <path d="M0 70 C 10 65, 20 60, 30 50 C 40 40, 50 55, 60 45 C 70 35, 80 40, 90 30 L 90 100 L 0 100 Z" fill="url(#gradientPrimary)"></path>
                                <path className="drop-shadow-lg" d="M0 70 C 10 65, 20 60, 30 50 C 40 40, 50 55, 60 45 C 70 35, 80 40, 90 30" fill="none" stroke="#3b82f6" strokeWidth="0.8"></path>
                                <path d="M90 30 C 93 28, 96 25, 100 20" fill="none" stroke="#9ca3af" strokeDasharray="2,1" strokeWidth="0.8"></path>
                                <circle className="hover:r-2 transition-all cursor-pointer" cx="30" cy="50" fill="#3b82f6" r="1.5"></circle>
                                <circle className="hover:r-2 transition-all cursor-pointer" cx="60" cy="45" fill="#3b82f6" r="1.5"></circle>
                                <circle className="hover:r-2 transition-all cursor-pointer shadow-lg animate-pulse" cx="90" cy="30" fill="#fff" r="1.5" stroke="#3b82f6" strokeWidth="0.5"></circle>
                            </svg>
                            {/* Tooltip Simulation */}
                            <div className="absolute top-[20%] right-[10%] bg-white border border-gray-200 p-2 rounded shadow-xl text-xs z-20">
                                <p className="text-gray-500 mb-1">Feb Forecast</p>
                                <p className="font-bold text-gray-900">$6.8M <span className="text-red-500 text-[10px] ml-1">▲ 2%</span></p>
                            </div>
                        </div>
                        {/* X Axis Labels */}
                        <div className="flex justify-between pl-8 pr-0 pt-2 text-xs text-gray-500 font-medium">
                            <span>Aug</span>
                            <span>Sep</span>
                            <span>Oct</span>
                            <span>Nov</span>
                            <span>Dec</span>
                            <span>Jan</span>
                            <span className="text-gray-400">Feb (Est)</span>
                        </div>
                    </div>

                    {/* Recent Alerts Table */}
                    <div className="glass-card rounded-2xl overflow-hidden bg-white/60">
                        <div className="p-6 border-b border-gray-200 flex justify-between items-center">
                            <h3 className="font-semibold text-lg text-gray-900">Critical Risk Alerts</h3>
                            <a className="text-sm text-blue-600 hover:text-blue-800" href="#">View All</a>
                        </div>
                        <div className="overflow-x-auto">
                            <table className="w-full text-left text-sm text-gray-500">
                                <thead className="bg-gray-50 text-gray-500 uppercase text-xs font-semibold">
                                    <tr>
                                        <th className="px-6 py-4">Entity Name</th>
                                        <th className="px-6 py-4">Risk Type</th>
                                        <th className="px-6 py-4">Exposure</th>
                                        <th className="px-6 py-4">Date</th>
                                        <th className="px-6 py-4">Status</th>
                                        <th className="px-6 py-4">Action</th>
                                    </tr>
                                </thead>
                                <tbody className="divide-y divide-gray-200">
                                    <tr className="hover:bg-gray-50 transition-colors">
                                        <td className="px-6 py-4 text-gray-900 font-medium flex items-center gap-3">
                                            <div className="w-8 h-8 rounded-full bg-gray-200 flex items-center justify-center text-xs">AC</div>
                                            Apex Corp Ltd.
                                        </td>
                                        <td className="px-6 py-4"><span className="px-2 py-1 bg-red-500/10 text-red-500 rounded text-xs">Credit Default</span></td>
                                        <td className="px-6 py-4 text-gray-900">$1.2M</td>
                                        <td className="px-6 py-4">Oct 24, 2023</td>
                                        <td className="px-6 py-4"><span className="text-amber-500 flex items-center gap-1"><span className="w-1.5 h-1.5 rounded-full bg-amber-500"></span> Under Review</span></td>
                                        <td className="px-6 py-4"><button className="text-gray-400 hover:text-gray-600 hover:bg-gray-100 p-1 rounded"><MoreVertical size={16} /></button></td>
                                    </tr>
                                    <tr className="hover:bg-gray-50 transition-colors">
                                        <td className="px-6 py-4 text-gray-900 font-medium flex items-center gap-3">
                                            <div className="w-8 h-8 rounded-full bg-gray-200 flex items-center justify-center text-xs">GS</div>
                                            Global Solutions
                                        </td>
                                        <td className="px-6 py-4"><span className="px-2 py-1 bg-amber-500/10 text-amber-500 rounded text-xs">Late Payment</span></td>
                                        <td className="px-6 py-4 text-gray-900">$450K</td>
                                        <td className="px-6 py-4">Oct 23, 2023</td>
                                        <td className="px-6 py-4"><span className="text-emerald-500 flex items-center gap-1"><span className="w-1.5 h-1.5 rounded-full bg-emerald-500"></span> Resolved</span></td>
                                        <td className="px-6 py-4"><button className="text-gray-400 hover:text-gray-600 hover:bg-gray-100 p-1 rounded"><MoreVertical size={16} /></button></td>
                                    </tr>
                                </tbody>
                            </table>
                        </div>
                    </div>
                </div>
            </div>
        </div>
    );
};

export default ExecutiveDashboard;
