
import { motion, useReducedMotion } from "framer-motion";

export function AnimatedBackground() {
    const reduceMotion = useReducedMotion();

    const orbs = [
        {
            className:
                "left-[-10%] top-[8%] h-72 w-72 bg-brand-500/20 sm:h-[30rem] sm:w-[30rem]",
            duration: 22,
            x: [0, 90, 30, 0],
            y: [0, 60, 120, 0],
        },
        {
            className:
                "right-[-12%] top-[18%] h-80 w-80 bg-cyan-500/15 sm:h-[32rem] sm:w-[32rem]",
            duration: 27,
            x: [0, -80, -30, 0],
            y: [0, 100, 30, 0],
        },
        {
            className:
                "bottom-[-15%] left-[28%] h-72 w-72 bg-fuchsia-500/10 sm:h-[28rem] sm:w-[28rem]",
            duration: 25,
            x: [0, 70, -50, 0],
            y: [0, -70, -20, 0],
        },
    ];

    return (
        <div
            aria-hidden="true"
            className="pointer-events-none absolute inset-0 -z-10 overflow-hidden"
        >
            {/* Fine technical grid */}
            <div className="absolute inset-0 bg-[linear-gradient(to_right,rgba(129,140,248,0.055)_1px,transparent_1px),linear-gradient(to_bottom,rgba(129,140,248,0.055)_1px,transparent_1px)] bg-[size:48px_48px] [mask-image:linear-gradient(to_bottom,black,transparent_85%)] dark:bg-[linear-gradient(to_right,rgba(148,163,184,0.075)_1px,transparent_1px),linear-gradient(to_bottom,rgba(148,163,184,0.075)_1px,transparent_1px)]" />

            {/* Moving ambient orbs */}
            {orbs.map((orb, index) => (
                <motion.div
                    key={index}
                    className={`absolute rounded-full blur-[90px] sm:blur-[120px] ${orb.className}`}
                    animate={
                        reduceMotion
                            ? { opacity: 0.65 }
                            : {
                                x: orb.x,
                                y: orb.y,
                                scale: [1, 1.15, 0.92, 1],
                                opacity: [0.55, 0.85, 0.65, 0.55],
                            }
                    }
                    transition={
                        reduceMotion
                            ? { duration: 0 }
                            : {
                                duration: orb.duration,
                                repeat: Infinity,
                                ease: "easeInOut",
                            }
                    }
                />
            ))}

            {/* Soft central light */}
            <div className="absolute inset-0 bg-[radial-gradient(ellipse_at_50%_40%,rgba(99,102,241,0.07),transparent_55%)] dark:bg-[radial-gradient(ellipse_at_50%_40%,rgba(99,102,241,0.12),transparent_55%)]" />
        </div>
    );
}
