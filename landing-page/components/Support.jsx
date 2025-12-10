'use client';

import { HelpCircle, Mail, MessageSquare } from 'lucide-react';
import { motion } from 'framer-motion';

export default function Support() {
    const faqs = [
        {
            q: "Does it work with any pump?",
            a: "AquaSmart is compatible with most single-phase monoblock pumps up to 2HP. For larger pumps, a contactor may be required."
        },
        {
            q: "Do I need WiFi for it to work?",
            a: "The basic automatic functionality works without WiFi. However, WiFi is needed for the mobile app features and remote monitoring."
        },
        {
            q: "What sensors are used?",
            a: "We use non-contact ultrasonic sensors or stainless steel float sensors depending on your specific tank configuration."
        },
        {
            q: "Is installation difficult?",
            a: "It's designed for easy installation by any certified electrician. A detailed manual and video guide are provided."
        },
    ];

    return (
        <section id="support" className="py-24 bg-white">
            <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
                <div className="text-center max-w-3xl mx-auto mb-20">
                    <motion.div
                        initial={{ opacity: 0, y: 20 }}
                        whileInView={{ opacity: 1, y: 0 }}
                        viewport={{ once: true }}
                        transition={{ duration: 0.5 }}
                    >
                        <h2 className="text-blue-600 font-semibold tracking-wide uppercase text-sm mb-2">Support</h2>
                        <h3 className="font-heading text-3xl md:text-4xl font-bold text-slate-900 mb-4">
                            We're Here to Help
                        </h3>
                        <p className="text-slate-600 text-lg">
                            Got questions? We've got answers.
                        </p>
                    </motion.div>
                </div>

                <div className="grid lg:grid-cols-2 gap-16">
                    {/* FAQs */}
                    <motion.div
                        initial={{ opacity: 0, x: -30 }}
                        whileInView={{ opacity: 1, x: 0 }}
                        viewport={{ once: true }}
                        transition={{ duration: 0.6 }}
                    >
                        <h4 className="font-bold text-2xl text-slate-900 mb-8 flex items-center gap-3">
                            <HelpCircle className="h-6 w-6 text-blue-600" />
                            Frequently Asked Questions
                        </h4>
                        <div className="space-y-6">
                            {faqs.map((faq, i) => (
                                <div key={i} className="border-b border-slate-100 pb-6 last:border-0 group">
                                    <h5 className="font-bold text-slate-900 mb-2 group-hover:text-blue-600 transition-colors">{faq.q}</h5>
                                    <p className="text-slate-600 text-sm leading-relaxed">{faq.a}</p>
                                </div>
                            ))}
                        </div>
                    </motion.div>

                    {/* Contact Form */}
                    <motion.div
                        initial={{ opacity: 0, x: 30 }}
                        whileInView={{ opacity: 1, x: 0 }}
                        viewport={{ once: true }}
                        transition={{ duration: 0.6 }}
                        className="bg-slate-50 p-8 rounded-3xl border border-slate-100 shadow-lg"
                    >
                        <h4 className="font-bold text-2xl text-slate-900 mb-6 flex items-center gap-3">
                            <MessageSquare className="h-6 w-6 text-blue-600" />
                            Get in Touch
                        </h4>
                        <form className="space-y-4">
                            <div>
                                <label className="block text-sm font-medium text-slate-700 mb-1">Name</label>
                                <input type="text" className="w-full px-4 py-3 rounded-xl border border-slate-300 focus:ring-2 focus:ring-blue-500 focus:border-blue-500 bg-white transition-shadow" placeholder="John Doe" />
                            </div>
                            <div>
                                <label className="block text-sm font-medium text-slate-700 mb-1">Email</label>
                                <input type="email" className="w-full px-4 py-3 rounded-xl border border-slate-300 focus:ring-2 focus:ring-blue-500 focus:border-blue-500 bg-white transition-shadow" placeholder="john@example.com" />
                            </div>
                            <div>
                                <label className="block text-sm font-medium text-slate-700 mb-1">Message</label>
                                <textarea rows="4" className="w-full px-4 py-3 rounded-xl border border-slate-300 focus:ring-2 focus:ring-blue-500 focus:border-blue-500 bg-white transition-shadow" placeholder="How can we help you?"></textarea>
                            </div>
                            <button className="w-full bg-blue-600 text-white px-6 py-3 rounded-xl font-bold hover:bg-blue-700 transition-all shadow-md hover:shadow-lg active:scale-95">
                                Send Message
                            </button>
                        </form>
                    </motion.div>
                </div>
            </div>
        </section>
    );
}
