import { useEffect, useRef } from "react";

interface Particle {
    x: number;
    y: number;
    vx: number;
    vy: number;
    r: number;
    color: string;
}

export function ParticleBackground() {
    const canvasRef = useRef<HTMLCanvasElement>(null);

    useEffect(() => {
        const canvas = canvasRef.current;
        const ctx = canvas?.getContext("2d");
        if (!canvas || !ctx) return;

        const reduceMotion = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
        const mobile = window.matchMedia("(max-width: 640px)").matches;
        const dpr = Math.min(window.devicePixelRatio || 1, 1.5);

        let width = 0;
        let height = 0;
        let frame = 0;
        let particles: Particle[] = [];

        // DARKER BRAND COLORS: Deep Indigo, Deep Fuchsia, Slate/Cyan
        const colors = ["79, 70, 229", "192, 38, 211", "14, 116, 144"];
        const connectionDistance = mobile ? 100 : 140;

        const mouse = { x: -1000, y: -1000, radius: 150 };

        const resize = () => {
            width = canvas.clientWidth || window.innerWidth;
            height = Math.min(window.innerHeight, 1000);

            canvas.width = Math.floor(width * dpr);
            canvas.height = Math.floor(height * dpr);
            canvas.style.height = `${height}px`;

            ctx.setTransform(dpr, 0, 0, dpr, 0, 0);

            const count = Math.min(
                mobile ? 30 : 60,
                Math.max(mobile ? 15 : 25, Math.floor((width * height) / 20000))
            );

            particles = Array.from({ length: count }, () => ({
                x: Math.random() * width,
                y: Math.random() * height,
                vx: (Math.random() - 0.5) * (mobile ? 0.15 : 0.3),
                vy: (Math.random() - 0.5) * (mobile ? 0.15 : 0.3),
                r: Math.random() * 1.5 + 0.5, // Smaller, subtle particles
                color: colors[Math.floor(Math.random() * colors.length)],
            }));

            draw();
        };

        const draw = () => {
            ctx.clearRect(0, 0, width, height);

            for (let i = 0; i < particles.length; i++) {
                const p = particles[i];

                // Draw smaller particle with subtle glow
                ctx.beginPath();
                ctx.arc(p.x, p.y, p.r, 0, Math.PI * 2);
                ctx.fillStyle = `rgba(${p.color}, 0.4)`; // Lower opacity
                ctx.shadowBlur = 8;
                ctx.shadowColor = `rgba(${p.color}, 0.5)`;
                ctx.fill();
                ctx.shadowBlur = 0;

                // Connect to other particles
                for (let j = i + 1; j < particles.length; j++) {
                    const q = particles[j];
                    const dx = p.x - q.x;
                    const dy = p.y - q.y;
                    const distance = Math.hypot(dx, dy);

                    if (distance < connectionDistance) {
                        const opacity = (1 - distance / connectionDistance) * 0.15; // Fainter connections
                        ctx.beginPath();
                        ctx.moveTo(p.x, p.y);
                        ctx.lineTo(q.x, q.y);
                        // Using a muted indigo for lines
                        ctx.strokeStyle = `rgba(67, 56, 202, ${opacity})`;
                        ctx.lineWidth = 0.6;
                        ctx.stroke();
                    }
                }

                // Connect to mouse
                const mouseDx = p.x - mouse.x;
                const mouseDy = p.y - mouse.y;
                const mouseDistance = Math.hypot(mouseDx, mouseDy);

                if (mouseDistance < mouse.radius) {
                    const opacity = (1 - mouseDistance / mouse.radius) * 0.3; // Fainter mouse lines
                    ctx.beginPath();
                    ctx.moveTo(p.x, p.y);
                    ctx.lineTo(mouse.x, mouse.y);
                    ctx.strokeStyle = `rgba(192, 38, 211, ${opacity})`;
                    ctx.lineWidth = 0.8;
                    ctx.stroke();

                    // Push particle away
                    const forceDirectionX = mouseDx / mouseDistance;
                    const forceDirectionY = mouseDy / mouseDistance;
                    const force = (mouse.radius - mouseDistance) / mouse.radius;

                    p.x += forceDirectionX * force * 1.5;
                    p.y += forceDirectionY * force * 1.5;
                }
            }
        };

        const animate = () => {
            for (const p of particles) {
                p.x += p.vx;
                p.y += p.vy;

                if (p.x <= 0 || p.x >= width) p.vx *= -1;
                if (p.y <= 0 || p.y >= height) p.vy *= -1;
            }

            draw();
            frame = window.requestAnimationFrame(animate);
        };

        const handleMouseMove = (e: MouseEvent) => {
            const rect = canvas.getBoundingClientRect();
            mouse.x = e.clientX - rect.left;
            mouse.y = e.clientY - rect.top;
        };

        const handleMouseLeave = () => {
            mouse.x = -1000;
            mouse.y = -1000;
        };

        const stopAnimation = () => window.cancelAnimationFrame(frame);

        const startAnimation = () => {
            stopAnimation();
            if (!reduceMotion && !document.hidden) {
                frame = window.requestAnimationFrame(animate);
            }
        };

        resize();
        startAnimation();

        window.addEventListener("resize", resize, { passive: true });
        window.addEventListener("mousemove", handleMouseMove);
        window.addEventListener("mouseleave", handleMouseLeave);
        document.addEventListener("visibilitychange", () => {
            document.hidden ? stopAnimation() : startAnimation();
        });

        return () => {
            stopAnimation();
            window.removeEventListener("resize", resize);
            window.removeEventListener("mousemove", handleMouseMove);
            window.removeEventListener("mouseleave", handleMouseLeave);
            document.removeEventListener("visibilitychange", () => { });
        };
    }, []);

    return (
        <canvas
            ref={canvasRef}
            aria-hidden="true"
            className="pointer-events-none absolute inset-x-0 top-0 -z-10 h-full w-full opacity-40 dark:opacity-100"
        />
    );
}