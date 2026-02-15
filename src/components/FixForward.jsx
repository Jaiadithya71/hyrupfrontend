import React from 'react';

const FixForward = () => {
    return (
        <section className="relative z-10 py-20 md:py-32 px-4 md:px-8 bg-accent/5 border-y border-accent/20">
            <div className="max-w-5xl mx-auto">
                <div className="text-center mb-12">
                    <div className="inline-block mb-6 px-4 py-2 bg-accent/20 border border-accent/40 rounded-[4px]">
                        <span className="system-text-sm text-accent uppercase tracking-widest font-bold">HYRUP PRESENTS</span>
                    </div>
                    <h2 className="headline-lg mb-6"><span className="text-accent">FIX FORWARD</span> Challenge</h2>
                    <p className="text-lg md:text-xl text-foreground/70 max-w-3xl mx-auto leading-relaxed mb-8">
                        Healthcare's broken? Fix it. Education system outdated? Rebuild it. Climate crisis? Solve it. See something broken in your world? Don't just complain — fix it and pass it forward.
                    </p>
                </div>
                <div className="grid md:grid-cols-2 gap-8">
                    <div className="bg-background border border-foreground/20 p-8 rounded-[4px]">
                        <h3 className="headline-md mb-4">The Meaning Behind FixForward</h3>
                        <p className="system-text opacity-70 leading-relaxed mb-4">There's a saying — when someone helps you, you don't just thank them. You help someone else in need. The cycle continues.</p>
                        <p className="system-text opacity-70 leading-relaxed mb-4">FixForward is built on the same idea. You see something broken in society? Fix it. Not just for yourself, but for the next generation. Forward the fix.</p>
                        <p className="system-text opacity-70 leading-relaxed mb-6">We're looking for problem-solvers who see issues in their daily lives and have the courage to create solutions that ripple forward.</p>
                        <ul className="space-y-3">
                            <li className="flex items-start gap-3"><span className="text-accent mt-1">→</span><span className="system-text opacity-70">Build tech that actually matters</span></li>
                            <li className="flex items-start gap-3"><span className="text-accent mt-1">→</span><span className="system-text opacity-70">Vibe with industry mentors who've been there</span></li>
                            <li className="flex items-start gap-3"><span className="text-accent mt-1">→</span><span className="system-text opacity-70">Win cash + flex your project everywhere</span></li>
                            <li className="flex items-start gap-3"><span className="text-accent mt-1">→</span><span className="system-text opacity-70">Network with builders, not just coders</span></li>
                        </ul>
                    </div>
                    <div className="bg-background border border-foreground/20 p-8 rounded-[4px]">
                        <h3 className="headline-md mb-4">Why Join?</h3>
                        <p className="system-text opacity-70 leading-relaxed mb-6">Stop building todo apps. Start solving actual problems. Your skills deserve a better stage. This is where your code stops being homework and starts being a portfolio piece recruiters actually want to see.</p>
                        <div className="space-y-4 mb-8">
                            <div className="flex items-center gap-4">
                                <div className="w-16 h-16 bg-accent/10 border border-accent/30 flex items-center justify-center rounded-[4px]">
                                    <svg className="w-8 h-8 text-accent" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth="2">
                                        <path strokeLinecap="round" strokeLinejoin="round" d="M8 7V3m8 4V3m-9 8h10M5 21h14a2 2 0 002-2V7a2 2 0 00-2-2H5a2 2 0 00-2 2v12a2 2 0 002 2z"></path>
                                    </svg>
                                </div>
                                <div>
                                    <div className="font-bold mb-1">Registration Closes</div>
                                    <div className="system-text-sm opacity-60">Last Date: 25th February</div>
                                </div>
                            </div>
                            <div className="flex items-center gap-4">
                                <div className="w-16 h-16 bg-accent/10 border border-accent/30 flex items-center justify-center rounded-[4px]">
                                    <span className="headline-md text-accent">₹3L</span>
                                </div>
                                <div>
                                    <div className="font-bold mb-1">Prize Pool</div>
                                    <div className="system-text-sm opacity-60">Cash, awards, jobs & internships</div>
                                </div>
                            </div>
                        </div>
                        <a href="https://fixforward.hyrup.in/" target="_blank" rel="noopener noreferrer" className="btn btn-primary w-full text-center py-3 rounded-[4px]">REGISTER FOR FIX FORWARD →</a>
                    </div>
                </div>
            </div>
        </section>
    );
};

export default FixForward;
