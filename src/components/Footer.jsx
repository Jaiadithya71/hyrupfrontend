import React from 'react';

const Footer = () => {
    return (
        <>
            <section className="relative z-10 py-20 md:py-32 px-4 md:px-8 bg-foreground/5">
                <div className="max-w-4xl mx-auto text-center">
                    <h2 className="headline-xl mb-6">Ready To Launch Your <span className="text-accent">Career?</span></h2>
                    <p className="text-lg md:text-xl text-foreground/70 max-w-2xl mx-auto mb-12 leading-relaxed">
                        Join 3,154+ students who are getting hired for their skills, not their degrees.
                    </p>
                    <div className="flex flex-col sm:flex-row items-center justify-center gap-4">
                        <a href="https://students.hyrup.in/" target="_blank" rel="noopener noreferrer" className="btn btn-primary px-10 py-4 text-lg w-full sm:w-auto rounded-[4px]">JOIN HYRUP NOW →</a>
                    </div>
                    <p className="system-text-sm opacity-60 mt-6">No credit card required • 100% free forever • 2 min setup</p>
                </div>
            </section>

            <footer className="relative z-10 border-t border-foreground/10 py-12 px-4 md:px-8">
                <div className="max-w-7xl mx-auto">
                    <div className="grid md:grid-cols-4 gap-8 mb-12">
                        <div className="md:col-span-1">
                            <div className="flex items-center gap-2 mb-4">
                                <img alt="HYRUP" loading="lazy" width="100" height="32" decoding="async" className="h-8 w-auto" src="/hyrup-logo.png" />
                                <span className="headline-md">HYRUP</span>
                            </div>
                            <p className="system-text-sm opacity-60 mb-4">Built by students, for students. Get hired for your skills, not your degree.</p>
                            <div className="flex items-center gap-4">
                                <a href="https://www.instagram.com/hyrupofficial?igsh=MW9hcnVwOWFwd3phdA==" target="_blank" rel="noopener noreferrer" className="text-foreground/60 hover:text-[#E1306C] transition-colors" aria-label="Instagram">
                                    <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
                                        <rect x="2" y="2" width="20" height="20" rx="5" ry="5"></rect>
                                        <path d="M16 11.37A4 4 0 1 1 12.63 8 4 4 0 0 1 16 11.37z"></path>
                                        <line x1="17.5" y1="6.5" x2="17.51" y2="6.5"></line>
                                    </svg>
                                </a>
                                <a href="https://www.linkedin.com/company/hyrup.in/" target="_blank" rel="noopener noreferrer" className="text-foreground/60 hover:text-[#0077b5] transition-colors" aria-label="LinkedIn">
                                    <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
                                        <path d="M16 8a6 6 0 0 1 6 6v7h-4v-7a2 2 0 0 0-2-2 2 2 0 0 0-2 2v7h-4v-7a6 6 0 0 1 6-6z"></path>
                                        <rect x="2" y="9" width="4" height="12"></rect>
                                        <circle cx="4" cy="4" r="2"></circle>
                                    </svg>
                                </a>
                            </div>
                        </div>
                        <div>
                            <h4 className="system-text font-bold mb-4 uppercase tracking-wider">Product</h4>
                            <ul className="space-y-2">
                                <li><a href="https://students.hyrup.in/" target="_blank" rel="noopener noreferrer" className="system-text-sm opacity-60 hover:opacity-100 transition-opacity">For Students</a></li>
                                <li><a href="#features" className="system-text-sm opacity-60 hover:opacity-100 transition-opacity">Features</a></li>
                                <li><a href="https://students.hyrup.in/" target="_blank" rel="noopener noreferrer" className="system-text-sm opacity-60 hover:opacity-100 transition-opacity">Find Jobs</a></li>
                                <li><a href="https://students.hyrup.in/" target="_blank" rel="noopener noreferrer" className="system-text-sm opacity-60 hover:opacity-100 transition-opacity">Find Mentors</a></li>
                            </ul>
                        </div>
                        <div>
                            <h4 className="system-text font-bold mb-4 uppercase tracking-wider">Company</h4>
                            <ul className="space-y-2">
                                <li><a href="#" className="system-text-sm opacity-60 hover:opacity-100 transition-opacity">About Us</a></li>
                                <li><a href="https://fixforward.hyrup.in/" target="_blank" rel="noopener noreferrer" className="system-text-sm opacity-60 hover:opacity-100 transition-opacity">Fix Forward</a></li>
                                <li><a href="#" className="system-text-sm opacity-60 hover:opacity-100 transition-opacity">Blog</a></li>
                                <li><a href="#" className="system-text-sm opacity-60 hover:opacity-100 transition-opacity">Careers</a></li>
                            </ul>
                        </div>
                        <div>
                            <h4 className="system-text font-bold mb-4 uppercase tracking-wider">Support</h4>
                            <ul className="space-y-2">
                                <li><a href="mailto:hello@hyrup.in" className="system-text-sm opacity-60 hover:opacity-100 transition-opacity">Contact Us</a></li>
                                <li><a href="#" className="system-text-sm opacity-60 hover:opacity-100 transition-opacity">Help Center</a></li>
                                <li><a href="#" className="system-text-sm opacity-60 hover:opacity-100 transition-opacity">Privacy Policy</a></li>
                                <li><a href="#" className="system-text-sm opacity-60 hover:opacity-100 transition-opacity">Terms of Service</a></li>
                            </ul>
                        </div>
                    </div>
                    <div className="pt-8 border-t border-foreground/10 flex flex-col md:flex-row items-center justify-between gap-4">
                        <div className="system-text-sm opacity-60">© 2026 HYRUP. All rights reserved.</div>
                        <div className="flex items-center gap-4">
                            <a href="/careers" className="system-text-sm opacity-60 hover:opacity-100 transition-opacity">Careers</a>
                            <span className="system-text-sm opacity-60">Made with ❤️ by students, for students.</span>
                            <a href="/admin" className="system-text-sm opacity-30 hover:opacity-50 transition-opacity text-xs">Admin</a>
                        </div>
                    </div>
                </div>
            </footer>
        </>
    );
};

export default Footer;
