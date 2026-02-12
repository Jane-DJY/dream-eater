"use client";

import { useState, useRef, useEffect } from "react";
import styles from "./MainView.module.css";
import BubblesBackground from "./BubblesBackground";

export default function MainView() {
    const [mode, setMode] = useState("dream"); // 'dream' or 'nightmare'
    const [currentDream, setCurrentDream] = useState(null);
    const [nightmareText, setNightmareText] = useState("");
    const [animationStage, setAnimationStage] = useState("idle"); // idle, chewing, burping, smoke
    const [smokeParticles, setSmokeParticles] = useState([]);

    // New state for dream interaction
    const [dreamCaptured, setDreamCaptured] = useState(false);
    const bubblesRef = useRef(null);

    // Audio refs
    const crunchAudioRef = useRef(null);
    const burpAudioRef = useRef(null);
    const videoRef = useRef(null);

    // Initial video setup & Sound Control
    useEffect(() => {
        if (videoRef.current) {
            videoRef.current.playbackRate = 0.8;
            // Attempt to unmute and play. Note: Browsers may block unmuted autoplay without interaction.
            videoRef.current.volume = 0.6; // Set moderate volume
        }
    }, []);

    // Manage Video State based on Animation
    useEffect(() => {
        if (!videoRef.current) return;

        if (animationStage === 'idle') {
            // Resume sleeping video/sound when idle
            const playPromise = videoRef.current.play();
            if (playPromise !== undefined) {
                playPromise.catch(error => {
                    console.log("Auto-play prevented (user interaction needed first):", error);
                });
            }
        } else {
            // Pause sleeping video/sound when eating/animating
            videoRef.current.pause();
        }
    }, [animationStage]);

    const handleGetDream = async () => {
        // Logic to get a random dream
        const dreams = await import("../data/dreams.json");
        const randomIndex = Math.floor(Math.random() * dreams.default.length);
        setCurrentDream(dreams.default[randomIndex]);

        // Interaction: Wake up slightly or bounce
        if (videoRef.current) {
            videoRef.current.playbackRate = 1.5; // Speed up briefly
            setTimeout(() => { if (videoRef.current) videoRef.current.playbackRate = 0.8; }, 1000);
        }
    };

    const handleDreamClick = () => {
        setMode("dream");
        // Trigger bubble burst animation
        if (bubblesRef.current) {
            bubblesRef.current.triggerBurst();
            // The actual dream text reveal will happen via the onBurst callback
            handleGetDream(); // Fetch the text in background
        } else {
            // Fallback if ref not ready (e.g. if switching modes fast)
            handleGetDream();
            setDreamCaptured(true);
        }
    };

    const handleBurstComplete = () => {
        setDreamCaptured(true);
    };

    // Reset captured state when switching modes or if needed
    useEffect(() => {
        if (mode === 'nightmare') {
            setDreamCaptured(false);
            setCurrentDream(null);
        }
    }, [mode]);

    const handleEatNightmare = () => {
        if (!nightmareText.trim()) return;

        // Start Animation Sequence
        setAnimationStage("chewing");

        // Play Crunch Sound
        if (crunchAudioRef.current) {
            crunchAudioRef.current.currentTime = 0;
            // crunchAudioRef.current.loop = true; 
            try {
                crunchAudioRef.current.play().catch(e => console.log("Audio play failed:", e));
            } catch (e) {
                console.error("Audio error", e);
            }
        }

        // Timer for chewing duration
        setTimeout(() => {
            // Stop Crunch
            if (crunchAudioRef.current) {
                crunchAudioRef.current.pause();
                crunchAudioRef.current.currentTime = 0;
            }

            // Start Burp
            setAnimationStage("burping");
            if (burpAudioRef.current) {
                burpAudioRef.current.currentTime = 0;
                burpAudioRef.current.play().catch(e => console.log("Audio play failed:", e));
            }

            // Transition to Smoke after burp
            setTimeout(() => {
                setAnimationStage("smoke");
                generateSmoke();

                // Final cleanup and reset
                setTimeout(() => {
                    setAnimationStage("idle");
                    setNightmareText("");
                    setSmokeParticles([]);
                }, 2000); // Smoke duration
            }, 1000); // Burp duration

        }, 3000); // Chewing duration
    };

    const generateSmoke = () => {
        const particles = [];
        for (let i = 0; i < 20; i++) {
            particles.push({
                id: i,
                x: Math.random() * 100 + "%",
                y: Math.random() * 100 + "%",
                color: `hsl(${Math.random() * 360}, 70%, 60%)`, // Colorful smoke
                tx: (Math.random() - 0.5) * 200 + "px",
                ty: (Math.random() - 0.5) * 200 + "px",
                delay: Math.random() * 0.5 + "s"
            });
        }
        setSmokeParticles(particles);
    };

    return (
        <div className={styles.container}>
            {/* Audio Elements - Hidden */}
            <audio ref={crunchAudioRef} src="/assets/crunch.mp3" loop />
            <audio ref={burpAudioRef} src="/assets/burp.mp3" />

            {/* Background Bubbles - Full Screen */}
            {mode === "dream" && !dreamCaptured && (
                <BubblesBackground ref={bubblesRef} onBurst={handleBurstComplete} />
            )}

            {/* Animation Overlay */}
            {animationStage !== "idle" && (
                <div className={styles.animationOverlay}>
                    {(animationStage === "chewing" || animationStage === "burping") && (
                        <div className={styles.mouthContainer}>
                            <img
                                src="/assets/mouth.png"
                                alt="Monster Mouth"
                                className={`${styles.mouthImage} ${animationStage === "chewing" ? styles.chewing : styles.burping}`}
                            />
                        </div>
                    )}

                    {animationStage === "smoke" && (
                        <div className={styles.smokeContainer}>
                            {smokeParticles.map((p) => (
                                <div
                                    key={p.id}
                                    className={styles.smokeParticle}
                                    style={{
                                        left: p.x,
                                        top: p.y,
                                        backgroundColor: p.color,
                                        boxShadow: `0 0 30px 10px ${p.color}`,
                                        width: '50px',
                                        height: '50px',
                                        '--tx': p.tx,
                                        '--ty': p.ty,
                                        animationDelay: p.delay
                                    }}
                                />
                            ))}
                        </div>
                    )}
                </div>
            )}

            <header className={styles.header}>
                <div className={styles.talismanContainer}>
                    <video
                        ref={videoRef}
                        src="/assets/Sleeping.mp4"
                        autoPlay
                        loop
                        // Muted removed to enable sound
                        playsInline
                        className={`${styles.characterVideo} ${animationStage !== 'idle' ? styles.hidden : ''}`}
                    />
                </div>
                <h1 className="animate-float">食梦貘</h1>
            </header>

            <main
                className={mode === 'dream' && !dreamCaptured ? '' : 'glass-panel'}
                style={{
                    padding: "2rem",
                    minHeight: "200px", // Reduced min-height to fit better
                    width: "100%",
                    maxWidth: "500px",
                    display: "flex",
                    flexDirection: "column",
                    justifyContent: "center",
                    alignItems: "center",
                    position: "relative",
                    zIndex: 1,
                    backdropFilter: mode === 'dream' && !dreamCaptured ? 'none' : "blur(20px)",
                    background: mode === 'dream' && !dreamCaptured ? 'transparent' : undefined,
                    border: mode === 'dream' && !dreamCaptured ? 'none' : undefined,
                    boxShadow: mode === 'dream' && !dreamCaptured ? 'none' : undefined,
                    transition: 'all 0.5s ease',
                    marginTop: "2rem", // Space from header
                    marginBottom: "auto" // Push buttons to bottom
                }}
            >
                {mode === "dream" ? (
                    <>
                        {/* Bubbles moved to top level */}

                        {dreamCaptured && (
                            <div className="animate-fade-in" style={{ textAlign: "center", position: "relative", zIndex: 2 }}>
                                {currentDream && (
                                    <p className="dream-text" style={{ fontSize: "1.4rem", marginTop: "1rem" }}>
                                        “{currentDream}”
                                    </p>
                                )}
                            </div>
                        )}
                        {/* Removed the initial "Click to capture" text as per requirement */}
                    </>
                ) : (
                    <div className="animate-fade-in" style={{ width: "100%", textAlign: "center" }}>
                        <textarea
                            className="input-field"
                            rows="5"
                            placeholder="在这里写下你的噩梦..."
                            value={nightmareText}
                            onChange={(e) => setNightmareText(e.target.value)}
                            style={{ marginBottom: "1.5rem" }}
                            disabled={animationStage !== "idle"}
                        />
                        <button
                            className="btn-primary"
                            onClick={handleEatNightmare}
                            style={{ background: "linear-gradient(135deg, #ff4b4b, #8a2be2)" }}
                            disabled={animationStage !== "idle" || !nightmareText.trim()}
                        >
                            👿 喂食梦貘
                        </button>
                    </div>
                )}
            </main>

            <div className={styles.controls}>
                <button
                    className={`${styles.tab} ${mode === "dream" ? styles.active : ""}`}
                    onClick={handleDreamClick}
                    disabled={animationStage !== "idle"}
                >
                    ✨ 捕获美梦
                </button>
                <button
                    className={`${styles.tab} ${mode === "nightmare" ? styles.active : ""}`}
                    onClick={() => setMode("nightmare")}
                    disabled={animationStage !== "idle"}
                >
                    🌑 吞噬噩梦
                </button>
            </div>
        </div>
    );
}
