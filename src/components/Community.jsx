import React from 'react';

const Community = () => {
    return (
        <section className="relative z-10 py-20 md:py-32 px-4 md:px-8">
            <div className="max-w-5xl mx-auto">
                <div className="text-center mb-16">
                    <span className="system-text-sm uppercase tracking-[0.2em] opacity-60 mb-4 block">[ STUDENT COMMUNITY ]</span>
                    <h2 className="headline-lg mb-6">Join <span className="text-accent">3,154+</span> Students Already On HYRUP</h2>
                    <p className="text-lg text-foreground/70 max-w-2xl mx-auto">Students from colleges across India are already building their future with HYRUP.</p>
                </div>

                <div className="grid md:grid-cols-2 gap-8 mb-12">
                    <div className="bg-foreground/5 border border-foreground/10 p-8 rounded-[4px]">
                        <h3 className="headline-md mb-6">Top Active Colleges</h3>
                        <div className="space-y-4">
                            <div className="relative">
                                <div className="flex items-center justify-between mb-2">
                                    <span className="system-text font-medium">SASTRA University</span>
                                    <span className="system-text-sm text-accent">834 students</span>
                                </div>
                                <div className="w-full h-2 bg-foreground/10 rounded-[2px]">
                                    <div className="h-full bg-accent transition-all duration-500 rounded-[2px]" style={{ width: '100%' }}></div>
                                </div>
                            </div>
                            <div className="relative">
                                <div className="flex items-center justify-between mb-2">
                                    <span className="system-text font-medium">JIT</span>
                                    <span className="system-text-sm text-accent">676 students</span>
                                </div>
                                <div className="w-full h-2 bg-foreground/10 rounded-[2px]">
                                    <div className="h-full bg-accent transition-all duration-500 rounded-[2px]" style={{ width: '81%' }}></div>
                                </div>
                            </div>
                            <div className="relative">
                                <div className="flex items-center justify-between mb-2">
                                    <span className="system-text font-medium">PEC</span>
                                    <span className="system-text-sm text-accent">559 students</span>
                                </div>
                                <div className="w-full h-2 bg-foreground/10 rounded-[2px]">
                                    <div className="h-full bg-accent transition-all duration-500 rounded-[2px]" style={{ width: '67%' }}></div>
                                </div>
                            </div>
                            <div className="relative">
                                <div className="flex items-center justify-between mb-2">
                                    <span className="system-text font-medium">Manipur University</span>
                                    <span className="system-text-sm text-accent">358 students</span>
                                </div>
                                <div className="w-full h-2 bg-foreground/10 rounded-[2px]">
                                    <div className="h-full bg-accent transition-all duration-500 rounded-[2px]" style={{ width: '43%' }}></div>
                                </div>
                            </div>
                        </div>
                    </div>

                    <div className="bg-foreground/5 border border-foreground/10 p-8 rounded-[4px]">
                        <h3 className="headline-md mb-6">Community Growth</h3>
                        <div className="space-y-6">
                            <div>
                                <div className="flex items-baseline gap-2 mb-2">
                                    <span className="headline-lg text-accent">3,154</span>
                                    <span className="system-text text-accent">+12% this month</span>
                                </div>
                                <span className="system-text-sm opacity-60">Total Active Students</span>
                            </div>
                            <div className="h-px bg-foreground/10"></div>
                            <div>
                                <div className="flex items-baseline gap-2 mb-2">
                                    <span className="headline-lg text-accent">4</span>
                                    <span className="system-text text-accent">top colleges</span>
                                </div>
                                <span className="system-text-sm opacity-60">Participating Colleges</span>
                            </div>
                            <div className="h-px bg-foreground/10"></div>
                            <div>
                                <div className="flex items-baseline gap-2 mb-2">
                                    <span className="headline-lg text-accent">500+</span>
                                    <span className="system-text text-accent">hiring now</span>
                                </div>
                                <span className="system-text-sm opacity-60">Partner Companies</span>
                            </div>
                            <div className="h-px bg-foreground/10"></div>
                            <div>
                                <div className="flex items-baseline gap-2 mb-2">
                                    <span className="headline-lg text-accent">100%</span>
                                    <span className="system-text opacity-60">forever free</span>
                                </div>
                                <span className="system-text-sm opacity-60">Free For All Students</span>
                            </div>
                        </div>
                    </div>
                </div>

                <div className="relative overflow-hidden bg-gradient-to-r from-accent/20 via-accent/10 to-accent/20 border border-accent/40 p-8 md:p-12 text-center rounded-[4px]">
                    <div className="relative z-10">
                        <h3 className="headline-lg mb-4">100% Free. Forever.</h3>
                        <p className="text-lg text-foreground/70 max-w-2xl mx-auto mb-6">Join 3,154+ students who are already using HYRUP to build their careers. No hidden fees, no premium plans, no credit card required.</p>
                        <a href="https://students.hyrup.in/" target="_blank" rel="noopener noreferrer" className="btn btn-primary px-8 py-4 text-base inline-block rounded-[4px]">START FOR FREE →</a>
                    </div>
                </div>
            </div>
        </section>
    );
};

export default Community;
