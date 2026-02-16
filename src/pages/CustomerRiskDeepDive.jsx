import React from 'react';
import { ChevronRight, Bell, Mail, Phone, TrendingUp, Info, CheckCircle, UserPlus, Send, AlertTriangle } from 'lucide-react';

const CustomerRiskDeepDive = () => {
    return (
        <div className="flex-1 flex flex-col h-full overflow-hidden bg-gray-50 dark:bg-gray-950 font-sans">
            {/* Header */}
            <header className="h-16 border-b border-gray-200 dark:border-gray-800 bg-white dark:bg-gray-900 flex items-center justify-between px-6 sticky top-0 z-50 flex-shrink-0">
                <div className="flex items-center gap-4">
                    <div className="flex items-center text-sm text-gray-500 dark:text-gray-400">
                        <span className="hover:text-primary cursor-pointer transition-colors">Dashboard</span>
                        <ChevronRight size={16} className="mx-1" />
                        <span className="hover:text-primary cursor-pointer transition-colors">High Risk Queue</span>
                        <ChevronRight size={16} className="mx-1" />
                        <span className="font-semibold text-gray-800 dark:text-white">Alex Sterling</span>
                    </div>
                </div>
                <div className="flex items-center gap-4">
                    <div className="hidden md:flex items-center gap-2 px-3 py-1.5 rounded bg-gray-100 dark:bg-gray-800 border border-gray-200 dark:border-gray-700">
                        <span className="w-2 h-2 rounded-full bg-green-500 animate-pulse"></span>
                        <span className="text-xs font-medium text-gray-600 dark:text-gray-300">Live Model v4.2</span>
                    </div>
                    <button className="p-2 rounded-full hover:bg-gray-100 dark:hover:bg-gray-700 text-gray-500 dark:text-gray-400">
                        <Bell size={20} />
                    </button>
                    <div className="h-8 w-8 rounded-full bg-blue-600 flex items-center justify-center text-white text-xs font-bold">
                        JD
                    </div>
                </div>
            </header>

            {/* Main Content */}
            <main className="flex-1 p-6 overflow-y-auto">
                <div className="max-w-[1600px] mx-auto grid grid-cols-1 lg:grid-cols-12 gap-6 pb-24">
                    {/* Left Panel: Profile & Risk Score */}
                    <section className="lg:col-span-3 space-y-6">
                        {/* Profile Card */}
                        <div className="bg-white dark:bg-gray-900 rounded-xl p-6 border border-gray-200 dark:border-gray-800 shadow-sm relative overflow-hidden">
                            <div className="absolute top-0 left-0 w-full h-1 bg-gradient-to-r from-red-500 to-blue-600"></div>
                            <div className="flex flex-col items-center text-center mb-6">
                                <div className="relative mb-3">
                                    <div className="w-20 h-20 rounded-full bg-gray-200 border-4 border-gray-50 dark:border-gray-950 flex items-center justify-center text-2xl font-bold text-gray-500">
                                        AS
                                    </div>
                                    <div className="absolute bottom-0 right-0 bg-red-500 text-white text-[10px] font-bold px-1.5 py-0.5 rounded border border-gray-900">HIGH</div>
                                </div>
                                <h2 className="text-xl font-bold text-gray-900 dark:text-white">Alex Sterling</h2>
                                <p className="text-xs text-gray-500 dark:text-gray-400 font-mono mt-1">ID: #8823-X99</p>
                            </div>
                            <div className="space-y-3 text-sm">
                                <div className="flex justify-between items-center py-2 border-b border-gray-100 dark:border-gray-700/50">
                                    <span className="text-gray-500 dark:text-gray-400">Status</span>
                                    <span className="font-medium text-red-500">Delinquent</span>
                                </div>
                                <div className="flex justify-between items-center py-2 border-b border-gray-100 dark:border-gray-700/50">
                                    <span className="text-gray-500 dark:text-gray-400">Employment</span>
                                    <span className="font-medium text-gray-900 dark:text-white">Self-Employed</span>
                                </div>
                                <div className="flex justify-between items-center py-2 border-b border-gray-100 dark:border-gray-700/50">
                                    <span className="text-gray-500 dark:text-gray-400">Income Tier</span>
                                    <span className="font-medium text-gray-900 dark:text-white">Tier 2 ($85k+)</span>
                                </div>
                                <div className="flex justify-between items-center py-2">
                                    <span className="text-gray-500 dark:text-gray-400">Customer Since</span>
                                    <span className="font-medium text-gray-900 dark:text-white">Mar 2019</span>
                                </div>
                            </div>
                        </div>

                        {/* Risk Score Gauge */}
                        <div className="bg-white dark:bg-gray-900 rounded-xl p-6 border border-gray-200 dark:border-gray-800 shadow-sm flex flex-col items-center">
                            <h3 className="text-sm font-semibold text-gray-500 dark:text-gray-400 uppercase tracking-wider mb-4 w-full text-left">Probability of Default</h3>
                            <div className="relative w-48 h-48">
                                {/* Background Circle */}
                                <svg className="w-full h-full transform -rotate-90">
                                    <circle className="text-gray-100 dark:text-gray-800" cx="96" cy="96" fill="transparent" r="88" stroke="currentColor" strokeWidth="12"></circle>
                                    {/* Progress Circle (82%) */}
                                    <circle className="text-red-500 drop-shadow-lg" cx="96" cy="96" fill="transparent" r="88" stroke="currentColor" strokeDasharray="552" strokeDashoffset="100" strokeLinecap="round" strokeWidth="12"></circle>
                                </svg>
                                <div className="absolute inset-0 flex flex-col items-center justify-center">
                                    <span className="text-4xl font-extrabold text-gray-900 dark:text-white">82<span className="text-lg text-gray-400 align-top">%</span></span>
                                    <span className="text-xs font-semibold text-red-500 bg-red-500/10 px-2 py-0.5 rounded mt-1">CRITICAL</span>
                                </div>
                            </div>
                            <div className="grid grid-cols-2 gap-4 w-full mt-6">
                                <div className="bg-gray-50 dark:bg-gray-950 p-3 rounded-lg text-center">
                                    <div className="text-xs text-gray-500 mb-1">Days Past Due</div>
                                    <div className="text-xl font-bold text-gray-800 dark:text-white">15</div>
                                </div>
                                <div className="bg-gray-50 dark:bg-gray-950 p-3 rounded-lg text-center">
                                    <div className="text-xs text-gray-500 mb-1">Credit util.</div>
                                    <div className="text-xl font-bold text-amber-500">94%</div>
                                </div>
                            </div>
                        </div>

                        {/* Contact Info Mini */}
                        <div className="bg-white dark:bg-gray-900 rounded-xl p-4 border border-gray-200 dark:border-gray-800 shadow-sm">
                            <div className="flex items-center gap-3 text-sm text-gray-400 mb-2 hover:text-blue-600 cursor-pointer transition-colors">
                                <Mail size={18} />
                                <span>alex.sterling@example.com</span>
                            </div>
                            <div className="flex items-center gap-3 text-sm text-gray-400 hover:text-blue-600 cursor-pointer transition-colors">
                                <Phone size={18} />
                                <span>+1 (555) 012-3456</span>
                            </div>
                        </div>
                    </section>

                    {/* Center Panel: Historical Data */}
                    <section className="lg:col-span-6 space-y-6">
                        {/* EMI History Chart */}
                        <div className="bg-white dark:bg-gray-900 rounded-xl p-6 border border-gray-200 dark:border-gray-800 shadow-sm h-[320px] flex flex-col">
                            <div className="flex justify-between items-center mb-6">
                                <div>
                                    <h3 className="text-lg font-bold text-gray-800 dark:text-white">EMI Payment History</h3>
                                    <p className="text-xs text-gray-500 dark:text-gray-400">Last 12 months payment behavior analysis</p>
                                </div>
                                <div className="flex gap-2 text-xs">
                                    <div className="flex items-center gap-1"><span className="w-2 h-2 rounded-full bg-emerald-500"></span> Paid</div>
                                    <div className="flex items-center gap-1"><span className="w-2 h-2 rounded-full bg-amber-500"></span> Late</div>
                                    <div className="flex items-center gap-1"><span className="w-2 h-2 rounded-full bg-red-500"></span> Missed</div>
                                </div>
                            </div>
                            {/* Bar Chart Visual */}
                            <div className="flex-1 flex items-end justify-between gap-2 px-2 pb-2">
                                {[
                                    { month: 'Jan', h: '60%', type: 'paid' },
                                    { month: 'Feb', h: '62%', type: 'paid' },
                                    { month: 'Mar', h: '58%', type: 'paid' },
                                    { month: 'Apr', h: '60%', type: 'late' },
                                    { month: 'May', h: '65%', type: 'paid' },
                                    { month: 'Jun', h: '70%', type: 'paid' },
                                    { month: 'Jul', h: '40%', type: 'late' },
                                    { month: 'Aug', h: '60%', type: 'paid' },
                                    { month: 'Sep', h: '60%', type: 'late' },
                                    { month: 'Oct', h: '0%', type: 'missed' },
                                    { month: 'Nov', h: '30%', type: 'late' },
                                    { month: 'Dec', h: '0%', type: 'missed' },
                                ].map((item, index) => (
                                    <div key={index} className="w-full flex flex-col justify-end gap-2 group relative h-full">
                                        {item.type === 'missed' ? (
                                            <div className="w-full bg-red-500 rounded-t-sm h-[2px] mt-auto border-b-2 border-red-500 opacity-80 group-hover:opacity-100 transition-opacity relative">
                                                <span className="absolute -top-6 left-1/2 transform -translate-x-1/2 text-[9px] text-red-500 font-bold">MISS</span>
                                            </div>
                                        ) : (
                                            <div
                                                className={`w-full rounded-t-sm opacity-80 group-hover:opacity-100 transition-opacity ${item.type === 'paid' ? 'bg-emerald-500' : 'bg-amber-500'}`}
                                                style={{ height: item.h }}
                                            ></div>
                                        )}
                                        <span className={`text-[10px] text-center text-gray-500 ${item.type === 'missed' ? 'font-bold text-red-500' : ''}`}>{item.month}</span>
                                    </div>
                                ))}
                            </div>
                        </div>

                        {/* Balance Trend Graph */}
                        <div className="bg-white dark:bg-gray-900 rounded-xl p-6 border border-gray-200 dark:border-gray-800 shadow-sm relative overflow-hidden h-[300px]">
                            <div className="flex justify-between items-start mb-4 relative z-10">
                                <div>
                                    <h3 className="text-lg font-bold text-gray-800 dark:text-white">Balance Utilization Trend</h3>
                                    <p className="text-xs text-gray-500 dark:text-gray-400">Balance vs Credit Limit ($15,000)</p>
                                </div>
                                <div className="text-right">
                                    <div className="text-2xl font-bold text-gray-800 dark:text-white">$14,100</div>
                                    <div className="text-xs text-red-500 flex items-center justify-end gap-1">
                                        <TrendingUp size={16} /> +12% this month
                                    </div>
                                </div>
                            </div>
                            {/* Line Chart Representation */}
                            <div className="relative w-full h-[200px] mt-4">
                                {/* Grid Lines */}
                                <div className="absolute inset-0 flex flex-col justify-between text-xs text-gray-600">
                                    <div className="border-b border-dashed border-gray-700 w-full h-0"></div>
                                    <div className="border-b border-dashed border-gray-700 w-full h-0"></div>
                                    <div className="border-b border-dashed border-gray-700 w-full h-0"></div>
                                    <div className="border-b border-dashed border-gray-700 w-full h-0"></div>
                                </div>
                                {/* Limit Line */}
                                <div className="absolute top-[10%] w-full border-t border-amber-500 border-dotted opacity-50">
                                    <span className="text-[10px] text-amber-500 absolute right-0 -top-4">Limit</span>
                                </div>
                                {/* Area Chart SVG */}
                                <svg className="absolute inset-0 w-full h-full" preserveAspectRatio="none" viewBox="0 0 100 100">
                                    <defs>
                                        <linearGradient id="areaGradient" x1="0" x2="0" y1="0" y2="1">
                                            <stop offset="0%" stopColor="#3b82f6" stopOpacity="0.3"></stop>
                                            <stop offset="100%" stopColor="#3b82f6" stopOpacity="0"></stop>
                                        </linearGradient>
                                    </defs>
                                    <path d="M0,80 Q20,75 30,60 T60,40 T80,30 T100,15 L100,100 L0,100 Z" fill="url(#areaGradient)"></path>
                                    <path d="M0,80 Q20,75 30,60 T60,40 T80,30 T100,15" fill="none" stroke="#3b82f6" strokeWidth="2"></path>
                                    {/* Points */}
                                    <circle cx="100" cy="15" fill="#3b82f6" r="3" stroke="#fff" strokeWidth="1.5"></circle>
                                </svg>
                            </div>
                        </div>
                    </section>

                    {/* Right Panel: Feature Contribution (XAI) */}
                    <section className="lg:col-span-3 space-y-6">
                        <div className="bg-white dark:bg-gray-900 rounded-xl p-6 border border-gray-200 dark:border-gray-800 shadow-sm h-full">
                            <div className="flex items-center justify-between mb-6">
                                <h3 className="text-lg font-bold text-gray-800 dark:text-white">Why High Risk?</h3>
                                <Info size={16} className="text-gray-400 cursor-help hover:text-gray-600" />
                            </div>
                            <p className="text-xs text-gray-400 mb-6 leading-relaxed">
                                Top contributing factors influencing the predictive model's output for this customer profile.
                            </p>
                            {/* Feature List */}
                            <div className="space-y-5">
                                {/* Feature 1 */}
                                <div className="group">
                                    <div className="flex justify-between text-sm mb-1">
                                        <span className="font-medium text-gray-500 dark:text-gray-300">Missed Payments (Last 3m)</span>
                                        <span className="text-red-500 font-bold">+24 pts</span>
                                    </div>
                                    <div className="w-full bg-gray-100 dark:bg-gray-800 rounded-full h-2">
                                        <div className="bg-red-500 h-2 rounded-full w-[85%] relative">
                                            <div className="absolute right-0 -top-1 w-1 h-4 bg-white opacity-20"></div>
                                        </div>
                                    </div>
                                    <div className="text-[10px] text-gray-400 mt-1">Strongly increases risk score</div>
                                </div>
                                {/* Feature 2 */}
                                <div className="group">
                                    <div className="flex justify-between text-sm mb-1">
                                        <span className="font-medium text-gray-500 dark:text-gray-300">Credit Utilization &gt; 90%</span>
                                        <span className="text-red-500 font-bold">+18 pts</span>
                                    </div>
                                    <div className="w-full bg-gray-100 dark:bg-gray-800 rounded-full h-2">
                                        <div className="bg-red-500 h-2 rounded-full w-[65%] opacity-80"></div>
                                    </div>
                                </div>
                                {/* Feature 3 */}
                                <div className="group">
                                    <div className="flex justify-between text-sm mb-1">
                                        <span className="font-medium text-gray-500 dark:text-gray-300">Recent Hard Inquiries</span>
                                        <span className="text-amber-500 font-bold">+12 pts</span>
                                    </div>
                                    <div className="w-full bg-gray-100 dark:bg-gray-800 rounded-full h-2">
                                        <div className="bg-amber-500 h-2 rounded-full w-[45%]"></div>
                                    </div>
                                </div>
                                {/* Feature 4 */}
                                <div className="group pt-4 border-t border-gray-200 dark:border-gray-800">
                                    <div className="flex justify-between text-sm mb-1">
                                        <span className="font-medium text-gray-500 dark:text-gray-300">Account Age (&gt;4 yrs)</span>
                                        <span className="text-emerald-500 font-bold">-8 pts</span>
                                    </div>
                                    <div className="w-full bg-gray-100 dark:bg-gray-800 rounded-full h-2 flex justify-end">
                                        <div className="bg-emerald-500 h-2 rounded-full w-[30%]"></div>
                                    </div>
                                    <div className="text-[10px] text-gray-400 mt-1 text-right">Reduces risk score</div>
                                </div>
                                {/* Feature 5 */}
                                <div className="group">
                                    <div className="flex justify-between text-sm mb-1">
                                        <span className="font-medium text-gray-500 dark:text-gray-300">Home Ownership</span>
                                        <span className="text-emerald-500 font-bold">-5 pts</span>
                                    </div>
                                    <div className="w-full bg-gray-100 dark:bg-gray-800 rounded-full h-2 flex justify-end">
                                        <div className="bg-emerald-500 h-2 rounded-full w-[20%]"></div>
                                    </div>
                                </div>
                            </div>
                            <div className="mt-8 p-4 rounded-lg bg-blue-500/10 border border-blue-500/20">
                                <div className="flex gap-2">
                                    <Info size={16} className="text-blue-600 dark:text-blue-500" />
                                    <div className="text-xs text-gray-600 dark:text-gray-300">
                                        <span className="font-bold text-gray-900 dark:text-white">Suggestion:</span> Offer a restructured payment plan to reduce monthly burden and utilization.
                                    </div>
                                </div>
                            </div>
                        </div>
                    </section>
                </div>
            </main>

            {/* Sticky Action Footer */}
            <footer className="fixed bottom-0 left-0 lg:left-20 right-0 bg-white dark:bg-gray-900 border-t border-gray-200 dark:border-gray-800 p-4 z-40 shadow-lg">
                <div className="max-w-[1600px] mx-auto flex flex-col md:flex-row items-center justify-between gap-4">
                    <div className="flex items-center gap-2 text-sm text-gray-500 hidden md:flex">
                        <span>Review time: 04:12</span>
                        <span className="mx-2">|</span>
                        <span>Last updated: 10 mins ago</span>
                    </div>
                    <div className="flex items-center gap-3 w-full md:w-auto">
                        <button className="flex-1 md:flex-none px-5 py-2.5 rounded-lg border border-transparent text-gray-600 dark:text-gray-400 hover:bg-gray-100 dark:hover:bg-gray-800 transition-colors font-medium text-sm flex items-center justify-center gap-2">
                            <CheckCircle size={18} />
                            Mark Reviewed
                        </button>
                        <button className="flex-1 md:flex-none px-5 py-2.5 rounded-lg border border-gray-300 dark:border-gray-600 text-gray-700 dark:text-gray-200 hover:border-gray-400 dark:hover:border-gray-500 hover:bg-gray-50 dark:hover:bg-gray-800 transition-all font-medium text-sm flex items-center justify-center gap-2">
                            <UserPlus size={18} />
                            Assign to RM
                        </button>
                        <button className="flex-1 md:flex-none px-6 py-2.5 rounded-lg bg-blue-600 hover:bg-blue-700 text-white shadow-lg shadow-blue-600/30 transition-all font-bold text-sm flex items-center justify-center gap-2">
                            <Send size={18} />
                            Send Offer
                        </button>
                    </div>
                </div>
            </footer>
        </div>
    );
};

export default CustomerRiskDeepDive;
