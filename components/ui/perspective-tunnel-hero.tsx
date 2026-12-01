"use client";

import {
    motion,
    useTransform,
    useReducedMotion,
    useMotionValue,
    useSpring,
    MotionValue,
} from "framer-motion";
import { useEffect, useRef, useState } from "react";

export const DEFAULT_DISH_IMAGES = [
    { src: "assets/kathiyawadi-thali-hero.jpg", title: "Kathiyawadi Grand Thali", gujTitle: "કાઠીયાવાડી ભવ્ય થાળી" },
    { src: "assets/kathiyawadi-shak-trio.jpg", title: "Ringan Nu Bharthu (Olo)", gujTitle: "રીંગણનો ઓળો" },
    { src: "assets/bajri-rotlo.jpg", title: "Tawa Bajari No Rotlo", gujTitle: "તવા બાજરી રોટલો" },
    { src: "assets/kaju.png", title: "Kaju Ganthiya Shak", gujTitle: "કાજુ ગાંઠીયા શાક" },
    { src: "assets/lasuni- panner.png", title: "Lasuni Paneer", gujTitle: "લસુની પનીર" },
    { src: "assets/bhakhari.png", title: "Desi Ghee Bhakhari", gujTitle: "દેશી ઘી ભાખરી" },
    { src: "assets/bchurmu.png", title: "Bajari Churmu Ladoo", gujTitle: "બાજરી ચુરમું લાડુ" },
    { src: "assets/rotalo.png", title: "Garlic Butter Rotlo", gujTitle: "લસણ માખણ રોટલો" },
    { src: "assets/undhiyu-khichdi.jpg", title: "Rajwadi Kadhi Khichdi", gujTitle: "રાજવાડી કઢી ખીચડી" },
];

export interface TunnelCardData {
    item: { src: string; title: string; gujTitle?: string };
    angleCos: number;
    angleSin: number;
    radiusFactorX: number;
    radiusFactorY: number;
    rotationZ: number;
    index: number;
}

const SPRING_CONFIG = { stiffness: 60, damping: 25, mass: 0.5 };

export interface StageDimensions {
    width: number;
    height: number;
    isMobile: boolean;
}

function useCameraParallax(enabled: boolean) {
    const rawX = useMotionValue(0);
    const rawY = useMotionValue(0);
    const x = useSpring(rawX, SPRING_CONFIG);
    const y = useSpring(rawY, SPRING_CONFIG);

    useEffect(() => {
        if (!enabled) return;
        const onMove = (e: PointerEvent) => {
            rawX.set((e.clientX / window.innerWidth - 0.5) * 2);
            rawY.set((e.clientY / window.innerHeight - 0.5) * 2);
        };
        window.addEventListener("pointermove", onMove, { passive: true });
        return () => window.removeEventListener("pointermove", onMove);
    }, [enabled, rawX, rawY]);

    return { x, y };
}

export interface TunnelCardProps {
    card: TunnelCardData;
    progress: MotionValue<number>;
    pointer: { x: MotionValue<number>; y: MotionValue<number> };
    total: number;
    stage: StageDimensions;
}

