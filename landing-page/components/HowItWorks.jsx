'use client';

import { Smartphone, Cloud, Server, Radio } from 'lucide-react';
import { motion } from 'framer-motion';

export default function HowItWorks() {
    const steps = [
        { icon: Radio, name: "Sensors", desc: "Sensors detect water levels", color: "text-blue-500", bg: "bg-blue-600" },
        { icon: Server, name: "Controller", desc: "Controller processes data", color: "text-purple-500", bg: "bg-purple-600" },
        { icon: Cloud, name: "Cloud", desc: "Data sent to cloud", color: "text-cyan-500", bg: "bg-cyan-600" },
        { icon: Smartphone, name: "Mobile App", desc: "Control via App", color: "text-green-500", bg: "bg-green-600" }
    ];

    return (
        <section id="how-it-works" className="py-24 bg-slate-50 relative overflow-hidden">
            {/* Background blobs */}
            <div className="absolute top-0 right-0 w-[500px] h-[500px] rounded-full bg-blue-100/50 blur-3xl opacity-60 pointer-events-none -translate-y-1/2 translate-x-1/2"></div>

            <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
                <div className="text-center max-w-3xl mx-auto mb-20">
                    <motion.div
                        initial={{ opacity: 0, y: 20 }}
                        whileInView={{ opacity: 1, y: 0 }}
                        viewport={{ once: true }}
                        transition={{ duration: 0.5 }}
                    >
                        <h2 className="text-blue-600 font-semibold tracking-wide uppercase text-sm mb-2">How It Works</h2>
                        <h3 className="font-heading text-3xl md:text-4xl font-bold text-slate-900 mb-4">
                            Seamless IoT Integration
                        </h3>
                        <p className="text-slate-600 text-lg">
                            A connected ecosystem that keeps you informed and in control.
                        </p>
                    </motion.div>
                </div>

                <div className="relative">
                    {/* Connecting Line (Desktop) */}
                    <div className="hidden lg:block absolute top-10 left-0 w-full h-0.5 bg-gradient-to-r from-transparent via-blue-200 to-transparent z-0" />

                    <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-12 relative z-10">
                        {steps.map((step, index) => (
                            <motion.div
                                key={index}
                                initial={{ opacity: 0, y: 20 }}
                                whileInView={{ opacity: 1, y: 0 }}
                                viewport={{ once: true }}
                                transition={{ delay: index * 0.2, duration: 0.5 }}
                                className="flex flex-col items-center text-center group"
                            >
                                <div className="w-20 h-20 bg-white rounded-full flex items-center justify-center shadow-lg border-4 border-slate-100 mb-6 group-hover:border-blue-200 transition-colors relative z-10">
                                    <step.icon className={`h-8 w-8 ${step.color}`} />
                                    <div className={`absolute -top-2 -right-2 w-8 h-8 ${step.bg} text-white rounded-full flex items-center justify-center font-bold text-sm shadow-md`}>{index + 1}</div>
                                </div>
                                <h4 className="font-bold text-xl text-slate-900 mb-2">{step.name}</h4>
                                <p className="text-slate-600 text-sm max-w-[200px]">
                                    {step.desc}
                                </p>
                            </motion.div>
                        ))}
                    </div>
                </div>

                {/* Technical Diagram Placeholder */}
                <motion.div
                    initial={{ opacity: 0, scale: 0.95 }}
                    whileInView={{ opacity: 1, scale: 1 }}
                    viewport={{ once: true }}
                    transition={{ delay: 0.4 }}
                    className="mt-20 p-8 bg-white rounded-3xl shadow-xl border border-slate-100 text-center"
                >
                    <h4 className="font-bold text-xl text-slate-900 mb-8">System Architecture</h4>
                    <div className="aspect-[21/9] bg-gradient-to-br from-slate-50 to-slate-100 rounded-xl flex items-center justify-center border-2 border-dashed border-slate-300 relative overflow-hidden group">
                        <div className="absolute inset-0 bg-[linear-gradient(45deg,rgba(255,255,255,0.2)_25%,transparent_25%,transparent_50%,rgba(255,255,255,0.2)_50%,rgba(255,255,255,0.2)_75%,transparent_75%,transparent)] bg-[length:20px_20px] opacity-20"></div>
                        <span className="text-slate-400 font-medium group-hover:scale-105 transition-transform">Detailed Wiring / Logic Diagram Placeholder</span>
                    </div>
                </motion.div>
            </div>
        </section>
    );
}
