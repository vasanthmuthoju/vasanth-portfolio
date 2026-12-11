
import { motion, useReducedMotion } from "framer-motion";

export function UIBlueprintBackground() {
    const reduceMotion = useReducedMotion();

    const reveal = (delay: number) =>
        reduceMotion
            ? {}
            : {
                initial: { opacity: 0, pathLength: 0 },
                animate: { opacity: 1, pathLength: 1 },
                transition: {
                    duration: 1.8,
                    delay,
                    ease: "easeInOut" as const,
                },
            };

    const fade = (delay: number) =>
        reduceMotion
            ? { opacity: 0.65 }
            : {
                opacity: [0.15, 0.7, 0.35],
                transition: {
                    duration: 5,
                    delay,
                    repeat: Infinity,
                    ease: "easeInOut" as const,
                },
            };

    return (
        <div
            aria-hidden="true"
            className="pointer-events-none absolute inset-0 -z-10 overflow-hidden"
        >
            {/* Blueprint grid */}
            <div className="absolute inset-0 bg-[linear-gradient(rgba(99,102,241,0.045)_1px,transparent_1px),linear-gradient(90deg,rgba(99,102,241,0.045)_1px,transparent_1px)] bg-[size:36px_36px] dark:bg-[linear-gradient(rgba(129,140,248,0.08)_1px,transparent_1px),linear-gradient(90deg,rgba(129,140,248,0.08)_1px,transparent_1px)]" />

            {/* Fade the blueprint around the text */}
            <div className="absolute inset-0 bg-gradient-to-r from-white/80 via-white/40 to-transparent dark:from-neutral-950/80 dark:via-neutral-950/35 dark:to-transparent" />

            {/* Animated interface blueprint */}
            <motion.svg
                viewBox="0 0 760 650"
                fill="none"
                className="absolute -right-48 top-16 h-[460px] w-[600px] max-w-none opacity-70 sm:-right-32 sm:top-12 sm:h-[580px] sm:w-[700px] lg:right-[-5%] lg:top-1/2 lg:h-[680px] lg:w-[800px] lg:-translate-y-1/2"
                initial={reduceMotion ? false : "hidden"}
                animate="visible"
            >
                <defs>
                    <linearGradient id="blueprintStroke" x1="0" y1="0" x2="1" y2="1">
                        <stop offset="0%" stopColor="#818cf8" />
                        <stop offset="55%" stopColor="#6366f1" />
                        <stop offset="100%" stopColor="#22d3ee" />
                    </linearGradient>

                    <linearGradient id="blueprintFill" x1="0" y1="0" x2="1" y2="1">
                        <stop offset="0%" stopColor="#6366f1" stopOpacity=".13" />
                        <stop offset="100%" stopColor="#22d3ee" stopOpacity=".035" />
                    </linearGradient>

                    <filter id="blueprintGlow" x="-40%" y="-40%" width="180%" height="180%">
                        <feGaussianBlur stdDeviation="4" result="blur" />
                        <feMerge>
                            <feMergeNode in="blur" />
                            <feMergeNode in="SourceGraphic" />
                        </feMerge>
                    </filter>
                </defs>

                {/* Main browser outline */}
                <motion.g {...reveal(0.1)}>
                    <rect
                        x="100"
                        y="75"
                        width="550"
                        height="410"
                        rx="15"
                        stroke="url(#blueprintStroke)"
                        strokeWidth="1.4"
                        strokeOpacity=".65"
                    />

                    <path
                        d="M100 119 H650"
                        stroke="url(#blueprintStroke)"
                        strokeOpacity=".6"
                    />

                    {/* Browser controls */}
                    {[0, 1, 2].map((item) => (
                        <circle
                            key={item}
                            cx={122 + item * 16}
                            cy="97"
                            r="3.5"
                            fill="#818cf8"
                            fillOpacity=".8"
                        />
                    ))}

                    <rect
                        x="190"
                        y="88"
                        width="230"
                        height="18"
                        rx="5"
                        fill="url(#blueprintFill)"
                        stroke="#818cf8"
                        strokeOpacity=".4"
                    />

                    {/* Sidebar wireframe */}
                    <rect
                        x="120"
                        y="140"
                        width="115"
                        height="320"
                        rx="8"
                        fill="url(#blueprintFill)"
                        stroke="#818cf8"
                        strokeOpacity=".45"
                    />

                    {[0, 1, 2, 3, 4, 5].map((item) => (
                        <motion.g key={item} animate={fade(item * 0.35)}>
                            <rect
                                x="136"
                                y={163 + item * 43}
                                width={item === 0 ? 80 : 62}
                                height="7"
                                rx="3.5"
                                fill="#818cf8"
                            />
                            {item === 0 && (
                                <rect
                                    x="128"
                                    y="151"
                                    width="99"
                                    height="30"
                                    rx="5"
                                    fill="#818cf8"
                                    fillOpacity=".14"
                                />
                            )}
                        </motion.g>
                    ))}
                </motion.g>

                {/* Main dashboard heading and KPI cards */}
                <motion.g {...reveal(0.55)}>
                    <rect
                        x="258"
                        y="145"
                        width="190"
                        height="12"
                        rx="4"
                        fill="#818cf8"
                        fillOpacity=".75"
                    />
                    <rect
                        x="258"
                        y="165"
                        width="125"
                        height="6"
                        rx="3"
                        fill="#94a3b8"
                        fillOpacity=".55"
                    />

                    {[0, 1, 2].map((item) => (
                        <g key={item}>
                            <rect
                                x={258 + item * 119}
                                y="192"
                                width="105"
                                height="78"
                                rx="8"
                                fill="url(#blueprintFill)"
                                stroke="#818cf8"
                                strokeOpacity=".65"
                            />
                            <rect
                                x={270 + item * 119}
                                y="205"
                                width="42"
                                height="5"
                                rx="2.5"
                                fill="#94a3b8"
                                fillOpacity=".8"
                            />
                            <rect
                                x={270 + item * 119}
                                y="223"
                                width="57"
                                height="15"
                                rx="4"
                                fill="#818cf8"
                                fillOpacity=".8"
                            />
                            <path
                                d={`M${270 + item * 119} 253 l10 -5 l8 3 l11 -9 l13 2`}
                                stroke="#22d3ee"
                                strokeWidth="1.5"
                                strokeLinecap="round"
                                strokeLinejoin="round"
                            />
                        </g>
                    ))}
                </motion.g>

                {/* Chart component */}
                <motion.g {...reveal(0.9)}>
                    <rect
                        x="258"
                        y="287"
                        width="330"
                        height="155"
                        rx="9"
                        fill="url(#blueprintFill)"
                        stroke="#818cf8"
                        strokeOpacity=".6"
                    />

                    <rect
                        x="275"
                        y="302"
                        width="110"
                        height="7"
                        rx="3"
                        fill="#818cf8"
                        fillOpacity=".8"
                    />

                    {[0, 1, 2, 3].map((item) => (
                        <path
                            key={item}
                            d={`M275 ${330 + item * 26} H570`}
                            stroke="#818cf8"
                            strokeOpacity=".18"
                            strokeDasharray="3 5"
                        />
                    ))}

                    <motion.path
                        d="M278 410 L320 388 L357 397 L400 355 L441 371 L481 336 L526 350 L565 320"
                        stroke="url(#blueprintStroke)"
                        strokeWidth="2.5"
                        strokeLinecap="round"
                        strokeLinejoin="round"
                        filter="url(#blueprintGlow)"
                        initial={reduceMotion ? false : { pathLength: 0, opacity: 0 }}
                        animate={{ pathLength: 1, opacity: 1 }}
                        transition={{ duration: 2.5, delay: 1.2, ease: "easeInOut" }}
                    />

                    {[
                        [320, 388],
                        [400, 355],
                        [481, 336],
                        [565, 320],
                    ].map(([cx, cy], index) => (
                        <motion.circle
                            key={index}
                            cx={cx}
                            cy={cy}
                            r="4"
                            fill="#22d3ee"
                            initial={{ opacity: 0, scale: 0 }}
                            animate={
                                reduceMotion
                                    ? { opacity: 0.8, scale: 1 }
                                    : { opacity: [0.3, 1, 0.3], scale: [0.85, 1.2, 0.85] }
                            }
                            transition={{
                                duration: 2.5,
                                delay: 1.5 + index * 0.25,
                                repeat: reduceMotion ? 0 : Infinity,
                            }}
                        />
                    ))}
                </motion.g>

                {/* Detached component wireframes */}
                <motion.g
                    initial={reduceMotion ? false : { opacity: 0, x: 20, y: 10 }}
                    animate={{ opacity: 1, x: 0, y: 0 }}
                    transition={{ duration: 1, delay: 1.4 }}
                >
                    <rect
                        x="500"
                        y="460"
                        width="135"
                        height="100"
                        rx="10"
                        fill="url(#blueprintFill)"
                        stroke="#22d3ee"
                        strokeOpacity=".65"
                    />
                    <rect
                        x="515"
                        y="477"
                        width="62"
                        height="6"
                        rx="3"
                        fill="#22d3ee"
                        fillOpacity=".8"
                    />
                    <rect
                        x="515"
                        y="495"
                        width="105"
                        height="5"
                        rx="2.5"
                        fill="#94a3b8"
                        fillOpacity=".55"
                    />
                    <rect
                        x="515"
                        y="508"
                        width="85"
                        height="5"
                        rx="2.5"
                        fill="#94a3b8"
                        fillOpacity=".4"
                    />
                    <rect
                        x="515"
                        y="525"
                        width="70"
                        height="20"
                        rx="5"
                        fill="#6366f1"
                        fillOpacity=".25"
                        stroke="#818cf8"
                        strokeOpacity=".7"
                    />
                </motion.g>

                {/* Component connection lines */}
                <motion.g {...reveal(1.1)}>
                    <path
                        d="M650 230 H690 V485 H635"
                        stroke="#22d3ee"
                        strokeWidth="1"
                        strokeDasharray="4 6"
                        strokeOpacity=".8"
                    />
                    <path
                        d="M450 485 H475 V510 H500"
                        stroke="#818cf8"
                        strokeWidth="1"
                        strokeDasharray="4 6"
                        strokeOpacity=".8"
                    />
                    <circle cx="690" cy="230" r="3" fill="#22d3ee" />
                    <circle cx="475" cy="510" r="3" fill="#818cf8" />
                </motion.g>

                {/* Measurement guides */}
                <motion.g {...reveal(1.5)} stroke="#818cf8" strokeOpacity=".5">
                    <path d="M80 75 V485 M73 75 H87 M73 485 H87" />
                    <path d="M100 55 H650 M100 49 V61 M650 49 V61" />
                </motion.g>

                {/* Small blueprint labels */}
                <motion.g animate={fade(0.5)}>
                    <rect
                        x="27"
                        y="274"
                        width="95"
                        height="25"
                        rx="5"
                        fill="#6366f1"
                        fillOpacity=".12"
                        stroke="#818cf8"
                        strokeOpacity=".45"
                    />
                    <text
                        x="74"
                        y="290"
                        textAnchor="middle"
                        fontSize="9"
                        letterSpacing="1.2"
                        fill="#818cf8"
                    >
                        COMPONENT
                    </text>
                </motion.g>
            </motion.svg>

            {/* Soft color wash */}
            <div className="absolute inset-0 bg-[radial-gradient(ellipse_at_75%_45%,rgba(99,102,241,0.08),transparent_48%)] dark:bg-[radial-gradient(ellipse_at_75%_45%,rgba(99,102,241,0.14),transparent_48%)]" />

            {/* Bottom fade */}
            <div className="absolute inset-x-0 bottom-0 h-36 bg-gradient-to-t from-white to-transparent dark:from-neutral-950" />
        </div>
    );
}
