import { useEffect, useRef } from "react";

export default function TypeWriter({
    staticText = "",
    words = [""],
    textClassName = "",
    typingSpeed = 0.1,
    deletingSpeed = 0.08,
    pauseBeforeDelete = 2000,
    pauseBeforeType = 300
}) {
    const textRef = useRef(null);
    const timelineRef = useRef(null);
    const currentIndexRef = useRef(0);
    const timeoutRef = useRef(null);
    const mountedRef = useRef(false);

    useEffect(() => {
        mountedRef.current = true;
        let script = null;

        const loadGSAP = async () => {
            // Check if GSAP already exists
            if (window.gsap) {
                initAnimation();
                return;
            }

            // Check if script is already loading
            const existingScript = document.querySelector('script[src*="gsap"]');
            if (existingScript) {
                existingScript.addEventListener("load", initAnimation);
                return;
            }

            script = document.createElement("script");
            script.src = "https://cdnjs.cloudflare.com/ajax/libs/gsap/3.12.2/gsap.min.js";
            script.async = true;

            script.onload = () => {
                if (mountedRef.current) {
                    initAnimation();
                }
            };

            document.head.appendChild(script);
        };

        loadGSAP();

        return () => {
            mountedRef.current = false;
            cleanup();
        };
    }, [words, typingSpeed, deletingSpeed, pauseBeforeDelete, pauseBeforeType]);

    const cleanup = () => {
        // Clear all timeouts
        if (timeoutRef.current) {
            clearTimeout(timeoutRef.current);
            timeoutRef.current = null;
        }

        // Kill all animations
        if (timelineRef.current) {
            timelineRef.current.kill();
            timelineRef.current = null;
        }
    };

    const initAnimation = () => {
        const { gsap } = window;
        if (!gsap || !textRef.current || !mountedRef.current) return;

        cleanup();

        currentIndexRef.current = 0;
        startTyping();
    };

    const startTyping = () => {
        if (!mountedRef.current || !textRef.current) return;

        const { gsap } = window;
        if (!gsap) return;

        const currentWord = words[currentIndexRef.current];
        const textElement = textRef.current;

        // Clear any existing timeline
        if (timelineRef.current) {
            timelineRef.current.kill();
        }

        textElement.textContent = "";

        timelineRef.current = gsap.timeline({
            onComplete: () => {
                if (!mountedRef.current) return;
                timeoutRef.current = setTimeout(() => {
                    if (mountedRef.current) {
                        startDeleting(currentWord);
                    }
                }, pauseBeforeDelete);
            },
        });

        // Type each character
        currentWord.split("").forEach((char, index) => {
            timelineRef.current.to({}, {
                duration: typingSpeed,
                onUpdate: function () {
                    if (mountedRef.current && textElement && this.progress() === 1) {
                        textElement.textContent = currentWord.slice(0, index + 1);
                    }
                },
            });
        });
    };

    const startDeleting = (word) => {
        if (!mountedRef.current || !textRef.current) return;

        const { gsap } = window;
        if (!gsap) return;

        const textElement = textRef.current;

        if (timelineRef.current) {
            timelineRef.current.kill();
        }

        timelineRef.current = gsap.timeline({
            onComplete: () => {
                if (!mountedRef.current) return;
                currentIndexRef.current = (currentIndexRef.current + 1) % words.length;
                timeoutRef.current = setTimeout(() => {
                    if (mountedRef.current) {
                        startTyping();
                    }
                }, pauseBeforeType);
            },
        });

        // Delete each character
        for (let i = word.length; i > 0; i--) {
            timelineRef.current.to({}, {
                duration: deletingSpeed,
                onUpdate: function () {
                    if (mountedRef.current && textElement && this.progress() === 1) {
                        textElement.textContent = word.slice(0, i - 1);
                    }
                },
            });
        }
    };

    return (
        <>
            {staticText}
            <span ref={textRef} className={textClassName}></span>
        </>
    );
}
