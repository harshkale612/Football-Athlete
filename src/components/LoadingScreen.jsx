import React, { useEffect, useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { FiZap } from 'react-icons/fi';

/**
 * LoadingScreen - Premium loading experience
 * Shows animated logo, progress bar, and smooth fade out
 */
function LoadingScreen({ onComplete, duration = 2000 }) {
    const [progress, setProgress] = useState(0);
    const [isComplete, setIsComplete] = useState(false);

    useEffect(() => {
        // Simulate loading progress
        const interval = setInterval(() => {
            setProgress((prev) => {
                if (prev >= 100) {
                    clearInterval(interval);
                    return 100;
                }
                return prev + Math.random() * 15;
            });
        }, duration / 20);

        return () => clearInterval(interval);
    }, [duration]);

    // Handle completion when progress reaches 100%
    useEffect(() => {
        if (progress >= 100 && !isComplete) {
            // Call onComplete in next tick to avoid render phase updates
            const timeoutId = setTimeout(() => {
                onComplete?.();
                // Then trigger fade out animation
                setTimeout(() => {
                    setIsComplete(true);
                }, 300);
            }, 0);
            
            return () => clearTimeout(timeoutId);
        }
    }, [progress, isComplete, onComplete]);

    return (
        <AnimatePresence>
            {!isComplete && (
                <motion.div
                    initial={{ opacity: 1 }}
                    exit={{ opacity: 0 }}
                    transition={{ duration: 0.6, ease: 'easeInOut' }}
                    className="fixed inset-0 z-50 flex items-center justify-center bg-bg"
                >
                    {/* Animated background */}
                    <div className="absolute inset-0 overflow-hidden">
                        <motion.div
                            className="absolute top-1/4 left-1/4 w-96 h-96 rounded-full blur-3xl opacity-20"
                            style={{ background: 'radial-gradient(circle, rgb(0, 255, 163), transparent)' }}
                            animate={{
                                scale: [1, 1.3, 1],
                                opacity: [0.1, 0.3, 0.1],
                            }}
                            transition={{ duration: 3, repeat: Infinity }}
                        />
                        <motion.div
                            className="absolute bottom-1/4 right-1/4 w-96 h-96 rounded-full blur-3xl opacity-20"
                            style={{ background: 'radial-gradient(circle, rgb(0, 210, 255), transparent)' }}
                            animate={{
                                scale: [1, 1.4, 1],
                                opacity: [0.1, 0.3, 0.1],
                            }}
                            transition={{ duration: 4, repeat: Infinity }}
                        />
                    </div>

                    {/* Content */}
                    <div className="relative z-10 flex flex-col items-center gap-8">
                        {/* Animated Logo */}
                        <motion.div
                            initial={{ scale: 0, rotate: -180 }}
                            animate={{ scale: 1, rotate: 0 }}
                            transition={{
                                duration: 0.8,
                                ease: [0.22, 1, 0.36, 1],
                            }}
                            className="relative"
                        >
                            {/* Glow effect */}
                            <motion.div
                                className="absolute inset-0 rounded-3xl blur-2xl"
                                style={{
                                    background: 'linear-gradient(135deg, rgb(0, 255, 163), rgb(0, 210, 255))',
                                }}
                                animate={{
                                    opacity: [0.3, 0.6, 0.3],
                                    scale: [1, 1.1, 1],
                                }}
                                transition={{ duration: 2, repeat: Infinity }}
                            />

                            {/* Logo */}
                            <div
                                className="relative flex h-24 w-24 items-center justify-center rounded-3xl text-4xl font-bold text-bg shadow-glow-lg"
                                style={{
                                    background: 'linear-gradient(135deg, rgb(0, 255, 163), rgb(0, 210, 255))',
                                }}
                            >
                                <motion.div
                                    animate={{ rotate: [0, 360] }}
                                    transition={{ duration: 20, repeat: Infinity, ease: 'linear' }}
                                >
                                    <FiZap className="w-12 h-12" />
                                </motion.div>
                            </div>
                        </motion.div>

                        {/* Loading text */}
                        <motion.div
                            initial={{ opacity: 0, y: 20 }}
                            animate={{ opacity: 1, y: 0 }}
                            transition={{ delay: 0.3, duration: 0.6 }}
                            className="text-center"
                        >
                            <h2 className="text-2xl font-bold gradient-text-animated mb-2">
                                Loading Experience
                            </h2>
                            <p className="text-sm text-text-muted">
                                Preparing your portfolio...
                            </p>
                        </motion.div>

                        {/* Progress bar */}
                        <motion.div
                            initial={{ opacity: 0, scale: 0.8 }}
                            animate={{ opacity: 1, scale: 1 }}
                            transition={{ delay: 0.5, duration: 0.6 }}
                            className="w-64"
                        >
                            {/* Progress container */}
                            <div className="relative h-2 rounded-full overflow-hidden glass-pill">
                                {/* Progress fill */}
                                <motion.div
                                    className="absolute inset-y-0 left-0 rounded-full"
                                    style={{
                                        background: 'linear-gradient(90deg, rgb(0, 255, 163), rgb(0, 210, 255))',
                                        boxShadow: '0 0 20px rgba(0, 255, 163, 0.5)',
                                        width: `${Math.min(progress, 100)}%`,
                                    }}
                                    initial={{ width: '0%' }}
                                    transition={{ duration: 0.3 }}
                                />
                            </div>

                            {/* Percentage */}
                            <motion.p
                                className="mt-3 text-center text-sm font-semibold text-primary"
                                initial={{ opacity: 0 }}
                                animate={{ opacity: 1 }}
                                transition={{ delay: 0.7 }}
                            >
                                {Math.round(Math.min(progress, 100))}%
                            </motion.p>
                        </motion.div>
                    </div>
                </motion.div>
            )}
        </AnimatePresence>
    );
}

export default LoadingScreen;