function TunnelCard({ card, progress, pointer, total, stage }: TunnelCardProps) {
    const staggerSpan = 0.55;
    const start = (card.index / total) * (1 - staggerSpan);
    const end = start + staggerSpan;

    const localProgress = useTransform(progress, [start, end], [0, 1]);

    const farZ = stage.isMobile ? -1200 : -1700;
    const nearZ = stage.isMobile ? 350 : 500;
    const z = useTransform(localProgress, [0, 1], [farZ, nearZ]);

    const opacity = useTransform(localProgress, [0, 0.18, 0.82, 0.98], [0, 1, 1, 0]);

    const cardWidth = stage.isMobile
        ? Math.max(140, Math.min(200, stage.width * 0.42))
        : Math.max(200, Math.min(300, stage.width * 0.22));

    const baseX = card.angleCos * (stage.width * card.radiusFactorX);
    const baseY = card.angleSin * (stage.height * card.radiusFactorY);
    const panStrength = stage.isMobile ? 20 : 45;

    const transform = useTransform(
        [z, pointer.x, pointer.y],
        ([currZ, px, py]: number[]) => {
            const offsetX = baseX - px * panStrength;
            const offsetY = baseY - py * panStrength;
            return `translate3d(calc(-50% + ${offsetX}px), calc(-50% + ${offsetY}px), ${currZ}px) rotateZ(${card.rotationZ}deg)`;
        }
    );

    return (
        <motion.div
            style={{
                width: cardWidth,
                transform,
                opacity,
                zIndex: card.index + 1,
            }}
            className="pointer-events-auto absolute left-1/2 top-1/2 aspect-[4/5] will-change-transform select-none cursor-pointer"
        >
            <div className="group relative h-full w-full overflow-hidden rounded-2xl bg-stone-900 shadow-2xl shadow-black/80 ring-1 ring-amber-500/20 transition-all duration-500 hover:ring-amber-400 hover:shadow-amber-500/30">
                <img
                    src={card.item.src}
                    alt={card.item.title}
                    draggable={false}
                    className="h-full w-full object-cover transition-transform duration-700 ease-out group-hover:scale-110"
                    onError={(e) => {
                        (e.target as HTMLImageElement).src = "assets/kathiyawadi-thali-hero.jpg";
                    }}
                />
                <div className="absolute inset-0 bg-gradient-to-t from-black/90 via-black/30 to-transparent flex flex-col justify-end p-4 sm:p-5">
                    <span className="text-xs sm:text-sm font-semibold tracking-wide text-white drop-shadow-md">
                        {card.item.title}
                    </span>
                    {card.item.gujTitle && (
                        <span className="text-[11px] sm:text-xs text-amber-300 font-medium drop-shadow-sm mt-0.5">
                            {card.item.gujTitle}
                        </span>
                    )}
                </div>
            </div>
        </motion.div>
    );
}

export interface PerspectiveTunnelHeroProps {
    className?: string;
    items?: Array<{ src: string; title: string; gujTitle?: string }>;
    title?: string;
    subtitle?: string;
    description?: string;
    hideTypography?: boolean;
}

