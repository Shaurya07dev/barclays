import React from 'react';
import {
    ChevronDown,
    Download,
    Search,
    Filter,
    TrendingUp,
    TrendingDown,
    Activity,
    AlertTriangle,
    Clock,
    MoreHorizontal,
    ChevronLeft,
    ChevronRight,
    Shield,
    FileText,
    User,
    Settings,
    Database,
    BarChart2
} from 'lucide-react';

import { Link } from 'react-router-dom';

const ModelPerformance = () => {
    return (
        <div className="flex h-screen bg-background-light dark:bg-background-dark font-display min-h-screen overflow-hidden">
            {/* Sidebar */}
            <aside className="w-64 bg-white dark:bg-surface-darker border-r border-slate-200 dark:border-slate-800 flex-shrink-0 hidden lg:flex flex-col z-20">
                <div className="h-16 flex items-center px-6 border-b border-slate-200 dark:border-slate-800">
                    <div className="flex items-center gap-2 text-primary font-bold text-xl tracking-tight">
                        <span className="material-icons text-2xl">insights</span>
                        NOVA RISK
                    </div>
                </div>
                <nav className="flex-1 overflow-y-auto py-6 px-3 space-y-1">
                    <Link className="flex items-center gap-3 px-3 py-2 text-slate-500 dark:text-slate-400 hover:bg-slate-100 dark:hover:bg-slate-800/50 rounded-lg transition-colors group" to="/">
                        <span className="material-icons text-[20px] group-hover:text-primary transition-colors">dashboard</span>
                        <span className="text-sm font-medium">Overview</span>
                    </Link>
                    <Link className="flex items-center gap-3 px-3 py-2 bg-primary/10 text-primary rounded-lg transition-colors" to="/model-performance">
                        <span className="material-icons text-[20px]">model_training</span>
                        <span className="text-sm font-bold">Model Performance</span>
                    </Link>
                    <Link className="flex items-center gap-3 px-3 py-2 text-slate-500 dark:text-slate-400 hover:bg-slate-100 dark:hover:bg-slate-800/50 rounded-lg transition-colors group" to="#">
                        <span className="material-icons text-[20px] group-hover:text-primary transition-colors">rule</span>
                        <span className="text-sm font-medium">Strategy & Rules</span>
                    </Link>
                    <Link className="flex items-center gap-3 px-3 py-2 text-slate-500 dark:text-slate-400 hover:bg-slate-100 dark:hover:bg-slate-800/50 rounded-lg transition-colors group" to="#">
                        <span className="material-icons text-[20px] group-hover:text-primary transition-colors">table_chart</span>
                        <span className="text-sm font-medium">Data Sources</span>
                    </Link>
                    <div className="pt-6 pb-2 px-3 text-xs font-semibold text-slate-400 uppercase tracking-wider">Governance</div>
                    <Link className="flex items-center gap-3 px-3 py-2 text-slate-500 dark:text-slate-400 hover:bg-slate-100 dark:hover:bg-slate-800/50 rounded-lg transition-colors group" to="#">
                        <span className="material-icons text-[20px] group-hover:text-primary transition-colors">fact_check</span>
                        <span className="text-sm font-medium">Audit Logs</span>
                    </Link>
                    <Link className="flex items-center gap-3 px-3 py-2 text-slate-500 dark:text-slate-400 hover:bg-slate-100 dark:hover:bg-slate-800/50 rounded-lg transition-colors group" to="#">
                        <span className="material-icons text-[20px] group-hover:text-primary transition-colors">gavel</span>
                        <span className="text-sm font-medium">Compliance Reports</span>
                    </Link>
                </nav>
                <div className="p-4 border-t border-slate-200 dark:border-slate-800">
                    <div className="flex items-center gap-3">
                        <div className="w-8 h-8 rounded-full bg-gradient-to-tr from-primary to-blue-400 flex items-center justify-center text-white text-xs font-bold">JD</div>
                        <div className="flex-1 min-w-0">
                            <p className="text-sm font-medium text-slate-900 dark:text-white truncate">Jane Doe</p>
                            <p className="text-xs text-slate-500 dark:text-slate-400 truncate">Lead Data Scientist</p>
                        </div>
                        <button className="text-slate-400 hover:text-white">
                            <span className="material-icons text-sm">settings</span>
                        </button>
                    </div>
                </div>
            </aside>
            {/* Main Content */}
            <main className="flex-1 flex flex-col h-screen overflow-hidden relative">
                {/* Top Bar */}
                <header className="h-16 bg-white/50 dark:bg-gray-900/80 backdrop-blur-md border-b border-gray-200 dark:border-gray-800 flex items-center justify-between px-6 z-10 flex-shrink-0">
                    <div className="flex items-center gap-4">
                        <h1 className="text-lg font-bold text-gray-900 dark:text-white">Model Performance</h1>
                        <div className="h-6 w-px bg-gray-200 dark:bg-gray-700 mx-2"></div>
                        <div className="relative">
                            <button className="flex items-center gap-2 text-sm font-medium text-gray-600 dark:text-gray-300 hover:text-blue-600 dark:hover:text-blue-500 transition-colors">
                                <span>Credit Risk Alpha-V3</span>
                                <ChevronDown size={16} />
                            </button>
                        </div>
                    </div>
                    <div className="flex items-center gap-3">
                        <div className="flex bg-gray-100 dark:bg-gray-800 rounded-lg p-1">
                            <button className="px-3 py-1 text-xs font-medium rounded bg-white dark:bg-gray-700 text-blue-600 shadow-sm">30D</button>
                            <button className="px-3 py-1 text-xs font-medium rounded text-gray-500 dark:text-gray-400 hover:text-gray-700 dark:hover:text-gray-200">3M</button>
                            <button className="px-3 py-1 text-xs font-medium rounded text-gray-500 dark:text-gray-400 hover:text-gray-700 dark:hover:text-gray-200">1Y</button>
                        </div>
                        <button className="flex items-center gap-2 bg-blue-600 hover:bg-blue-700 text-white text-sm font-medium px-4 py-2 rounded-lg transition-colors shadow-lg shadow-blue-600/20">
                            <Download size={16} />
                            Export Report
                        </button>
                    </div>
                </header>

                {/* Scrollable Dashboard Content */}
                <div className="flex-1 overflow-y-auto p-6 space-y-6">
                    {/* KPI Banner */}
                    <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-4">
                        {/* KPI 1 */}
                        <div className="bg-white dark:bg-gray-900 rounded-xl p-4 border border-gray-200 dark:border-gray-800 shadow-sm relative overflow-hidden group">
                            <div className="absolute right-0 top-0 p-4 opacity-10 group-hover:opacity-20 transition-opacity">
                                <BarChart2 size={40} className="text-blue-600" />
                            </div>
                            <p className="text-xs font-medium text-gray-500 dark:text-gray-400 uppercase tracking-wide">Model Accuracy</p>
                            <div className="flex items-baseline gap-2 mt-1">
                                <h3 className="text-2xl font-bold text-gray-900 dark:text-white">94.2%</h3>
                                <span className="text-xs font-bold text-emerald-500 bg-emerald-500/10 px-1.5 py-0.5 rounded flex items-center">
                                    <TrendingUp size={10} className="mr-0.5" /> 1.2%
                                </span>
                            </div>
                            <div className="w-full bg-gray-100 dark:bg-gray-800 h-1 mt-3 rounded-full overflow-hidden">
                                <div className="bg-blue-600 h-full rounded-full" style={{ width: '94.2%' }}></div>
                            </div>
                        </div>
                        {/* KPI 2 */}
                        <div className="bg-white dark:bg-gray-900 rounded-xl p-4 border border-gray-200 dark:border-gray-800 shadow-sm relative overflow-hidden group">
                            <div className="absolute right-0 top-0 p-4 opacity-10 group-hover:opacity-20 transition-opacity">
                                <Activity size={40} className="text-indigo-500" />
                            </div>
                            <p className="text-xs font-medium text-gray-500 dark:text-gray-400 uppercase tracking-wide">F1 Score</p>
                            <div className="flex items-baseline gap-2 mt-1">
                                <h3 className="text-2xl font-bold text-gray-900 dark:text-white">0.88</h3>
                                <span className="text-xs font-bold text-gray-500 dark:text-gray-400">Stable</span>
                            </div>
                            <p className="text-xs text-gray-400 mt-2">Harmonic mean of precision/recall</p>
                        </div>
                        {/* KPI 3 */}
                        <div className="bg-white dark:bg-gray-900 rounded-xl p-4 border border-gray-200 dark:border-gray-800 shadow-sm relative overflow-hidden group">
                            <div className="absolute right-0 top-0 p-4 opacity-10 group-hover:opacity-20 transition-opacity">
                                <AlertTriangle size={40} className="text-rose-500" />
                            </div>
                            <p className="text-xs font-medium text-gray-500 dark:text-gray-400 uppercase tracking-wide">False Positive Rate</p>
                            <div className="flex items-baseline gap-2 mt-1">
                                <h3 className="text-2xl font-bold text-gray-900 dark:text-white">2.1%</h3>
                                <span className="text-xs font-bold text-rose-500 bg-rose-500/10 px-1.5 py-0.5 rounded flex items-center">
                                    <TrendingUp size={10} className="mr-0.5" /> 0.3%
                                </span>
                            </div>
                            <p className="text-xs text-gray-400 mt-2">Within acceptable tolerance (2.5%)</p>
                        </div>
                        {/* KPI 4 */}
                        <div className="bg-white dark:bg-gray-900 rounded-xl p-4 border border-gray-200 dark:border-gray-800 shadow-sm relative overflow-hidden group">
                            <div className="absolute right-0 top-0 p-4 opacity-10 group-hover:opacity-20 transition-opacity">
                                <Clock size={40} className="text-teal-500" />
                            </div>
                            <p className="text-xs font-medium text-gray-500 dark:text-gray-400 uppercase tracking-wide">Last Retrain</p>
                            <div className="flex items-baseline gap-2 mt-1">
                                <h3 className="text-2xl font-bold text-gray-900 dark:text-white">2d ago</h3>
                                <span className="text-xs font-bold text-teal-500 bg-teal-500/10 px-1.5 py-0.5 rounded">Healthy</span>
                            </div>
                            <p className="text-xs text-gray-400 mt-2">Next scheduled: Oct 24, 02:00 UTC</p>
                        </div>
                    </div>

                    {/* Charts Section */}
                    <div className="grid grid-cols-1 lg:grid-cols-12 gap-6 lg:h-[420px]">
                        {/* Main Chart: AUC-ROC */}
                        <div className="lg:col-span-8 bg-white dark:bg-gray-900 rounded-xl border border-gray-200 dark:border-gray-800 p-5 shadow-sm flex flex-col">
                            <div className="flex items-center justify-between mb-4">
                                <div>
                                    <h3 className="text-base font-bold text-gray-900 dark:text-white flex items-center gap-2">
                                        <span className="w-2 h-2 rounded-full bg-blue-600"></span>
                                        ROC Curve Analysis
                                    </h3>
                                    <p className="text-xs text-gray-500 dark:text-gray-400">Receiver Operating Characteristic - AUC: 0.92</p>
                                </div>
                                <button className="p-1.5 text-gray-400 hover:text-white hover:bg-gray-700 rounded-lg transition">
                                    <MoreHorizontal size={20} />
                                </button>
                            </div>
                            {/* Chart Placeholder with SVG */}
                            <div className="flex-1 relative w-full h-full bg-gray-50 dark:bg-gray-950/50 rounded-lg border border-dashed border-gray-200 dark:border-gray-700 overflow-hidden group">
                                <svg className="w-full h-full p-4" preserveAspectRatio="none" viewBox="0 0 400 200">
                                    {/* Grid Lines */}
                                    <line stroke="#334155" strokeDasharray="4" strokeWidth="0.5" x1="0" x2="400" y1="160" y2="160"></line>
                                    <line stroke="#334155" strokeDasharray="4" strokeWidth="0.5" x1="0" x2="400" y1="120" y2="120"></line>
                                    <line stroke="#334155" strokeDasharray="4" strokeWidth="0.5" x1="0" x2="400" y1="80" y2="80"></line>
                                    <line stroke="#334155" strokeDasharray="4" strokeWidth="0.5" x1="0" x2="400" y1="40" y2="40"></line>
                                    {/* Baseline */}
                                    <line stroke="#475569" strokeDasharray="5" strokeWidth="1" x1="0" x2="400" y1="200" y2="0"></line>
                                    {/* ROC Curve */}
                                    <defs>
                                        <linearGradient id="rocGradient" x1="0%" x2="0%" y1="0%" y2="100%">
                                            <stop offset="0%" stopColor="#3b82f6" stopOpacity="0.3"></stop>
                                            <stop offset="100%" stopColor="#3b82f6" stopOpacity="0"></stop>
                                        </linearGradient>
                                    </defs>
                                    <path d="M0,200 C40,200 60,40 120,30 S 300,10 400,10" fill="none" stroke="#3b82f6" strokeWidth="3"></path>
                                    <path d="M0,200 C40,200 60,40 120,30 S 300,10 400,10 V 200 H 0 Z" fill="url(#rocGradient)" stroke="none"></path>
                                    {/* Interactive Point */}
                                    <circle className="opacity-0 group-hover:opacity-100 transition-opacity duration-300 shadow-glow" cx="120" cy="30" fill="#ffffff" r="4" stroke="#3b82f6" strokeWidth="2"></circle>
                                    <line className="opacity-0 group-hover:opacity-50 transition-opacity duration-300" stroke="#ffffff" strokeDasharray="2" strokeWidth="1" x1="120" x2="120" y1="30" y2="200"></line>
                                    <line className="opacity-0 group-hover:opacity-50 transition-opacity duration-300" stroke="#ffffff" strokeDasharray="2" strokeWidth="1" x1="0" x2="120" y1="30" y2="30"></line>
                                </svg>
                                {/* Tooltip Mockup */}
                                <div className="absolute top-10 left-36 bg-gray-900 border border-gray-700 text-xs p-2 rounded shadow-xl opacity-0 group-hover:opacity-100 transition-opacity duration-300 pointer-events-none z-10">
                                    <div className="font-bold text-white">Threshold: 0.65</div>
                                    <div className="text-gray-400">TPR: 0.89</div>
                                    <div className="text-gray-400">FPR: 0.08</div>
                                </div>
                            </div>
                        </div>

                        {/* Secondary Charts Column */}
                        <div className="lg:col-span-4 flex flex-col gap-6">
                            {/* Confusion Matrix */}
                            <div className="bg-white dark:bg-gray-900 rounded-xl border border-gray-200 dark:border-gray-800 p-5 shadow-sm flex-1">
                                <h3 className="text-sm font-bold text-gray-900 dark:text-white mb-4">Confusion Matrix</h3>
                                <div className="grid grid-cols-2 gap-2 h-[calc(100%-2rem)]">
                                    {/* TP */}
                                    <div className="bg-blue-600/20 dark:bg-blue-600/30 rounded flex flex-col items-center justify-center p-2 relative group cursor-help">
                                        <span className="text-xs font-semibold text-blue-600 mb-1">True Positive</span>
                                        <span className="text-xl font-bold text-gray-900 dark:text-white">8,402</span>
                                        <div className="absolute inset-0 bg-blue-600/10 opacity-0 group-hover:opacity-100 transition rounded border border-blue-600/50 flex items-center justify-center backdrop-blur-sm">
                                            <span className="text-xs font-bold text-white bg-gray-900 px-2 py-1 rounded">Correct Hit</span>
                                        </div>
                                    </div>
                                    {/* FP */}
                                    <div className="bg-gray-100 dark:bg-gray-700/30 rounded flex flex-col items-center justify-center p-2">
                                        <span className="text-xs font-semibold text-gray-500 mb-1">False Positive</span>
                                        <span className="text-xl font-bold text-gray-400 dark:text-gray-300">184</span>
                                    </div>
                                    {/* FN */}
                                    <div className="bg-gray-100 dark:bg-gray-700/30 rounded flex flex-col items-center justify-center p-2">
                                        <span className="text-xs font-semibold text-gray-500 mb-1">False Negative</span>
                                        <span className="text-xl font-bold text-gray-400 dark:text-gray-300">412</span>
                                    </div>
                                    {/* TN */}
                                    <div className="bg-emerald-500/10 dark:bg-emerald-500/20 rounded flex flex-col items-center justify-center p-2">
                                        <span className="text-xs font-semibold text-emerald-500 mb-1">True Negative</span>
                                        <span className="text-xl font-bold text-gray-900 dark:text-white">12,105</span>
                                    </div>
                                </div>
                            </div>
                            {/* Precision Recall Mini */}
                            <div className="bg-white dark:bg-gray-900 rounded-xl border border-gray-200 dark:border-gray-800 p-5 shadow-sm h-40">
                                <div className="flex justify-between items-start mb-2">
                                    <h3 className="text-sm font-bold text-gray-900 dark:text-white">Precision-Recall</h3>
                                    <span className="text-xs text-emerald-400 font-medium">AP: 0.89</span>
                                </div>
                                <div className="h-24 w-full">
                                    <svg className="w-full h-full" preserveAspectRatio="none" viewBox="0 0 200 100">
                                        <path d="M0,10 C50,10 100,20 150,80 L 200,90" fill="none" stroke="#10b981" strokeWidth="2"></path>
                                        <path d="M0,10 C50,10 100,20 150,80 L 200,90 V 100 H 0 Z" fill="url(#prGradient)" opacity="0.2" stroke="none"></path>
                                        <defs>
                                            <linearGradient id="prGradient" x1="0%" x2="0%" y1="0%" y2="100%">
                                                <stop offset="0%" stopColor="#10b981" stopOpacity="1"></stop>
                                                <stop offset="100%" stopColor="#10b981" stopOpacity="0"></stop>
                                            </linearGradient>
                                        </defs>
                                    </svg>
                                </div>
                            </div>
                        </div>
                    </div>

                    {/* Audit Log Section */}
                    <div className="bg-white dark:bg-gray-900 rounded-xl border border-gray-200 dark:border-gray-800 shadow-sm flex flex-col">
                        <div className="p-5 border-b border-gray-200 dark:border-gray-800 flex flex-col sm:flex-row sm:items-center justify-between gap-4">
                            <div>
                                <h2 className="text-lg font-bold text-gray-900 dark:text-white">Audit Log & Interventions</h2>
                                <p className="text-sm text-gray-500 dark:text-gray-400">Chronological record of model predictions and manual overrides.</p>
                            </div>
                            <div className="flex items-center gap-2 w-full sm:w-auto">
                                <div className="relative flex-1 sm:flex-initial">
                                    <Search className="absolute left-3 top-1/2 -translate-y-1/2 text-gray-400" size={16} />
                                    <input
                                        className="w-full sm:w-64 pl-9 pr-4 py-2 bg-gray-50 dark:bg-gray-800/50 border border-gray-200 dark:border-gray-700 rounded-lg text-sm text-gray-900 dark:text-white focus:ring-2 focus:ring-blue-500 focus:border-transparent outline-none transition-shadow"
                                        placeholder="Search logs..."
                                        type="text"
                                    />
                                </div>
                                <button className="p-2 text-gray-500 hover:text-blue-600 dark:text-gray-400 dark:hover:text-blue-500 border border-gray-200 dark:border-gray-700 rounded-lg bg-white dark:bg-transparent">
                                    <Filter size={20} />
                                </button>
                            </div>
                        </div>
                        <div className="overflow-x-auto">
                            <table className="w-full text-left text-sm">
                                <thead className="bg-gray-50 dark:bg-gray-950/50 text-xs uppercase font-semibold text-gray-500 dark:text-gray-400">
                                    <tr>
                                        <th className="px-6 py-4">Timestamp</th>
                                        <th className="px-6 py-4">Actor</th>
                                        <th className="px-6 py-4">Type</th>
                                        <th className="px-6 py-4">Account ID</th>
                                        <th className="px-6 py-4">Details</th>
                                        <th className="px-6 py-4 text-right">Action</th>
                                    </tr>
                                </thead>
                                <tbody className="divide-y divide-gray-200 dark:divide-gray-800">
                                    {/* Row 1: System Alert */}
                                    <tr className="hover:bg-gray-50 dark:hover:bg-gray-800/30 transition-colors group">
                                        <td className="px-6 py-4 whitespace-nowrap text-gray-500 dark:text-gray-400 font-mono text-xs">11:00:23 AM</td>
                                        <td className="px-6 py-4 whitespace-nowrap">
                                            <div className="flex items-center gap-2">
                                                <span className="w-6 h-6 rounded bg-purple-500/10 text-purple-500 flex items-center justify-center">
                                                    <Database size={12} />
                                                </span>
                                                <span className="font-medium text-gray-900 dark:text-white">Auto-Tuner</span>
                                            </div>
                                        </td>
                                        <td className="px-6 py-4 whitespace-nowrap">
                                            <span className="px-2 py-1 rounded text-xs font-bold bg-amber-500/10 text-amber-500 border border-amber-500/20">DRIFT ALERT</span>
                                        </td>
                                        <td className="px-6 py-4 whitespace-nowrap text-gray-500 dark:text-gray-400 font-mono">N/A</td>
                                        <td className="px-6 py-4 text-gray-600 dark:text-gray-300">
                                            Feature drift detected in 'Income' variable (&gt;0.05 KL div).
                                        </td>
                                        <td className="px-6 py-4 text-right">
                                            <button className="text-blue-600 hover:text-blue-400 text-xs font-bold uppercase">View Report</button>
                                        </td>
                                    </tr>
                                    {/* Row 2: Human Intervention */}
                                    <tr className="hover:bg-gray-50 dark:hover:bg-gray-800/30 transition-colors group bg-blue-50/50 dark:bg-blue-900/10">
                                        <td className="px-6 py-4 whitespace-nowrap text-gray-500 dark:text-gray-400 font-mono text-xs">10:15:45 AM</td>
                                        <td className="px-6 py-4 whitespace-nowrap">
                                            <div className="flex items-center gap-2">
                                                <div className="w-6 h-6 rounded-full bg-blue-500 flex items-center justify-center text-white text-[10px] font-bold">JD</div>
                                                <span className="font-medium text-gray-900 dark:text-white">J. Doe</span>
                                            </div>
                                        </td>
                                        <td className="px-6 py-4 whitespace-nowrap">
                                            <span className="px-2 py-1 rounded text-xs font-bold bg-blue-600/10 text-blue-600 border border-blue-600/20">MANUAL OVERRIDE</span>
                                        </td>
                                        <td className="px-6 py-4 whitespace-nowrap text-gray-500 dark:text-gray-400 font-mono">#AC-9942</td>
                                        <td className="px-6 py-4 text-gray-600 dark:text-gray-300">
                                            Rejection overruled. Reason: Verified secondary income source.
                                        </td>
                                        <td className="px-6 py-4 text-right">
                                            <button className="text-blue-600 hover:text-blue-400 text-xs font-bold uppercase">Details</button>
                                        </td>
                                    </tr>
                                    {/* Row 3: System Explanation */}
                                    <tr className="hover:bg-gray-50 dark:hover:bg-gray-800/30 transition-colors group">
                                        <td className="px-6 py-4 whitespace-nowrap text-gray-500 dark:text-gray-400 font-mono text-xs">09:42:12 AM</td>
                                        <td className="px-6 py-4 whitespace-nowrap">
                                            <div className="flex items-center gap-2">
                                                <span className="w-6 h-6 rounded bg-gray-700 text-gray-300 flex items-center justify-center">
                                                    <Settings size={12} />
                                                </span>
                                                <span className="font-medium text-gray-900 dark:text-white">System</span>
                                            </div>
                                        </td>
                                        <td className="px-6 py-4 whitespace-nowrap">
                                            <span className="px-2 py-1 rounded text-xs font-bold bg-gray-200 dark:bg-gray-700 text-gray-600 dark:text-gray-300">EXPLANATION</span>
                                        </td>
                                        <td className="px-6 py-4 whitespace-nowrap text-gray-500 dark:text-gray-400 font-mono">#AC-8821</td>
                                        <td className="px-6 py-4 text-gray-600 dark:text-gray-300">
                                            SHAP values generated. Top factor: Debt-to-Income Ratio.
                                        </td>
                                        <td className="px-6 py-4 text-right">
                                            <button className="text-blue-600 hover:text-blue-400 text-xs font-bold uppercase">Visualize</button>
                                        </td>
                                    </tr>
                                    {/* Row 4: Routine Check */}
                                    <tr className="hover:bg-gray-50 dark:hover:bg-gray-800/30 transition-colors group">
                                        <td className="px-6 py-4 whitespace-nowrap text-gray-500 dark:text-gray-400 font-mono text-xs">09:05:00 AM</td>
                                        <td className="px-6 py-4 whitespace-nowrap">
                                            <div className="flex items-center gap-2">
                                                <span className="w-6 h-6 rounded bg-gray-700 text-gray-300 flex items-center justify-center">
                                                    <Clock size={12} />
                                                </span>
                                                <span className="font-medium text-gray-900 dark:text-white">Scheduler</span>
                                            </div>
                                        </td>
                                        <td className="px-6 py-4 whitespace-nowrap">
                                            <span className="px-2 py-1 rounded text-xs font-bold bg-emerald-500/10 text-emerald-500 border border-emerald-500/20">HEALTH CHECK</span>
                                        </td>
                                        <td className="px-6 py-4 whitespace-nowrap text-gray-500 dark:text-gray-400 font-mono">Global</td>
                                        <td className="px-6 py-4 text-gray-600 dark:text-gray-300">
                                            Daily latency check passed. Avg inference: 12ms.
                                        </td>
                                        <td className="px-6 py-4 text-right">
                                            <button className="text-gray-400 hover:text-white opacity-0 group-hover:opacity-100 transition-opacity">
                                                <ChevronDown size={20} />
                                            </button>
                                        </td>
                                    </tr>
                                </tbody>
                            </table>
                            <div className="px-6 py-4 border-t border-gray-200 dark:border-gray-800 flex items-center justify-between">
                                <span className="text-xs text-gray-500 dark:text-gray-400">Showing 1-4 of 1,204 events</span>
                                <div className="flex items-center gap-1">
                                    <button className="w-8 h-8 flex items-center justify-center rounded hover:bg-gray-100 dark:hover:bg-gray-800 text-gray-500 dark:text-gray-400">
                                        <ChevronLeft size={16} />
                                    </button>
                                    <button className="w-8 h-8 flex items-center justify-center rounded bg-blue-600 text-white text-xs font-bold">1</button>
                                    <button className="w-8 h-8 flex items-center justify-center rounded hover:bg-gray-100 dark:hover:bg-gray-800 text-gray-500 dark:text-gray-400 text-xs">2</button>
                                    <button className="w-8 h-8 flex items-center justify-center rounded hover:bg-gray-100 dark:hover:bg-gray-800 text-gray-500 dark:text-gray-400 text-xs">3</button>
                                    <span className="text-gray-500 dark:text-gray-400 text-xs px-1">...</span>
                                    <button className="w-8 h-8 flex items-center justify-center rounded hover:bg-gray-100 dark:hover:bg-gray-800 text-gray-500 dark:text-gray-400">
                                        <ChevronRight size={16} />
                                    </button>
                                </div>
                            </div>
                        </div>
                    </div>

                    <footer className="pb-6 pt-2 text-center text-xs text-gray-500 dark:text-gray-600">
                        © 2023 Nova Risk Management Systems. Confidential & Proprietary.
                    </footer>
                </div>
            </main>
        </div>
    );
};

export default ModelPerformance;
