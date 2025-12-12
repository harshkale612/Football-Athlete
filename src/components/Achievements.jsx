import React from 'react';
import { motion } from 'framer-motion';
import { FiStar, FiAward, FiTarget } from 'react-icons/fi';
import { FaTrophy } from 'react-icons/fa';
import useInViewAnimate from '../hooks/useInViewAnimate';

const iconMap = {
    trophy: FaTrophy,
    star: FiStar,
    award: FiAward,
    medal: FiTarget,
};

function Achievements({ achievements }) {
    const { ref, inView } = useInViewAnimate();

    if (!achievements || achievements.length === 0) return null;

    return (
        <section
            ref={ref}
            className="relative py-12 lg:py-20 overflow-hidden"
            aria-label="Career Achievements"
        >
            {/* Background decoration */}
            <div className="absolute inset-0 pointer-events-none">
                <div className="absolute top-0 left-1/4 w-96 h-96 bg-primary/5 rounded-full blur-3xl" />
                <div className="absolute bottom-0 right-1/4 w-96 h-96 bg-secondary/5 rounded-full blur-3xl" />
            </div>

            <div className="app-container relative z-10 space-y-8">
                {/* Section Header */}
                <motion.div
                    initial={{ opacity: 0, y: 20 }}
                    animate={inView ? { opacity: 1, y: 0 } : undefined}
                    transition={{ duration: 0.6 }}
                    className="text-center space-y-4"
                >
                    <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full glass-surface border border-white/10 text-xs font-bold uppercase tracking-widest text-primary">
                        <FaTrophy className="w-4 h-4" />
                        <span>Hall of Fame</span>
                    </div>
                    <h2 className="text-3xl md:text-4xl font-black tracking-tight text-text">
                        Career <span className="text-gradient">Achievements</span>
                    </h2>
                </motion.div>

                {/* Achievements Grid */}
                <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
                    {achievements.map((item, index) => {
                        const Icon = iconMap[item.icon] || FiAward;
                        return (
                            <motion.div
                                key={item.id}
                                initial={{ opacity: 0, y: 30 }}
                                animate={inView ? { opacity: 1, y: 0 } : undefined}
                                transition={{ duration: 0.5, delay: index * 0.1 }}
                                className="group relative"
                            >
                                <div className="h-full p-6 rounded-3xl glass-card border border-white/5 hover:border-primary/30 transition-all duration-500 hover:-translate-y-2">
                                    {/* Hover Glow */}
                                    <div className="absolute inset-0 rounded-3xl bg-gradient-to-br from-primary/5 to-secondary/5 opacity-0 group-hover:opacity-100 transition-opacity duration-500" />

                                    <div className="relative z-10 flex flex-col items-center text-center space-y-4">
                                        <div className="w-14 h-14 rounded-2xl bg-bg-elevated flex items-center justify-center shadow-glow-secondary group-hover:shadow-glow-primary transition-all duration-500">
                                            <Icon className="w-7 h-7 text-secondary group-hover:text-primary transition-colors duration-300" />
                                        </div>

                                        <div>
                                            <h3 className="text-lg font-bold text-text group-hover:text-primary transition-colors duration-300">
                                                {item.title}
                                            </h3>
                                            <p className="text-sm text-text-muted mt-1 font-medium">
                                                {item.club}
                                            </p>
                                        </div>

                                        <div className="pt-4 border-t border-white/5 w-full">
                                            <span className="text-xs font-bold uppercase tracking-widest text-text-muted/60 group-hover:text-text-muted transition-colors">
                                                {item.year}
                                            </span>
                                        </div>
                                    </div>
                                </div>
                            </motion.div>
                        );
                    })}
                </div>
            </div>
        </section>
    );
}

export default Achievements;
