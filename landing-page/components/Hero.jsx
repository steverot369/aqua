'use client';

import { ArrowRight, Play } from 'lucide-react';
import { motion } from 'framer-motion';

export default function Hero() {
    return (
        <section className="relative overflow-hidden bg-gradient-to-b from-blue-50 via-white to-white pt-24 pb-20 lg:pt-32 lg:pb-32">
            {/* Background Decorative Elements */}
            <div className="absolute top-0 left-0 w-full h-full overflow-hidden z-0 pointer-events-none">
                <div className="absolute -top-1/2 -right-1/2 w-[600px] h-[600px] lg:w-[1000px] lg:h-[1000px] rounded-full bg-blue-100/50 blur-3xl animate-pulse" />
                <div className="absolute top-0 left-0 w-[400px] h-[400px] lg:w-[500px] lg:h-[500px] rounded-full bg-cyan-100/30 blur-3xl" />
            </div>

            <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
                <div className="grid lg:grid-cols-2 gap-12 lg:gap-8 items-center">
                    {/* Text Content */}
                    <motion.div
                        initial={{ opacity: 0, x: -50 }}
                        animate={{ opacity: 1, x: 0 }}
                        transition={{ duration: 0.8 }}
                        className="space-y-6 lg:space-y-8 text-center lg:text-left"
                    >
                        <h1 className="font-heading text-4xl sm:text-5xl lg:text-7xl font-bold leading-tight text-slate-900">
                            Smart Water <br />
                            <span className="text-transparent bg-clip-text bg-gradient-to-r from-blue-600 to-cyan-500">
                                Management
                            </span>
                        </h1>
                        <p className="text-base sm:text-lg lg:text-xl text-slate-600 max-w-lg mx-auto lg:mx-0 leading-relaxed">
                            Automatic Water Pump Controller Using IoT.
                            Never worry about overflow or empty tanks again.
                            Save water, electricity, and time with AquaSmart.
                        </p>

                        <div className="flex flex-col sm:flex-row gap-4 justify-center lg:justify-start">
                            <button className="flex items-center justify-center gap-2 bg-blue-600 text-white px-8 py-4 rounded-full font-semibold text-lg hover:bg-blue-700 transition-all shadow-lg hover:shadow-xl hover:-translate-y-1 active:scale-95">
                                Buy Now
                                <ArrowRight className="h-5 w-5" />
                            </button>
                            <button className="flex items-center justify-center gap-2 bg-white text-slate-700 px-8 py-4 rounded-full font-semibold text-lg hover:bg-slate-50 transition-all shadow-md hover:shadow-lg border border-slate-200 active:scale-95">
                                <Play className="h-5 w-5 fill-current" />
                                Watch Demo
                            </button>
                        </div>

                        <motion.div
                            initial={{ opacity: 0 }}
                            animate={{ opacity: 1 }}
                            transition={{ delay: 0.5, duration: 0.5 }}
                            className="pt-4 flex flex-wrap justify-center lg:justify-start gap-4 text-sm text-slate-500 font-medium"
                        >
                            <span className="flex items-center gap-1 bg-white/50 px-3 py-1 rounded-full border border-slate-100">
                                <svg className="w-5 h-5 text-green-500" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M5 13l4 4L19 7" /></svg>
                                Easy Installation
                            </span>
                            <span className="flex items-center gap-1 bg-white/50 px-3 py-1 rounded-full border border-slate-100">
                                <svg className="w-5 h-5 text-green-500" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M5 13l4 4L19 7" /></svg>
                                1 Year Warranty
                            </span>
                        </motion.div>
                    </motion.div>

                    {/* Hero Image/Video Placeholder */}
                    <motion.div
                        initial={{ opacity: 0, scale: 0.8 }}
                        animate={{ opacity: 1, scale: 1 }}
                        transition={{ duration: 0.8 }}
                        className="relative"
                    >
                        <div className="relative rounded-2xl overflow-hidden shadow-2xl border-4 border-white transform hover:scale-[1.02] transition-transform duration-500">
                            {/* Placeholder for Product Image/Video. */}
                            <div className="aspect-video bg-gradient-to-br from-slate-800 to-slate-900 flex items-center justify-center group cursor-pointer">
                                <div className="absolute inset-0 bg-[url('https://images.unsplash.com/photo-1581092921461-eab6245b0a62?ixlib=rb-4.0.3&auto=format&fit=crop&w=1000&q=80')] bg-cover bg-center opacity-40 group-hover:opacity-30 transition-opacity"></div>
                                <div className="bg-white/10 backdrop-blur-sm p-4 rounded-full border border-white/20 group-hover:scale-110 transition-transform">
                                    <Play className="h-12 w-12 text-white fill-current" />
                                </div>
                            </div>
                        </div>
                        {/* Floating Elements */}
                        <div className="hidden sm:block absolute -right-4 -bottom-4 lg:-right-8 lg:-bottom-8 bg-white p-4 rounded-xl shadow-xl border border-slate-100 animate-bounce delay-700">
                            <div className="flex items-center gap-3">
                                <div className="h-3 w-3 rounded-full bg-green-500 animate-pulse"></div>
                                <span className="font-semibold text-slate-700 text-sm lg:text-base">System Active</span>
                            </div>
                        </div>
                    </motion.div>
                </div>
            </div>
        </section>
    );
}
