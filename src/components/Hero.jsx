import React from 'react';
import { motion } from 'framer-motion';
import GeometricBackground from './GeometricBackground';

const Hero = () => {
    return (
        <section className="relative z-10 pt-32 md:pt-40 pb-20 md:pb-32 px-4 md:px-8">
            <div className="max-w-6xl mx-auto text-center">
                <motion.div
                    initial={{ opacity: 0, y: 20 }}
                    animate={{ opacity: 1, y: 0 }}
                    transition={{ duration: 0.5 }}
                    className="inline-block mb-6 px-4 py-2 bg-accent/10 border border-accent/30 rounded-[4px]"
                >
                    <span className="system-text-sm text-accent uppercase tracking-widest">🎓 Free for Students</span>
                </motion.div>

                <motion.h1
                    initial={{ opacity: 0, y: 20 }}
                    animate={{ opacity: 1, y: 0 }}
                    transition={{ duration: 0.5, delay: 0.1 }}
                    className="headline-xl mb-6 leading-tight"
                >
                    Get Hired For Your <span className="text-accent">Skills</span>,<br />Not Your Degree
                </motion.h1>

                <motion.p
                    initial={{ opacity: 0, y: 20 }}
                    animate={{ opacity: 1, y: 0 }}
                    transition={{ duration: 0.5, delay: 0.2 }}
                    className="text-lg md:text-2xl text-foreground/70 max-w-3xl mx-auto mb-12 leading-relaxed"
                >
                    The student career launchpad where your abilities matter more than your college name. Connect with mentors, build real skills, and land opportunities that actually fit you.
                </motion.p>

                <motion.div
                    initial={{ opacity: 0, y: 20 }}
                    animate={{ opacity: 1, y: 0 }}
                    transition={{ duration: 0.5, delay: 0.3 }}
                    className="flex flex-col sm:flex-row items-center justify-center gap-4 mb-16"
                >
                    <a href="https://students.hyrup.in/" target="_blank" rel="noopener noreferrer" className="btn btn-primary px-8 py-4 text-base w-full sm:w-auto rounded-[4px]">GET STARTED FREE →</a>
                    <a href="#features" className="btn btn-secondary px-8 py-4 text-base w-full sm:w-auto rounded-[4px]">EXPLORE FEATURES</a>
                </motion.div>

                <motion.div
                    initial={{ opacity: 0 }}
                    animate={{ opacity: 1 }}
                    transition={{ duration: 1, delay: 0.5 }}
                    className="grid grid-cols-2 md:grid-cols-4 gap-4 max-w-4xl mx-auto"
                >
                    <div className="bg-foreground/5 border border-foreground/10 p-6 rounded-[4px]">
                        <div className="headline-lg text-accent mb-2">3,154+</div>
                        <div className="system-text-sm opacity-60">Students Connected</div>
                    </div>
                    <div className="bg-foreground/5 border border-foreground/10 p-6 rounded-[4px]">
                        <div className="headline-lg text-accent mb-2">500+</div>
                        <div className="system-text-sm opacity-60">Partner Companies</div>
                    </div>
                    <div className="bg-foreground/5 border border-foreground/10 p-6 rounded-[4px]">
                        <div className="headline-lg text-accent mb-2">2K+</div>
                        <div className="system-text-sm opacity-60">Active Jobs</div>
                    </div>
                    <div className="bg-foreground/5 border border-foreground/10 p-6 rounded-[4px]">
                        <div className="headline-lg text-accent mb-2">100%</div>
                        <div className="system-text-sm opacity-60">Free Forever</div>
                    </div>
                </motion.div>
            </div>
        </section>
    );
};

export default Hero;