export default function PerspectiveTunnelHero({
    className = "relative h-[100svh] w-screen overflow-hidden bg-black text-white select-none flex items-center justify-center",
    items = DEFAULT_DISH_IMAGES,
    title = "TASTE OF\nSAURASHTRA.",
    subtitle = "જલારામ કાઠીયાવાડી ઢાબા • વાનગી રસધાર",
    description = "Scroll your mouse wheel or swipe to fly through our authentic Kathiyawadi dishes corridor.",
    hideTypography = false,
}: PerspectiveTunnelHeroProps) {
    const containerRef = useRef<HTMLDivElement>(null);
    const reduce = useReducedMotion();

    const [stage, setStage] = useState<StageDimensions>({
        width: 1440,
        height: 900,
        isMobile: false,
    });

    useEffect(() => {
        const updateDimensions = () => {
            if (containerRef.current) {
                setStage({
                    width: containerRef.current.clientWidth || window.innerWidth,
                    height: containerRef.current.clientHeight || window.innerHeight,
                    isMobile: window.innerWidth < 768,
                });
            }
        };

        updateDimensions();
        window.addEventListener("resize", updateDimensions);
        return () => window.removeEventListener("resize", updateDimensions);
    }, []);

    const rawProgress = useMotionValue(0);
    const smoothProgress = useSpring(rawProgress, {
        stiffness: 80,
        damping: 30,
        restDelta: 0.0001,
    });

    useEffect(() => {
        const el = containerRef.current;
        if (!el) return;

        const handleWheel = (e: WheelEvent) => {
            e.preventDefault();
            const current = rawProgress.get();
            const delta = e.deltaY * 0.0008;
            const next = Math.min(1, Math.max(0, current + delta));
            rawProgress.set(next);
        };

        el.addEventListener("wheel", handleWheel, { passive: false });
        return () => el.removeEventListener("wheel", handleWheel);
    }, [rawProgress]);

    const pointer = useCameraParallax(!reduce);

    const titleScale = useTransform(smoothProgress, [0, 0.5, 1], [0.75, 1, 1.3]);
    const titleOpacity = useTransform(smoothProgress, [0, 0.12, 0.85, 1], [0.35, 1, 1, 0]);
    const promptOpacity = useTransform(smoothProgress, [0, 0.12], [1, 0]);

    const tunnelCards: TunnelCardData[] = items.map((item, i) => {
        const goldenAngle = i * 137.5 * (Math.PI / 180);
        const radiusFactorX = 0.28 + (i % 3) * 0.08;
        const radiusFactorY = 0.26 + (i % 2) * 0.09;

        return {
            item,
            angleCos: Math.cos(goldenAngle),
            angleSin: Math.sin(goldenAngle),
            radiusFactorX,
            radiusFactorY,
            rotationZ: (i % 2 === 0 ? 1 : -1) * (3 + (i % 5) * 2),
            index: i,
        };
    });

    return (
        <div
            ref={containerRef}
            className={className}
            style={{
                perspective: stage.isMobile ? "900px" : "1200px",
                transformStyle: "preserve-3d",
            }}
        >
            {/* Top navigation back to dhaba menu */}
            <div className="absolute top-4 left-4 z-50 flex items-center gap-3">
                <a
                    href="/#menu-section"
                    className="px-4 py-2 text-xs font-mono tracking-wider uppercase bg-amber-500/20 hover:bg-amber-500/30 border border-amber-500/40 rounded-lg backdrop-blur-md transition-all text-amber-200 no-underline shadow-lg"
                >
                    ← Back to Dhaba Menu
                </a>
            </div>

            {/* Immersive Background Glow */}
            <div className="pointer-events-none absolute inset-0 bg-[radial-gradient(#f59e0b_1px,transparent_1px)] opacity-20 [background-size:28px_28px]" />
            <div className="pointer-events-none absolute inset-0 bg-[radial-gradient(circle_at_center,rgba(217,119,6,0.18)_0%,transparent_75%)]" />

            {/* Depth Ring Guides */}
            <div className="pointer-events-none absolute h-[48vmin] w-[48vmin] rounded-full border border-amber-500/20" />
            <div className="pointer-events-none absolute h-[76vmin] w-[76vmin] rounded-full border border-dashed border-amber-500/15" />

            {/* Central Anchor Typography */}
            {!hideTypography && (
                <motion.div
                    style={{ scale: titleScale, opacity: titleOpacity }}
                    className="pointer-events-none z-0 flex flex-col items-center text-center px-6 max-w-xl"
                >
                    <p className="text-xs font-mono uppercase tracking-[0.4em] text-amber-400 mb-3">
                        {subtitle}
                    </p>
                    <h1 className="text-4xl sm:text-6xl md:text-7xl font-bold tracking-tighter leading-[0.95] bg-gradient-to-b from-amber-200 via-amber-400 to-amber-700 bg-clip-text text-transparent whitespace-pre-line">
                        {title}
                    </h1>
                    <p className="mt-4 max-w-[38ch] text-sm sm:text-base font-light text-stone-300">
                        {description}
                    </p>
                </motion.div>
            )}

            {/* Scroll Prompt */}
            <motion.div
                style={{ opacity: promptOpacity }}
                className="pointer-events-none absolute bottom-8 z-20 flex flex-col items-center gap-2 text-xs font-mono uppercase tracking-[0.3em] text-amber-300/70"
            >
                <span>Scroll to Explore Dishes</span>
                <div className="h-6 w-px bg-gradient-to-b from-amber-400 to-transparent" />
            </motion.div>

            {/* 3D Z-Space Plane */}
            <div
                className="absolute inset-0 pointer-events-none"
                style={{ transformStyle: "preserve-3d" }}
            >
                {tunnelCards.map((card, i) => (
                    <TunnelCard
                        key={i}
                        card={card}
                        progress={smoothProgress}
                        pointer={pointer}
                        total={tunnelCards.length}
                        stage={stage}
                    />
                ))}
            </div>
        </div>
    );
}
