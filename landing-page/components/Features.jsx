'use client';

import { Zap, ShieldCheck, Activity, Droplets, Clock, Smartphone, Cloud, Settings } from 'lucide-react';
import { motion } from 'framer-motion';

const features = [
    {
        title: "Auto On/Off Logic",
        description: "Intelligent pump control based on tank levels. Never overflow or run dry again.",
        icon: Zap,
        color: "bg-yellow-100 text-yellow-600",
    },
    {
        title: "Dry Run Protection",
        description: "Automatically cuts off power if the water source is empty to protect your motor.",
        icon: ShieldCheck,
        color: "bg-red-100 text-red-600",
    },
    {
        title: "Water Flow Detection",
        description: "Advanced sensors detect actual water flow, not just motor power.",
        icon: Droplets,
        color: "bg-blue-100 text-blue-600",
    },
    {
        title: "Tank Full Detection",
        description: "Precise sensors ensure the tank is filled to the brim without spilling.",
        icon: Activity,
        color: "bg-green-100 text-green-600",
    },
    {
        title: "Suction Priming Logic",
        description: "Specialized algorithm to handle airlocks and priming issues automatically.",
        icon: Settings,
        color: "bg-purple-100 text-purple-600",
    },
    {
        title: "Smart Scheduling",
        description: "Set timers for automatic filling at specific times of the day, perfect for municipal supply.",
        icon: Clock,
        color: "bg-orange-100 text-orange-600",
    },
    {
        title: "Cloud Monitoring",
        description: "Monitor water levels and pump status from anywhere in the world.",
        icon: Cloud,
        color: "bg-cyan-100 text-cyan-600",
    },
    {
        title: "Low Pressure Operation",
        description: "Designed to work efficiently even with low water pressure systems.",
        icon: Smartphone,
        color: "bg-indigo-100 text-indigo-600",
    },
];

const container = {
    hidden: { opacity: 0 },
    show: {
        opacity: 1,
        transition: {
            staggerChildren: 0.1
        }
    }
};

const item = {
    hidden: { opacity: 0, y: 20 },
    show: { opacity: 1, y: 0 }
};

export default function Features() {
    return (
        <section id="features" className="py-20 lg:py-24 bg-white relative">
            <div className="absolute inset-0 bg-slate-50/50 skew-y-3 transform origin-top-left z-0 h-full w-full pointer-events-none"></div>

            <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
                <div className="text-center max-w-3xl mx-auto mb-16">
                    <motion.div
                        initial={{ opacity: 0, y: 20 }}
                        whileInView={{ opacity: 1, y: 0 }}
                        viewport={{ once: true }}
                        transition={{ duration: 0.5 }}
                    >
                        <h2 className="text-blue-600 font-semibold tracking-wide uppercase text-sm mb-2">Features</h2>
                        <h3 className="font-heading text-3xl md:text-4xl font-bold text-slate-900 mb-4">
                            Everything You Need for <br />
                            <span className="text-blue-600">Smart Water Control</span>
                        </h3>
                        <p className="text-slate-600 text-lg">
                            Built with advanced technology to ensure reliability, safety, and convenience for your home.
                        </p>
                    </motion.div>
                </div>

                <motion.div
                    variants={container}
                    initial="hidden"
                    whileInView="show"
                    viewport={{ once: true }}
                    className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6 lg:gap-8"
                >
                    {features.map((feature, index) => (
                        <motion.div
                            key={index}
                            variants={item}
                            className="group p-6 rounded-2xl border border-slate-100 hover:border-blue-100 bg-white hover:bg-blue-50/10 transition-all duration-300 shadow-sm hover:shadow-xl hover:-translate-y-1 cursor-default"
                        >
                            <div className={`w-14 h-14 rounded-xl ${feature.color} flex items-center justify-center mb-6 group-hover:scale-110 transition-transform duration-300`}>
                                <feature.icon className="h-7 w-7" />
                            </div>
                            <h4 className="font-bold text-xl text-slate-900 mb-3">{feature.title}</h4>
                            <p className="text-slate-600 leading-relaxed text-sm">
                                {feature.description}
                            </p>
                        </motion.div>
                    ))}
                </motion.div>
            </div>
        </section>
    );
}
