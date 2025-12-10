'use client';

import { Cpu, Wifi, Activity } from 'lucide-react';
import { motion } from 'framer-motion';

export default function Hardware() {
    return (
        <section id="hardware" className="py-24 bg-slate-50 relative">
            <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
                <div className="text-center max-w-3xl mx-auto mb-20">
                    <motion.div
                        initial={{ opacity: 0, y: 20 }}
                        whileInView={{ opacity: 1, y: 0 }}
                        viewport={{ once: true }}
                        transition={{ duration: 0.5 }}
                    >
                        <h2 className="text-blue-600 font-semibold tracking-wide uppercase text-sm mb-2">Hardware</h2>
                        <h3 className="font-heading text-3xl md:text-4xl font-bold text-slate-900 mb-4">
                            Industrial Grade Engineering
                        </h3>
                        <p className="text-slate-600 text-lg">
                            Reliable components designed to withstand harsh environments and provide accurate readings.
                        </p>
                    </motion.div>
                </div>

                <div className="grid lg:grid-cols-2 gap-12 items-center">
                    {/* Main PCB Image Placeholder */}
                    <motion.div
                        initial={{ opacity: 0, scale: 0.9 }}
                        whileInView={{ opacity: 1, scale: 1 }}
                        viewport={{ once: true }}
                        transition={{ duration: 0.6 }}
                        className="relative group order-2 lg:order-1"
                    >
                        <div className="absolute inset-0 bg-blue-100 rounded-3xl transform rotate-3 group-hover:rotate-6 transition-transform"></div>
                        <div className="relative bg-white p-2 rounded-3xl shadow-xl border border-slate-100">
                            <div className="aspect-[4/3] bg-slate-800 rounded-2xl flex items-center justify-center overflow-hidden relative">
                                <div className="absolute inset-0 bg-gradient-to-tr from-slate-900 to-slate-800"></div>
                                <div className="absolute inset-0 grid grid-cols-12 grid-rows-12 gap-1 opacity-10 pointer-events-none">
                                    {[...Array(144)].map((_, i) => (
                                        <div key={i} className="bg-white/20 rounded-full w-0.5 h-0.5"></div>
                                    ))}
                                </div>
                                {/* Placeholder for PCB Image */}
                                <div className="text-center p-8 relative z-10">
                                    <Cpu className="h-16 w-16 text-emerald-400 mx-auto mb-4 animate-pulse" />
                                    <span className="text-slate-300 font-mono text-sm tracking-wider">High-Performance PCB</span>
                                </div>
                            </div>
                        </div>
                    </motion.div>

                    <motion.div
                        initial={{ opacity: 0, x: 30 }}
                        whileInView={{ opacity: 1, x: 0 }}
                        viewport={{ once: true }}
                        transition={{ duration: 0.6 }}
                        className="space-y-8 order-1 lg:order-2"
                    >
                        <div className="flex gap-4 group">
                            <div className="w-12 h-12 rounded-xl bg-blue-100 text-blue-600 flex items-center justify-center flex-shrink-0 group-hover:scale-110 transition-transform">
                                <Cpu className="h-6 w-6" />
                            </div>
                            <div>
                                <h4 className="font-bold text-xl text-slate-900 mb-2">Advanced Microcontroller</h4>
                                <p className="text-slate-600 text-sm leading-relaxed">
                                    Powered by a high-speed processor that ensures instantaneous response to water level changes.
                                </p>
                            </div>
                        </div>

                        <div className="flex gap-4 group">
                            <div className="w-12 h-12 rounded-xl bg-purple-100 text-purple-600 flex items-center justify-center flex-shrink-0 group-hover:scale-110 transition-transform">
                                <Wifi className="h-6 w-6" />
                            </div>
                            <div>
                                <h4 className="font-bold text-xl text-slate-900 mb-2">Built-in WiFi</h4>
                                <p className="text-slate-600 text-sm leading-relaxed">
                                    Seamless connectivity to your home network for continuous data syncing with the cloud.
                                </p>
                            </div>
                        </div>

                        <div className="flex gap-4 group">
                            <div className="w-12 h-12 rounded-xl bg-green-100 text-green-600 flex items-center justify-center flex-shrink-0 group-hover:scale-110 transition-transform">
                                <Activity className="h-6 w-6" />
                            </div>
                            <div>
                                <h4 className="font-bold text-xl text-slate-900 mb-2">Safe & Durable</h4>
                                <p className="text-slate-600 text-sm leading-relaxed">
                                    Encased in IP65 rated enclosure to protect against dust and water splashes. Isolated relays for maximum safety.
                                </p>
                            </div>
                        </div>

                        <button className="mt-8 bg-white border border-slate-200 text-slate-700 px-6 py-3 rounded-lg font-medium hover:bg-slate-50 transition-colors shadow-sm w-full sm:w-auto">
                            View Technical Datasheet
                        </button>
                    </motion.div>
                </div>
            </div>
        </section>
    );
}
