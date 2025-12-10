
import { Droplets, Mail, Phone, MapPin, Facebook, Twitter, Instagram, Linkedin } from 'lucide-react';
import Link from 'next/link';

export default function Footer() {
    return (
        <footer className="bg-slate-900 text-white pt-16 pb-8">
            <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
                <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8 mb-12">
                    {/* Brand Info */}
                    <div className="space-y-4">
                        <div className="flex items-center gap-2">
                            <Droplets className="h-8 w-8 text-blue-400" />
                            <span className="font-bold text-xl text-white">AquaSmart</span>
                        </div>
                        <p className="text-slate-400 text-sm leading-relaxed">
                            Smart water management solutions for modern homes. Save water, electricity, and time with our advanced IoT controllers.
                        </p>
                        <div className="flex space-x-4 pt-2">
                            <a href="#" className="text-slate-400 hover:text-blue-400 transition-colors"><Facebook className="h-5 w-5" /></a>
                            <a href="#" className="text-slate-400 hover:text-blue-400 transition-colors"><Twitter className="h-5 w-5" /></a>
                            <a href="#" className="text-slate-400 hover:text-blue-400 transition-colors"><Instagram className="h-5 w-5" /></a>
                            <a href="#" className="text-slate-400 hover:text-blue-400 transition-colors"><Linkedin className="h-5 w-5" /></a>
                        </div>
                    </div>

                    {/* Quick Links */}
                    <div>
                        <h3 className="font-semibold text-lg mb-4">Quick Links</h3>
                        <ul className="space-y-2">
                            <li><Link href="#" className="text-slate-400 hover:text-white transition-colors">Home</Link></li>
                            <li><Link href="#features" className="text-slate-400 hover:text-white transition-colors">Features</Link></li>
                            <li><Link href="#how-it-works" className="text-slate-400 hover:text-white transition-colors">How It Works</Link></li>
                            <li><Link href="#app" className="text-slate-400 hover:text-white transition-colors">Mobile App</Link></li>
                            <li><Link href="#pricing" className="text-slate-400 hover:text-white transition-colors">Pricing</Link></li>
                        </ul>
                    </div>

                    {/* Support */}
                    <div>
                        <h3 className="font-semibold text-lg mb-4">Support</h3>
                        <ul className="space-y-2">
                            <li><Link href="#support" className="text-slate-400 hover:text-white transition-colors">Help Center</Link></li>
                            <li><Link href="#" className="text-slate-400 hover:text-white transition-colors">Warranty Policy</Link></li>
                            <li><Link href="#" className="text-slate-400 hover:text-white transition-colors">Installation Guide</Link></li>
                            <li><Link href="#" className="text-slate-400 hover:text-white transition-colors">Terms of Service</Link></li>
                            <li><Link href="#" className="text-slate-400 hover:text-white transition-colors">Privacy Policy</Link></li>
                        </ul>
                    </div>

                    {/* Contact */}
                    <div>
                        <h3 className="font-semibold text-lg mb-4">Contact Us</h3>
                        <ul className="space-y-4">
                            <li className="flex items-start gap-3 text-slate-400">
                                <MapPin className="h-5 w-5 text-blue-400 shrink-0 mt-0.5" />
                                <span>123 IoT Innovation Way,<br />Tech Park, Sector 5,<br />Smart City, 560102</span>
                            </li>
                            <li className="flex items-center gap-3 text-slate-400">
                                <Phone className="h-5 w-5 text-blue-400 shrink-0" />
                                <span>+91 98765 43210</span>
                            </li>
                            <li className="flex items-center gap-3 text-slate-400">
                                <Mail className="h-5 w-5 text-blue-400 shrink-0" />
                                <span>support@aquasmart.com</span>
                            </li>
                        </ul>
                    </div>
                </div>

                <div className="border-t border-slate-800 pt-8 text-center text-slate-500 text-sm">
                    © {new Date().getFullYear()} AquaSmart Technologies. All rights reserved.
                </div>
            </div>
        </footer>
    );
}
