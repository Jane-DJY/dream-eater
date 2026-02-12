import React, { useEffect, useState, useImperativeHandle, forwardRef } from 'react';
import styles from './BubblesBackground.module.css';

const BubblesBackground = forwardRef(({ onBurst }, ref) => {
    const [bubbles, setBubbles] = useState([]);
    const [burstingId, setBurstingId] = useState(null);

    useEffect(() => {
        // Generate random bubbles with organic shapes
        const newBubbles = Array.from({ length: 15 }).map((_, i) => {
            // Helper for organic shapes
            const r = (min, max) => Math.floor(Math.random() * (max - min + 1) + min);
            const borderRadius = `${r(40, 60)}% ${r(40, 60)}% ${r(40, 60)}% ${r(40, 60)}% / ${r(40, 60)}% ${r(40, 60)}% ${r(40, 60)}% ${r(40, 60)}%`;

            return {
                id: i,
                size: Math.random() * 60 + 40, // 40px to 100px
                left: Math.random() * 100, // 0% to 100%
                top: Math.random() * 100, // 0% to 100%
                animationDelay: Math.random() * 5 + 's',
                animationDuration: Math.random() * 10 + 10 + 's',
                type: 'transparent', // No more glitter
                borderRadius: borderRadius
            };
        });
        setBubbles(newBubbles);
    }, []);

    useImperativeHandle(ref, () => ({
        triggerBurst: () => {
            // Pick a random visible bubble to burst
            if (bubbles.length > 0) {
                const randomBubble = bubbles[Math.floor(Math.random() * bubbles.length)];
                setBurstingId(randomBubble.id);
                setTimeout(() => {
                    if (onBurst) onBurst();
                    // Remove bubble after burst? or just leave it burst/hidden
                    setBubbles(prev => prev.filter(b => b.id !== randomBubble.id));
                }, 500); // Wait for burst animation
            } else {
                if (onBurst) onBurst();
            }
        }
    }));

    return (
        <div className={styles.bubblesContainer}>
            {bubbles.map((bubble) => (
                <div
                    key={bubble.id}
                    className={`${styles.bubble} ${styles[bubble.type]} ${burstingId === bubble.id ? styles.burst : ''}`}
                    style={{
                        width: `${bubble.size}px`,
                        height: `${bubble.size}px`,
                        left: `${bubble.left}%`,
                        top: `${bubble.top}%`,
                        animationDelay: bubble.animationDelay,
                        animationDuration: bubble.animationDuration,
                        borderRadius: bubble.borderRadius
                    }}
                />
            ))}
        </div>
    );
});

BubblesBackground.displayName = 'BubblesBackground';
export default BubblesBackground;
