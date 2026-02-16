import React from 'react';
import { Search, Calendar, Download, ChevronDown, Filter, ArrowUpRight, TrendingDown, AlertTriangle, History, CreditCard, Gavel, MoreVertical, Eye, Flag, Clock, User, Phone, Edit, AlertCircle } from 'lucide-react';

import { Link } from 'react-router-dom';

const HighRiskAlerts = () => {
    return (
        <div className="flex h-screen bg-background-light dark:bg-background-dark font-display min-h-screen overflow-hidden">
            {/* Global Navigation Rail */}
            <aside className="w-20 bg-white dark:bg-surface-dark border-r border-slate-200 dark:border-slate-800 flex flex-col items-center py-6 z-20 flex-shrink-0">
                <div className="mb-8">
                    <div className="w-10 h-10 bg-primary rounded-xl flex items-center justify-center text-white shadow-lg shadow-primary/30">
                        <span className="material-icons-outlined text-2xl">shield</span>
                    </div>
                </div>
                <nav className="flex-1 flex flex-col gap-6 w-full items-center">
                    <Link className="p-3 text-slate-400 hover:text-primary dark:hover:text-white transition-colors rounded-lg group relative" to="/">
                        <span className="material-icons-outlined">dashboard</span>
                        <span className="absolute left-14 bg-slate-800 text-white text-xs px-2 py-1 rounded opacity-0 group-hover:opacity-100 transition-opacity whitespace-nowrap pointer-events-none z-50">Overview</span>
                    </Link>
                    <Link className="p-3 bg-primary/10 text-primary rounded-lg group relative" to="/alerts">
                        <span className="material-icons-outlined">notifications_active</span>
                        <span className="absolute top-2 right-2 w-2 h-2 bg-risk-high rounded-full"></span>
                        <span className="absolute left-14 bg-slate-800 text-white text-xs px-2 py-1 rounded opacity-0 group-hover:opacity-100 transition-opacity whitespace-nowrap pointer-events-none z-50">Alerts</span>
                    </Link>
                    <Link className="p-3 text-slate-400 hover:text-primary dark:hover:text-white transition-colors rounded-lg group relative" to="/customer">
                        <span className="material-icons-outlined">people</span>
                    </Link>
                    <Link className="p-3 text-slate-400 hover:text-primary dark:hover:text-white transition-colors rounded-lg group relative" to="/model-performance">
                        <span className="material-icons-outlined">assessment</span>
                    </Link>
                    <Link className="p-3 text-slate-400 hover:text-primary dark:hover:text-white transition-colors rounded-lg group relative" to="#">
                        <span className="material-icons-outlined">settings</span>
                    </Link>
                </nav>
                <div className="mt-auto">
                    <a className="w-10 h-10 rounded-full overflow-hidden border-2 border-slate-200 dark:border-slate-700" href="#">
                        <img alt="User Profile" className="w-full h-full object-cover" data-alt="User profile picture showing a professional man" src="https://lh3.googleusercontent.com/aida-public/AB6AXuAXK6gTjWA5jhzXdFoxaVnzYAR2ceYemHFcapJTElGudFIIg2fvlykyqD4-9k1PV8pE5h1G7_4vTkyT8FT6rp9Ww_sUtdL2J_Bx2-oa-W-9sO9ZXJ_vg5TbsdxyuqWg6TkP8cxIm3CmChVi8jjSQvUWYZKxK7RPzkhzN6jzRp6ozEuGUZTY_krV0uEqbnPHrTYr-GfjcTc9HjqSnBHLvJeUWuhlwL9FolXjim3LdQANFERsvJmvx3oGtGei5KK9bjEy6lnPoF96hBiK" />
                    </a>
                </div>
            </aside>
            <div className="flex-1 flex flex-col h-full overflow-hidden">
                {/* Header */}
                <header className="h-20 bg-white dark:bg-gray-900 border-b border-gray-200 dark:border-gray-800 flex items-center justify-between px-8 flex-shrink-0 z-10">
                    <div>
                        <h1 className="text-2xl font-bold text-gray-900 dark:text-white tracking-tight">High-Risk Alerts</h1>
                        <p className="text-sm text-gray-500 dark:text-gray-400">Manage and mitigate critical financial risks</p>
                    </div>
                    <div className="flex items-center gap-4">
                        {/* Search */}
                        <div className="relative">
                            <span className="absolute left-3 top-1/2 -translate-y-1/2 text-gray-400">
                                <Search size={20} />
                            </span>
                            <input
                                className="pl-10 pr-4 py-2.5 bg-gray-50 dark:bg-gray-800 border border-gray-200 dark:border-gray-700 rounded-lg text-sm focus:outline-none focus:ring-2 focus:ring-primary/50 text-gray-900 dark:text-white w-64 transition-all"
                                placeholder="Search by Customer ID..."
                                type="text"
                            />
                        </div>
                        {/* Date Range */}
                        <button className="flex items-center gap-2 px-4 py-2.5 bg-white dark:bg-gray-800 border border-gray-200 dark:border-gray-700 rounded-lg text-sm text-gray-700 dark:text-gray-300 hover:bg-gray-50 dark:hover:bg-gray-700 transition-colors">
                            <Calendar size={18} className="text-gray-400" />
                            <span>Last 30 Days</span>
                            <ChevronDown size={18} className="text-gray-400" />
                        </button>
                        {/* Actions */}
                        <div className="h-8 w-[1px] bg-gray-200 dark:bg-gray-700 mx-1"></div>
                        <button className="flex items-center justify-center w-10 h-10 text-gray-500 hover:text-primary hover:bg-primary/10 rounded-lg transition-colors" title="Export Data">
                            <Download size={20} />
                        </button>
                    </div>
                </header>

                {/* Content Split */}
                <div className="flex-1 flex overflow-hidden">
                    {/* Filters Sidebar */}
                    <aside className="w-72 bg-white dark:bg-gray-900 border-r border-gray-200 dark:border-gray-800 flex flex-col flex-shrink-0 overflow-y-auto">
                        <div className="p-6">
                            <div className="flex items-center justify-between mb-6">
                                <h2 className="text-sm font-semibold uppercase tracking-wider text-gray-500 dark:text-gray-400">Filters</h2>
                                <button className="text-xs text-blue-600 hover:text-blue-700 transition-colors font-medium">Reset All</button>
                            </div>
                            {/* Risk Level Group */}
                            <div className="mb-6">
                                <h3 className="text-sm font-medium text-gray-900 dark:text-white mb-3">Risk Level</h3>
                                <div className="space-y-2">
                                    <label className="flex items-center gap-3 cursor-pointer group">
                                        <div className="relative flex items-center">
                                            <input defaultChecked className="peer h-4 w-4 rounded border-gray-300 text-blue-600 focus:ring-blue-500" type="checkbox" />
                                        </div>
                                        <span className="text-sm text-gray-600 dark:text-gray-300 group-hover:text-blue-600 transition-colors flex items-center gap-2">
                                            <span className="w-2 h-2 rounded-full bg-red-500"></span> Critical (90-100)
                                        </span>
                                    </label>
                                    <label className="flex items-center gap-3 cursor-pointer group">
                                        <div className="relative flex items-center">
                                            <input defaultChecked className="peer h-4 w-4 rounded border-gray-300 text-blue-600 focus:ring-blue-500" type="checkbox" />
                                        </div>
                                        <span className="text-sm text-gray-600 dark:text-gray-300 group-hover:text-blue-600 transition-colors flex items-center gap-2">
                                            <span className="w-2 h-2 rounded-full bg-amber-500"></span> High (70-89)
                                        </span>
                                    </label>
                                    <label className="flex items-center gap-3 cursor-pointer group">
                                        <div className="relative flex items-center">
                                            <input className="peer h-4 w-4 rounded border-gray-300 text-blue-600 focus:ring-blue-500" type="checkbox" />
                                        </div>
                                        <span className="text-sm text-gray-600 dark:text-gray-300 group-hover:text-blue-600 transition-colors flex items-center gap-2">
                                            <span className="w-2 h-2 rounded-full bg-emerald-500"></span> Moderate (50-69)
                                        </span>
                                    </label>
                                </div>
                            </div>
                            {/* Region Group */}
                            <div className="mb-6 pt-6 border-t border-gray-200 dark:border-gray-800">
                                <h3 className="text-sm font-medium text-gray-900 dark:text-white mb-3">Region</h3>
                                <select className="w-full bg-gray-50 dark:bg-gray-800 border border-gray-200 dark:border-gray-700 text-gray-700 dark:text-gray-300 text-sm rounded-lg p-2.5 focus:ring-2 focus:ring-blue-500/20 focus:border-blue-500 outline-none">
                                    <option>All Regions</option>
                                    <option>North America</option>
                                    <option>EMEA</option>
                                    <option>APAC</option>
                                    <option>LATAM</option>
                                </select>
                            </div>
                            {/* Debt Amount Range */}
                            <div className="mb-6 pt-6 border-t border-gray-200 dark:border-gray-800">
                                <h3 className="text-sm font-medium text-gray-900 dark:text-white mb-3">Debt Amount</h3>
                                <div className="flex items-center gap-2 mb-2">
                                    <input className="w-1/2 bg-gray-50 dark:bg-gray-800 border border-gray-200 dark:border-gray-700 rounded-lg px-3 py-2 text-sm text-gray-700 dark:text-white focus:ring-2 focus:ring-blue-500/20 focus:outline-none" placeholder="Min" type="number" />
                                    <span className="text-gray-400">-</span>
                                    <input className="w-1/2 bg-gray-50 dark:bg-gray-800 border border-gray-200 dark:border-gray-700 rounded-lg px-3 py-2 text-sm text-gray-700 dark:text-white focus:ring-2 focus:ring-blue-500/20 focus:outline-none" placeholder="Max" type="number" />
                                </div>
                                <div className="relative pt-2">
                                    <div className="h-1 w-full bg-gray-200 dark:bg-gray-700 rounded-full">
                                        <div className="absolute h-1 bg-blue-600 rounded-full left-0 w-2/3"></div>
                                    </div>
                                </div>
                            </div>
                            {/* EMI Status */}
                            <div className="pt-6 border-t border-gray-200 dark:border-gray-800">
                                <h3 className="text-sm font-medium text-gray-900 dark:text-white mb-3">EMI Status</h3>
                                <div className="flex flex-wrap gap-2">
                                    <button className="px-3 py-1 bg-blue-600 text-white text-xs rounded-full border border-blue-600">Overdue</button>
                                    <button className="px-3 py-1 bg-transparent text-gray-500 dark:text-gray-400 text-xs rounded-full border border-gray-200 dark:border-gray-700 hover:border-blue-600 hover:text-blue-600 transition-colors">Bounce</button>
                                    <button className="px-3 py-1 bg-transparent text-gray-500 dark:text-gray-400 text-xs rounded-full border border-gray-200 dark:border-gray-700 hover:border-blue-600 hover:text-blue-600 transition-colors">Paid</button>
                                </div>
                            </div>
                        </div>
                        <div className="mt-auto p-6 border-t border-gray-200 dark:border-gray-800 sticky bottom-0 bg-white dark:bg-gray-900 z-10">
                            <button className="w-full bg-blue-600 hover:bg-blue-700 text-white font-medium py-2.5 rounded-lg shadow-lg shadow-blue-600/25 transition-all transform active:scale-95">
                                Apply Filters
                            </button>
                        </div>
                    </aside>

                    {/* Data Table Container */}
                    <div className="flex-1 bg-gray-50 dark:bg-gray-950 p-6 overflow-hidden flex flex-col">
                        {/* Table Card */}
                        <div className="flex-1 bg-white dark:bg-gray-900 rounded-xl shadow-sm border border-gray-200 dark:border-gray-800 flex flex-col overflow-hidden">
                            {/* Table Scroll Area */}
                            <div className="overflow-auto flex-1">
                                <table className="w-full text-left border-collapse">
                                    <thead className="bg-gray-50 dark:bg-gray-900/50 sticky top-0 z-10 backdrop-blur-sm">
                                        <tr>
                                            <th className="py-4 px-6 text-xs font-semibold text-gray-500 dark:text-gray-400 uppercase tracking-wider border-b border-gray-200 dark:border-gray-800 w-12">
                                                <input className="h-4 w-4 rounded border-gray-300 text-blue-600 focus:ring-blue-500" type="checkbox" />
                                            </th>
                                            <th className="py-4 px-6 text-xs font-semibold text-gray-500 dark:text-gray-400 uppercase tracking-wider border-b border-gray-200 dark:border-gray-800 cursor-pointer group">
                                                <div className="flex items-center gap-1 group-hover:text-blue-600 transition-colors">
                                                    Customer ID
                                                    <ChevronDown size={14} className="opacity-0 group-hover:opacity-100 transition-opacity" />
                                                </div>
                                            </th>
                                            <th className="py-4 px-6 text-xs font-semibold text-gray-500 dark:text-gray-400 uppercase tracking-wider border-b border-gray-200 dark:border-gray-800 cursor-pointer group">
                                                <div className="flex items-center gap-1 group-hover:text-blue-600 transition-colors">
                                                    Risk Score
                                                    <ChevronDown size={14} className="opacity-100 text-blue-600" />
                                                </div>
                                            </th>
                                            <th className="py-4 px-6 text-xs font-semibold text-gray-500 dark:text-gray-400 uppercase tracking-wider border-b border-gray-200 dark:border-gray-800">
                                                Top Risk Factors
                                            </th>
                                            <th className="py-4 px-6 text-xs font-semibold text-gray-500 dark:text-gray-400 uppercase tracking-wider border-b border-gray-200 dark:border-gray-800 cursor-pointer group">
                                                <div className="flex items-center gap-1 group-hover:text-blue-600 transition-colors">
                                                    EMI Status
                                                    <ChevronDown size={14} className="opacity-0 group-hover:opacity-100 transition-opacity" />
                                                </div>
                                            </th>
                                            <th className="py-4 px-6 text-xs font-semibold text-gray-500 dark:text-gray-400 uppercase tracking-wider border-b border-gray-200 dark:border-gray-800">
                                                Recommended Intervention
                                            </th>
                                            <th className="py-4 px-6 border-b border-gray-200 dark:border-gray-800 w-24">
                                                {/* Actions Header */}
                                            </th>
                                        </tr>
                                    </thead>
                                    <tbody className="divide-y divide-gray-200 dark:divide-gray-800">
                                        {/* Row 1 - Critical */}
                                        <tr className="group hover:bg-gray-50 dark:hover:bg-gray-800 transition-colors">
                                            <td className="py-3 px-6">
                                                <input className="h-4 w-4 rounded border-gray-300 text-blue-600 focus:ring-blue-500" type="checkbox" />
                                            </td>
                                            <td className="py-3 px-6">
                                                <div className="flex items-center gap-3">
                                                    <div className="w-8 h-8 rounded-full bg-gray-200 dark:bg-gray-700 flex items-center justify-center text-xs font-bold text-gray-600 dark:text-gray-300">JD</div>
                                                    <div>
                                                        <a className="text-sm font-medium text-blue-600 hover:text-blue-800 hover:underline font-mono" href="#">#CUS-9284</a>
                                                        <div className="text-xs text-gray-400">Since 2019</div>
                                                    </div>
                                                </div>
                                            </td>
                                            <td className="py-3 px-6">
                                                <div className="flex items-center gap-2">
                                                    <div className="radial-progress text-red-500 text-xs font-bold" style={{ "--value": 94, "--size": "2rem", "--thickness": "3px" }}>94</div>
                                                    <span className="px-2 py-0.5 rounded text-[10px] font-bold bg-red-500/10 text-red-500 border border-red-500/20 uppercase tracking-wide">Critical</span>
                                                </div>
                                            </td>
                                            <td className="py-3 px-6">
                                                <div className="flex flex-col gap-1.5">
                                                    <div className="flex items-center gap-1.5 text-xs text-gray-400">
                                                        <TrendingDown size={14} className="text-red-500" />
                                                        Sudden Income Drop
                                                    </div>
                                                    <div className="flex items-center gap-1.5 text-xs text-gray-400">
                                                        <AlertTriangle size={14} className="text-gray-400" />
                                                        High Credit Utilization
                                                    </div>
                                                </div>
                                            </td>
                                            <td className="py-3 px-6">
                                                <div className="flex items-center gap-2">
                                                    <div className="w-2 h-2 rounded-full bg-red-500 animate-pulse"></div>
                                                    <span className="text-sm text-gray-700 dark:text-gray-200 font-medium">Overdue (45d)</span>
                                                </div>
                                                <div className="text-xs text-gray-500 mt-0.5">$12,450 outstanding</div>
                                            </td>
                                            <td className="py-3 px-6">
                                                <button className="text-sm text-blue-600 font-semibold hover:text-blue-800 flex items-center gap-1 transition-colors">
                                                    Legal Notice Preparation
                                                    <ArrowUpRight size={14} />
                                                </button>
                                            </td>
                                            <td className="py-3 px-6 text-right relative">
                                                <div className="opacity-0 group-hover:opacity-100 absolute right-4 top-1/2 -translate-y-1/2 flex items-center bg-white dark:bg-gray-800 shadow-lg rounded-lg border border-gray-200 dark:border-gray-700 p-1 transition-opacity">
                                                    <button className="p-1.5 hover:bg-gray-100 dark:hover:bg-gray-700 rounded text-gray-500 hover:text-blue-600 transition-colors" title="View Profile">
                                                        <Eye size={18} />
                                                    </button>
                                                    <button className="p-1.5 hover:bg-gray-100 dark:hover:bg-gray-700 rounded text-gray-500 hover:text-red-500 transition-colors" title="Flag as Fraud">
                                                        <Flag size={18} />
                                                    </button>
                                                    <button className="p-1.5 hover:bg-gray-100 dark:hover:bg-gray-700 rounded text-gray-500 hover:text-blue-600 transition-colors" title="Snooze Alert">
                                                        <Clock size={18} />
                                                    </button>
                                                </div>
                                                <button className="text-gray-400 hover:text-gray-600 block group-hover:hidden">
                                                    <MoreVertical size={20} />
                                                </button>
                                            </td>
                                        </tr>

                                        {/* Row 2 - High */}
                                        <tr className="group hover:bg-gray-50 dark:hover:bg-gray-800 transition-colors">
                                            <td className="py-3 px-6">
                                                <input className="h-4 w-4 rounded border-gray-300 text-blue-600 focus:ring-blue-500" type="checkbox" />
                                            </td>
                                            <td className="py-3 px-6">
                                                <div className="flex items-center gap-3">
                                                    <div className="w-8 h-8 rounded-full bg-gray-200 dark:bg-gray-700 flex items-center justify-center text-xs font-bold text-gray-600 dark:text-gray-300">AS</div>
                                                    <div>
                                                        <a className="text-sm font-medium text-blue-600 hover:text-blue-800 hover:underline font-mono" href="#">#CUS-7742</a>
                                                        <div className="text-xs text-gray-400">Since 2021</div>
                                                    </div>
                                                </div>
                                            </td>
                                            <td className="py-3 px-6">
                                                <div className="flex items-center gap-2">
                                                    <div className="radial-progress text-amber-500 text-xs font-bold" style={{ "--value": 78, "--size": "2rem", "--thickness": "3px" }}>78</div>
                                                    <span className="px-2 py-0.5 rounded text-[10px] font-bold bg-amber-500/10 text-amber-500 border border-amber-500/20 uppercase tracking-wide">High</span>
                                                </div>
                                            </td>
                                            <td className="py-3 px-6">
                                                <div className="flex flex-col gap-1.5">
                                                    <div className="flex items-center gap-1.5 text-xs text-gray-400">
                                                        <History size={14} className="text-amber-500" />
                                                        Missed Last Payment
                                                    </div>
                                                </div>
                                            </td>
                                            <td className="py-3 px-6">
                                                <div className="flex items-center gap-2">
                                                    <div className="w-2 h-2 rounded-full bg-amber-500"></div>
                                                    <span className="text-sm text-gray-700 dark:text-gray-200 font-medium">Bounce (ACH)</span>
                                                </div>
                                                <div className="text-xs text-gray-500 mt-0.5">$3,200 outstanding</div>
                                            </td>
                                            <td className="py-3 px-6">
                                                <button className="text-sm text-blue-600 font-semibold hover:text-blue-800 flex items-center gap-1 transition-colors">
                                                    Soft Collection Call
                                                    <Phone size={14} />
                                                </button>
                                            </td>
                                            <td className="py-3 px-6 text-right relative">
                                                <div className="opacity-0 group-hover:opacity-100 absolute right-4 top-1/2 -translate-y-1/2 flex items-center bg-white dark:bg-gray-800 shadow-lg rounded-lg border border-gray-200 dark:border-gray-700 p-1 transition-opacity">
                                                    <button className="p-1.5 hover:bg-gray-100 dark:hover:bg-gray-700 rounded text-gray-500 hover:text-blue-600 transition-colors">
                                                        <Eye size={18} />
                                                    </button>
                                                    <button className="p-1.5 hover:bg-gray-100 dark:hover:bg-gray-700 rounded text-gray-500 hover:text-red-500 transition-colors">
                                                        <Flag size={18} />
                                                    </button>
                                                    <button className="p-1.5 hover:bg-gray-100 dark:hover:bg-gray-700 rounded text-gray-500 hover:text-blue-600 transition-colors">
                                                        <Clock size={18} />
                                                    </button>
                                                </div>
                                                <button className="text-gray-400 hover:text-gray-600 block group-hover:hidden">
                                                    <MoreVertical size={20} />
                                                </button>
                                            </td>
                                        </tr>

                                        {/* Row 3 - Moderate */}
                                        <tr className="group hover:bg-gray-50 dark:hover:bg-gray-800 transition-colors">
                                            <td className="py-3 px-6">
                                                <input className="h-4 w-4 rounded border-gray-300 text-blue-600 focus:ring-blue-500" type="checkbox" />
                                            </td>
                                            <td className="py-3 px-6">
                                                <div className="flex items-center gap-3">
                                                    <div className="w-8 h-8 rounded-full bg-gray-200 dark:bg-gray-700 flex items-center justify-center text-xs font-bold text-gray-600 dark:text-gray-300">ML</div>
                                                    <div>
                                                        <a className="text-sm font-medium text-blue-600 hover:text-blue-800 hover:underline font-mono" href="#">#CUS-3391</a>
                                                        <div className="text-xs text-gray-400">Since 2022</div>
                                                    </div>
                                                </div>
                                            </td>
                                            <td className="py-3 px-6">
                                                <div className="flex items-center gap-2">
                                                    <div className="radial-progress text-amber-500 text-xs font-bold" style={{ "--value": 65, "--size": "2rem", "--thickness": "3px" }}>65</div>
                                                    <span className="px-2 py-0.5 rounded text-[10px] font-bold bg-amber-500/10 text-amber-500 border border-amber-500/20 uppercase tracking-wide">Med</span>
                                                </div>
                                            </td>
                                            <td className="py-3 px-6">
                                                <div className="flex flex-col gap-1.5">
                                                    <div className="flex items-center gap-1.5 text-xs text-gray-400">
                                                        <CreditCard size={14} className="text-gray-400" />
                                                        Limit Reached
                                                    </div>
                                                </div>
                                            </td>
                                            <td className="py-3 px-6">
                                                <div className="flex items-center gap-2">
                                                    <div className="w-2 h-2 rounded-full bg-emerald-500"></div>
                                                    <span className="text-sm text-gray-700 dark:text-gray-200 font-medium">Current</span>
                                                </div>
                                                <div className="text-xs text-gray-500 mt-0.5">$8,100 outstanding</div>
                                            </td>
                                            <td className="py-3 px-6">
                                                <button className="text-sm text-blue-600 font-semibold hover:text-blue-800 flex items-center gap-1 transition-colors">
                                                    Limit Adjustment Review
                                                    <Edit size={14} />
                                                </button>
                                            </td>
                                            <td className="py-3 px-6 text-right relative">
                                                <div className="opacity-0 group-hover:opacity-100 absolute right-4 top-1/2 -translate-y-1/2 flex items-center bg-white dark:bg-gray-800 shadow-lg rounded-lg border border-gray-200 dark:border-gray-700 p-1 transition-opacity">
                                                    <button className="p-1.5 hover:bg-gray-100 dark:hover:bg-gray-700 rounded text-gray-500 hover:text-blue-600 transition-colors">
                                                        <Eye size={18} />
                                                    </button>
                                                    <button className="p-1.5 hover:bg-gray-100 dark:hover:bg-gray-700 rounded text-gray-500 hover:text-red-500 transition-colors">
                                                        <Flag size={18} />
                                                    </button>
                                                    <button className="p-1.5 hover:bg-gray-100 dark:hover:bg-gray-700 rounded text-gray-500 hover:text-blue-600 transition-colors">
                                                        <Clock size={18} />
                                                    </button>
                                                </div>
                                                <button className="text-gray-400 hover:text-gray-600 block group-hover:hidden">
                                                    <MoreVertical size={20} />
                                                </button>
                                            </td>
                                        </tr>

                                        {/* Row 4 - Critical */}
                                        <tr className="group hover:bg-gray-50 dark:hover:bg-gray-800 transition-colors">
                                            <td className="py-3 px-6">
                                                <input className="h-4 w-4 rounded border-gray-300 text-blue-600 focus:ring-blue-500" type="checkbox" />
                                            </td>
                                            <td className="py-3 px-6">
                                                <div className="flex items-center gap-3">
                                                    <div className="w-8 h-8 rounded-full bg-gray-200 dark:bg-gray-700 flex items-center justify-center text-xs font-bold text-gray-600 dark:text-gray-300">RK</div>
                                                    <div>
                                                        <a className="text-sm font-medium text-blue-600 hover:text-blue-800 hover:underline font-mono" href="#">#CUS-1029</a>
                                                        <div className="text-xs text-gray-400">Since 2018</div>
                                                    </div>
                                                </div>
                                            </td>
                                            <td className="py-3 px-6">
                                                <div className="flex items-center gap-2">
                                                    <div className="radial-progress text-red-500 text-xs font-bold" style={{ "--value": 88, "--size": "2rem", "--thickness": "3px" }}>88</div>
                                                    <span className="px-2 py-0.5 rounded text-[10px] font-bold bg-red-500/10 text-red-500 border border-red-500/20 uppercase tracking-wide">Critical</span>
                                                </div>
                                            </td>
                                            <td className="py-3 px-6">
                                                <div className="flex flex-col gap-1.5">
                                                    <div className="flex items-center gap-1.5 text-xs text-gray-400">
                                                        <Gavel size={14} className="text-red-500" />
                                                        Legal Action Pending
                                                    </div>
                                                </div>
                                            </td>
                                            <td className="py-3 px-6">
                                                <div className="flex items-center gap-2">
                                                    <div className="w-2 h-2 rounded-full bg-red-500"></div>
                                                    <span className="text-sm text-gray-700 dark:text-gray-200 font-medium">Default</span>
                                                </div>
                                                <div className="text-xs text-gray-500 mt-0.5">$45,000 outstanding</div>
                                            </td>
                                            <td className="py-3 px-6">
                                                <button className="text-sm text-blue-600 font-semibold hover:text-blue-800 flex items-center gap-1 transition-colors">
                                                    Seize Collateral
                                                    <AlertCircle size={14} />
                                                </button>
                                            </td>
                                            <td className="py-3 px-6 text-right relative">
                                                <div className="opacity-0 group-hover:opacity-100 absolute right-4 top-1/2 -translate-y-1/2 flex items-center bg-white dark:bg-gray-800 shadow-lg rounded-lg border border-gray-200 dark:border-gray-700 p-1 transition-opacity">
                                                    <button className="p-1.5 hover:bg-gray-100 dark:hover:bg-gray-700 rounded text-gray-500 hover:text-blue-600 transition-colors">
                                                        <Eye size={18} />
                                                    </button>
                                                    <button className="p-1.5 hover:bg-gray-100 dark:hover:bg-gray-700 rounded text-gray-500 hover:text-red-500 transition-colors">
                                                        <Flag size={18} />
                                                    </button>
                                                    <button className="p-1.5 hover:bg-gray-100 dark:hover:bg-gray-700 rounded text-gray-500 hover:text-blue-600 transition-colors">
                                                        <Clock size={18} />
                                                    </button>
                                                </div>
                                                <button className="text-gray-400 hover:text-gray-600 block group-hover:hidden">
                                                    <MoreVertical size={20} />
                                                </button>
                                            </td>
                                        </tr>
                                    </tbody>
                                </table>
                            </div>
                            {/* Pagination */}
                            <div className="p-4 border-t border-gray-200 dark:border-gray-800 bg-white dark:bg-gray-900 flex items-center justify-between">
                                <div className="text-sm text-gray-500 dark:text-gray-400">
                                    Showing <span className="font-medium text-gray-900 dark:text-white">1-5</span> of <span className="font-medium text-gray-900 dark:text-white">128</span> alerts
                                </div>
                                <div className="flex items-center gap-2">
                                    <button className="px-3 py-1.5 border border-gray-200 dark:border-gray-700 rounded text-sm text-gray-600 dark:text-gray-300 hover:bg-gray-50 dark:hover:bg-gray-800 disabled:opacity-50">Previous</button>
                                    <div className="flex items-center gap-1">
                                        <button className="w-8 h-8 flex items-center justify-center rounded bg-blue-600 text-white text-sm">1</button>
                                        <button className="w-8 h-8 flex items-center justify-center rounded hover:bg-gray-100 dark:hover:bg-gray-800 text-gray-600 dark:text-gray-300 text-sm">2</button>
                                        <button className="w-8 h-8 flex items-center justify-center rounded hover:bg-gray-100 dark:hover:bg-gray-800 text-gray-600 dark:text-gray-300 text-sm">3</button>
                                        <span className="text-gray-400 px-1">...</span>
                                        <button className="w-8 h-8 flex items-center justify-center rounded hover:bg-gray-100 dark:hover:bg-gray-800 text-gray-600 dark:text-gray-300 text-sm">12</button>
                                    </div>
                                    <button className="px-3 py-1.5 border border-gray-200 dark:border-gray-700 rounded text-sm text-gray-600 dark:text-gray-300 hover:bg-gray-50 dark:hover:bg-gray-800">Next</button>
                                </div>
                            </div>
                        </div>
                    </div>
                </div>
            </div>
        </div>
    );
};

export default HighRiskAlerts;
