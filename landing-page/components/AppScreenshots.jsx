'use client';

import { motion } from 'framer-motion';

export default function AppScreenshots() {
    return (
        <section id="app" className="py-24 bg-white overflow-hidden relative">
            {/* Background pattern */}
            <div className="absolute inset-0 bg-[radial-gradient(circle_at_30%_50%,rgba(59,130,246,0.05),transparent_40%)] pointer-events-none"></div>

            <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
                <div className="grid lg:grid-cols-2 gap-16 items-center">

                    <motion.div
                        initial={{ opacity: 0, x: -50 }}
                        whileInView={{ opacity: 1, x: 0 }}
                        viewport={{ once: true }}
                        transition={{ duration: 0.8 }}
                        className="order-2 lg:order-1 relative flex justify-center lg:justify-start"
                    >
                        {/* Decorative blob */}
                        <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[500px] h-[500px] bg-blue-100 rounded-full blur-3xl opacity-50 z-0"></div>

                        {/* Phone Mockup */}
                        <div className="relative z-10 w-[300px] h-[600px] bg-slate-900 rounded-[3rem] border-8 border-slate-900 shadow-2xl overflow-hidden transform hover:scale-[1.02] transition-transform duration-500">
                            <div className="absolute top-0 left-1/2 -translate-x-1/2 w-1/3 h-6 bg-slate-900 rounded-b-2xl z-20"></div>
                            <div className="w-full h-full bg-slate-800 flex flex-col">
                                {/* Header */}
                                <div className="h-16 bg-blue-600 flex items-center justify-center text-white font-bold shadow-md">Dashboard</div>
                                {/* Content */}
                                <div className="flex-1 p-4 space-y-4 overflow-hidden relative">
                                    <div className="h-32 bg-slate-700/50 rounded-xl animate-pulse"></div>
                                    <div className="h-20 bg-slate-700/50 rounded-xl animate-pulse delay-100"></div>
                                    <div className="grid grid-cols-2 gap-4">
                                        <div className="h-24 bg-slate-700/50 rounded-xl animate-pulse delay-200"></div>
                                        <div className="h-24 bg-slate-700/50 rounded-xl animate-pulse delay-300"></div>
                                    </div>
                                    <div className="h-40 bg-slate-700/50 rounded-xl animate-pulse delay-100"></div>

                                    {/* Reflection */}
                                    <div className="absolute top-0 left-0 w-full h-full bg-gradient-to-tr from-white/5 to-transparent pointer-events-none"></div>
                                </div>
                            </div>
                        </div>

                        {/* Floating cards */}
                        <motion.div
                            initial={{ x: -20, opacity: 0 }}
                            whileInView={{ x: 0, opacity: 1 }}
                            transition={{ delay: 0.5 }}
                            className="absolute top-20 -left-4 sm:-left-10 bg-white p-4 rounded-xl shadow-lg border border-slate-100 z-20 animate-bounce delay-1000 hidden sm:block"
                        >
                            <div className="font-bold text-slate-800 text-sm">Tank Level</div>
                            <div className="text-green-500 font-bold text-xl">85%</div>
                        </motion.div>
                        <motion.div
                            initial={{ x: 20, opacity: 0 }}
                            whileInView={{ x: 0, opacity: 1 }}
                            transition={{ delay: 0.7 }}
                            className="absolute bottom-40 -right-4 sm:-right-10 bg-white p-4 rounded-xl shadow-lg border border-slate-100 z-20 animate-bounce delay-500 hidden sm:block"
                        >
                            <div className="font-bold text-slate-800 text-sm">Pump Status</div>
                            <div className="text-blue-500 font-bold text-md uppercase">Running</div>
                        </motion.div>
                    </motion.div>

                    <motion.div
                        initial={{ opacity: 0, x: 50 }}
                        whileInView={{ opacity: 1, x: 0 }}
                        viewport={{ once: true }}
                        transition={{ duration: 0.8 }}
                        className="order-1 lg:order-2 text-center lg:text-left"
                    >
                        <h2 className="text-blue-600 font-semibold tracking-wide uppercase text-sm mb-2">Mobile App</h2>
                        <h3 className="font-heading text-3xl md:text-5xl font-bold text-slate-900 mb-6">
                            Control Your Water <br />From Anywhere
                        </h3>
                        <p className="text-lg text-slate-600 mb-8 leading-relaxed">
                            The AquaSmart app gives you complete control over your water system. Monitor levels, set schedules, and get real-time alerts right on your phone.
                        </p>

                        <ul className="space-y-6 text-left max-w-md mx-auto lg:mx-0">
                            {[
                                { title: 'Real-time Dashboard', desc: 'See live water levels in your tank and sump.' },
                                { title: 'Smart Scheduling', desc: 'Automate pump timings to suit your needs.' },
                                { title: 'Instant Alerts', desc: 'Get notified for low water, overflow, or power issues.' },
                                { title: 'Usage History', desc: 'Track your water consumption patterns over time.' },
                            ].map((item, i) => (
                                <li key={i} className="flex gap-4">
                                    <div className="w-6 h-6 rounded-full bg-blue-100 text-blue-600 flex items-center justify-center flex-shrink-0 mt-1">
                                        <svg className="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M5 13l4 4L19 7" /></svg>
                                    </div>
                                    <div>
                                        <h4 className="font-bold text-slate-900">{item.title}</h4>
                                        <p className="text-slate-600 text-sm">{item.desc}</p>
                                    </div>
                                </li>
                            ))}
                        </ul>

                        <div className="mt-10 flex flex-col sm:flex-row gap-4 justify-center lg:justify-start">
                            <button className="bg-slate-900 text-white px-6 py-3 rounded-xl flex items-center justify-center gap-3 hover:bg-slate-800 transition-colors shadow-lg hover:shadow-xl hover:-translate-y-1">
                                {/* Apple Icon */}
                                <svg className="h-6 w-6 fill-current" viewBox="0 0 24 24"><path d="M18.71 19.5c-.83 1.24-1.71 2.45-3.05 2.47-1.34.03-1.77-.79-3.29-.79-1.53 0-2 .77-3.27.82-1.31.05-2.3-1.23-3.14-2.47-2.93-4.24-2.42-10.43 1.34-12.06 1.76-.78 3.52-.2 4.49.2 1.05.41 2.41.38 3.58-.15 1.58-.73 2.76-1.55 3.12-1.63-.67 3.39 2.5 5.56 2.5 5.59-.03.02-1.95 2.72-2.3 3.65-.67 1.85-.24 3.7.83 4.96.16.19.3.38.41.59zM13 3.5c.97-.83 1.63-2 1.45-3.15-1.44.17-2.93 1.15-3.56 2.22-.55 1.05-.9 2.18-.54 3.25 1.52.27 2.11-1.49 2.65-2.32z" /></svg>
                                <div className="text-left">
                                    <div className="text-[10px] leading-none text-slate-400">Download on the</div>
                                    <div className="text-sm font-bold leading-none">App Store</div>
                                </div>
                            </button>
                            <button className="bg-slate-900 text-white px-6 py-3 rounded-xl flex items-center justify-center gap-3 hover:bg-slate-800 transition-colors shadow-lg hover:shadow-xl hover:-translate-y-1">
                                {/* Play Store Icon */}
                                <svg className="h-6 w-6 fill-current" viewBox="0 0 24 24"><path d="M3,20.5V3.5C3,2.91,3.34,2.39,3.84,2.15L13.79,12L3.84,21.85C3.34,21.6,3,21.09,3,20.5M19.16,12L13.79,12L4.04,2.25L19.16,12zM19.16,12L4.04,21.75L13.79,12zM5.54,2.25L5.54,2.25L5.54,21.75L5.54,21.75L5.54,2.25z" /></svg>
                                <div className="text-left">
                                    <div className="text-[10px] leading-none text-slate-400">GET IT ON</div>
                                    <div className="text-sm font-bold leading-none">Google Play</div>
                                </div>
                            </button>
                        </div>
                    </motion.div>

                </div>
            </div>
        </section>
    );
}
