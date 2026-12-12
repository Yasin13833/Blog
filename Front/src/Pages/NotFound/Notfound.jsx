
import React from "react";
import { Link } from "react-router-dom";
import { useTranslation } from "react-i18next";
import { FiArrowUpLeft, FiHome } from "react-icons/fi";
import { motion } from "motion/react";
import Particles from "../../assets/ReactBits/Particles";

export default function NotFound() {
    const { t, i18n } = useTranslation();

    const isRTL = i18n.language !== "en";

    return (
        <main
            dir={isRTL ? "rtl" : "ltr"}
            className="
                min-h-screen
                flex
                items-center
                justify-center
                px-6
                bg-linear-to-br
                from-[#0B2945]
                via-[#071A2D]
                to-[#050F1B]
                text-white
                relative
            "
        >


            <title>404 | صفحه پیدا نشد | ثروت آفرینان آب</title>

            <meta
                name="robots"
                content="noindex, nofollow"
            />

            <meta
                name="description"
                content="صفحه مورد نظر شما در وب‌سایت ثروت آفرینان آب پیدا نشد."
            />
            <div className="absolute pointer-events-none  w-full h-full">
                <Particles
                    particleColors={["#99ff00", "#3b82f6", "#a855f7"]}
                    particleCount={120}
                    particleSpread={4}
                    speed={0.15}
                    particleBaseSize={100}
                    glow={0.5}
                    twinkle={0}
                    moveParticlesOnHover
                    hoverEffect="parallax"
                    sizeRandomness={1}
                    shape="sparkle"
                    depthOfField={0}
                    connections={false}
                    connectionDistance={110}
                    particleHoverFactor={2.35}
                    hoverRadius={140}
                    drift="none"
                    driftSpeed={1}
                    alphaParticles={false}
                    disableRotation={false}
                    cameraDistance={20}
                    variation={0}
                    opacity={1}
                    clickBurst
                    intro
                    lightMode
                />
            </div>
            <motion.div
                initial={{ opacity: 0, y: 30 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.6 }}
                className="text-center max-w-xl"
            >
                <p className="
                    text-lime-400
                    text-sm
                    tracking-[0.3em]
                    mb-5
                ">
                    {t("notFound.label")}
                </p>

                <h1 className="
                    text-8xl
                    sm:text-9xl
                    font-bold
                    text-lime-400
                    mb-6
                ">
                    404
                </h1>

                <h2 className="
                    text-2xl
                    sm:text-3xl
                    font-semibold
                    mb-5
                ">
                    {t("notFound.title")}
                </h2>

                <p className="
                    text-sm
                    sm:text-base
                    leading-8
                    text-white/50
                    mb-10
                ">
                    {t("notFound.description")}
                </p>

                <Link
                    to="/"
                    className="
                    cursor-pointer
                        inline-flex
                        items-center
                        gap-3
                        px-7
                        py-4
                        rounded-xl
                        bg-lime-400
                        text-black
                        font-semibold
                        text-sm
                        hover:bg-lime-300
                        transition-colors
                    "
                >
                    <FiHome />
                    {t("notFound.button")}
                    <FiArrowUpLeft />
                </Link>
            </motion.div>
        </main>
    );
}
