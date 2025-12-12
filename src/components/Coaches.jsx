import React, { useRef } from 'react';
import { motion, useScroll, useTransform } from 'framer-motion';
import { FiMinimize2 } from 'react-icons/fi';

function Coaches({ coaches }) {
    const containerRef = useRef(null);
    const { scrollYProgress } = useScroll({
        target: containerRef,
        offset: ['start end', 'end start'],
    });

    const y = useTransform(scrollYProgress, [0, 1], [100, -100]);

    if (!coaches || coaches.length === 0) return null;

    return (
        <section ref={containerRef} className="relative py-32 overflow-hidden">
            {/* Background Elements */}
            <div className="absolute top-0 right-0 w-1/2 h-1/2 bg-primary/5 rounded-full blur-[120px] -z-10" />
            <div className="absolute bottom-0 left-0 w-1/2 h-1/2 bg-secondary/5 rounded-full blur-[120px] -z-10" />

            <div className="app-container relative z-10">
                {/* Section Header */}
                <motion.div
                    initial={{ opacity: 0, y: 20 }}
                    whileInView={{ opacity: 1, y: 0 }}
                    viewport={{ once: true }}
                    transition={{ duration: 0.6 }}
                    className="flex flex-col items-center mb-20 text-center"
                >
                    <div className="flex items-center gap-3 mb-4">
                        <span className="h-px w-12 bg-primary/50" />
                        <span className="text-primary font-bold uppercase tracking-widest text-sm">Mentorship</span>
                        <span className="h-px w-12 bg-primary/50" />
                    </div>
                    <h2 className="text-4xl md:text-5xl font-black uppercase tracking-tight mb-6">
                        Coached <span className="text-transparent bg-clip-text bg-gradient-to-r from-primary to-secondary">Under</span>
                    </h2>
                    <p className="text-text-muted max-w-2xl text-center leading-relaxed">
                        Shaped by some of the most visionary minds in modern football.
                    </p>
                </motion.div>

                {/* Coaches Grid */}
                <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
                    {coaches.map((coach, index) => (
                        <motion.div
                            key={coach.id}
                            initial={{ opacity: 0, y: 30 }}
                            whileInView={{ opacity: 1, y: 0 }}
                            viewport={{ once: true }}
                            transition={{ duration: 0.5, delay: index * 0.1 }}
                            className="group relative"
                        >
                            <div className="relative overflow-hidden rounded-3xl bg-bg-elevated/30 border border-white/5 backdrop-blur-sm p-8 h-full transition-all duration-300 hover:border-primary/30 hover:bg-bg-elevated/50 group-hover:shadow-glow-primary hover:-translate-y-2">

                                {/* Coach Image & Info */}
                                <div className="flex items-start gap-4 mb-6">
                                    <div className="relative w-16 h-16 rounded-2xl overflow-hidden border border-white/10 shrink-0">
                                        <img
                                            src={coach.image}
                                            alt={coach.name}
                                            className="w-full h-full object-cover transition-transform duration-500 group-hover:scale-110"
                                        />
                                    </div>
                                    <div>
                                        <h3 className="text-xl font-bold text-text group-hover:text-primary transition-colors">
                                            {coach.name}
                                        </h3>
                                        <p className="text-sm text-text-muted">{coach.role}</p>
                                        <p className="text-xs font-semibold text-secondary uppercase tracking-wider mt-1">
                                            {coach.club} <span className="text-white/20 mx-1">•</span> {coach.years}
                                        </p>
                                    </div>
                                </div>

                                {/* Quote */}
                                <div className="relative">
                                    <FiMinimize2 className="absolute -top-2 -left-2 text-4xl text-white/5 rotate-45" />
                                    <p className="relative z-10 text-sm italic text-text-muted leading-relaxed pl-4 border-l-2 border-primary/30 group-hover:border-primary transition-colors">
                                        "{coach.quote}"
                                    </p>
                                </div>

                                {/* Decorative corner */}
                                <div className="absolute top-0 right-0 p-4 opacity-0 group-hover:opacity-100 transition-opacity duration-300">
                                    <div className="w-2 h-2 rounded-full bg-primary shadow-glow-primary" />
                                </div>
                            </div>
                        </motion.div>
                    ))}
                </div>
            </div>
        </section>
    );
}

export default Coaches;
