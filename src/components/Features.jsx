import React from 'react';

const Features = () => {
    return (
        <section id="features" className="relative z-10 py-20 md:py-32 px-4 md:px-8">
            <div className="max-w-6xl mx-auto">
                <div className="text-center mb-16">
                    <span className="system-text-sm uppercase tracking-[0.2em] opacity-60 mb-4 block">[ PLATFORM FEATURES ]</span>
                    <h2 className="headline-lg mb-6">Everything You Need To <span className="text-accent">Launch Your Career</span></h2>
                </div>
                <div className="grid md:grid-cols-3 gap-6">
                    <div className="bg-foreground/5 border border-foreground/10 p-8 hover:border-accent/30 transition-all duration-300 rounded-[4px]">
                        <div className="w-12 h-12 bg-accent/10 border border-accent/30 flex items-center justify-center mb-6 rounded-[4px]">
                            <span className="text-2xl">🎯</span>
                        </div>
                        <h3 className="headline-md mb-4">Skill-Based Profiles</h3>
                        <p className="system-text opacity-70 leading-relaxed">Showcase what you can actually do, not where you studied. Build a portfolio that proves your worth.</p>
                    </div>
                    <div className="bg-foreground/5 border border-foreground/10 p-8 hover:border-accent/30 transition-all duration-300 rounded-[4px]">
                        <div className="w-12 h-12 bg-accent/10 border border-accent/30 flex items-center justify-center mb-6 rounded-[4px]">
                            <span className="text-2xl">⚡</span>
                        </div>
                        <h3 className="headline-md mb-4">5-Minute Skill Proof</h3>
                        <p className="system-text opacity-70 leading-relaxed">Quick assessments that showcase your abilities to employers. No more endless coding marathons.</p>
                    </div>
                    <div className="bg-foreground/5 border border-foreground/10 p-8 hover:border-accent/30 transition-all duration-300 rounded-[4px]">
                        <div className="w-12 h-12 bg-accent/10 border border-accent/30 flex items-center justify-center mb-6 rounded-[4px]">
                            <span className="text-2xl">🤖</span>
                        </div>
                        <h3 className="headline-md mb-4">Smart Job Matching</h3>
                        <p className="system-text opacity-70 leading-relaxed">AI-powered connections that actually fit your skills and goals. Context, not just keywords.</p>
                    </div>
                    <div className="bg-foreground/5 border border-foreground/10 p-8 hover:border-accent/30 transition-all duration-300 rounded-[4px]">
                        <div className="w-12 h-12 bg-accent/10 border border-accent/30 flex items-center justify-center mb-6 rounded-[4px]">
                            <span className="text-2xl">🎓</span>
                        </div>
                        <h3 className="headline-md mb-4">Mentor-Led Communities</h3>
                        <p className="system-text opacity-70 leading-relaxed">Join exclusive communities led by industry experts. Learn from people who've been there.</p>
                    </div>
                    <div className="bg-foreground/5 border border-foreground/10 p-8 hover:border-accent/30 transition-all duration-300 rounded-[4px]">
                        <div className="w-12 h-12 bg-accent/10 border border-accent/30 flex items-center justify-center mb-6 rounded-[4px]">
                            <span className="text-2xl">🚀</span>
                        </div>
                        <h3 className="headline-md mb-4">Early Access Jobs</h3>
                        <p className="system-text opacity-70 leading-relaxed">See new opportunities before they go public. The early bird advantage, automated.</p>
                    </div>
                    <div className="bg-foreground/5 border border-foreground/10 p-8 hover:border-accent/30 transition-all duration-300 rounded-[4px]">
                        <div className="w-12 h-12 bg-accent/10 border border-accent/30 flex items-center justify-center mb-6 rounded-[4px]">
                            <span className="text-2xl">💬</span>
                        </div>
                        <h3 className="headline-md mb-4">Direct Connections</h3>
                        <p className="system-text opacity-70 leading-relaxed">Skip the cold DMs. Connect directly with recruiters and mentors who want to meet you.</p>
                    </div>
                </div>
            </div>
        </section>
    );
};

export default Features;
