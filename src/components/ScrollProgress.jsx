import React from 'react';
import { motion, useScroll, useSpring } from 'framer-motion';

/**
 * ScrollProgress - Visual scroll indicator at top of page
 * Shows smooth progress bar as user scrolls
 */
function ScrollProgress() {
    const { scrollYProgress } = useScroll();

    // Add spring physics for smooth animation
    const scaleX = useSpring(scrollYProgress, {
        stiffness: 100,
        damping: 30,
        restDelta: 0.001
    });

    return (
        <motion.div
            className="fixed top-0 left-0 right-0 z-50 h-1 origin-left"
            style={{
                scaleX,
                background: 'linear-gradient(90deg, rgb(0, 255, 163), rgb(0, 210, 255), rgb(255, 0, 128))',
                boxShadow: '0 0 10px rgba(0, 255, 163, 0.5)',
            }}
        />
    );
}

export default ScrollProgress;
