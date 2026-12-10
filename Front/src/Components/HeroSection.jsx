
import React from "react";
import { useTranslation } from "react-i18next";
import { motion } from "motion/react";
import { Link } from "react-router-dom";
import headerImg from "../assets/image/hero-image.webp";

export default function Slider() {
    const { t, i18n } = useTranslation();

    const slider = t("slider", {
        returnObjects: true,
    });

    const isRTL = i18n.dir() === "rtl";

    return (
        <section
            className="
                banner
                relative
                isolate
                flex
                items-center
                w-full
                min-h-[650px]
                min-h-[calc(100svh-60px)]
                overflow-hidden
                bg-[#061B32]
                border-b border-white/10
                pt-15
            "
        >
            {/* Background Image */}
            <motion.img
                src={headerImg}
                alt={slider.title}
                draggable={false}
                fetchPriority="high"
                initial={{ scale: 1.08, opacity: 0 }}
                animate={{ scale: 1, opacity: 1 }}
                transition={{
                    duration: 1.4,
                    ease: "easeOut",
                }}
                className="
                    absolute
                    inset-0
                    -z-20
                    w-full
                    h-full
                    object-cover
                    object-center
                    select-none
                    brightness-80
                "
            />

            {/* Main Overlay */}
            <div
                className="
                    absolute
                    inset-0
                    -z-10
                    bg-gradient-to-b
                    from-[#061B32]/55
                    via-[#061B32]/35
                    to-[#061B32]/80

                    lg:bg-gradient-to-r
                    lg:from-[#061B32]/95
                    lg:via-[#061B32]/65
                    lg:to-[#061B32]/10
                "
                style={{
                    backgroundImage: isRTL
                        ? "linear-gradient(to left, rgba(6,27,50,.95) 0%, rgba(6,27,50,.65) 48%, rgba(6,27,50,.10) 100%)"
                        : undefined,
                }}
            />

            {/* Extra Bottom Overlay */}
            <div
                className="
                    pointer-events-none
                    absolute
                    inset-x-0
                    bottom-0
                    -z-10
                    h-40
                    bg-gradient-to-t
                    from-[#061B32]/80
                    to-transparent
                "
            />

            {/* Content */}
            <div
                className={`
                    relative
                    z-10
                    w-full
                    max-w-[1600px]
                    mx-auto
                    flex
                    flex-col
                    items-center
                    text-center
                    px-5
                    py-20
                    gap-6

                    sm:px-10
                    sm:py-24
                    sm:gap-7

                    md:px-16
                    md:gap-8

                    lg:w-1/2
                    lg:mx-0
                    lg:items-start
                    lg:text-start
                    lg:px-12

                    xl:px-20
                    xl:gap-9

                    2xl:px-24
                `}
                style={{
                    marginLeft: !isRTL ? "0" : undefined,
                    marginRight: isRTL ? "0" : undefined,
                }}
            >
                {/* Label */}
                <motion.p
                    initial={{ opacity: 0, y: 25 }}
                    animate={{ opacity: 1, y: 0 }}
                    transition={{ duration: 0.7 }}
                    className="
                        w-full
                        text-lime-400
                        font-semibold
                        tracking-wide
                        text-xs
                        sm:text-sm
                        md:text-base
                        xl:text-lg
                    "
                >
                    ○ {slider.label}
                </motion.p>

                {/* Title */}
                <motion.h1
                    initial={{ opacity: 0, y: 30 }}
                    animate={{ opacity: 1, y: 0 }}
                    transition={{
                        duration: 0.8,
                        delay: 0.1,
                    }}
                    className="
                        w-full
                        max-w-2xl
                        text-[#F4F8FC]
drop-shadow-[0_2px_12px_rgba(0,0,0,0.35)]
                        font-bold
                        leading-[1.7]
                        break-words
                        text-2xl

                        sm:text-3xl
                        md:text-4xl

                        lg:text-4xl
                        xl:text-5xl
                        2xl:text-6xl
                    "
                >
                    {slider.title}
                </motion.h1>

                {/* Description */}
                <motion.p
                    initial={{ opacity: 0, y: 25 }}
                    animate={{ opacity: 1, y: 0 }}
                    transition={{
                        duration: 0.9,
                        delay: 0.2,
                    }}
                   className="
    w-full
    max-w-xl
    text-[#f3f4f5]
    drop-shadow-[0_2px_8px_rgba(0,0,0,0.8)]
    text-sm
    leading-8
    break-words

    sm:text-base
    sm:leading-9

    md:text-lg

    xl:text-xl
    xl:leading-10
"
                >
                    {slider.description}
                </motion.p>

                {/* Button */}
                <motion.div
                    initial={{ opacity: 0, y: 20 }}
                    animate={{ opacity: 1, y: 0 }}
                    transition={{
                        duration: 0.8,
                        delay: 0.35,
                    }}
                    className="pt-2"
                >
                    <Link
                        to="/products"
                        className="
                            inline-flex
                            items-center
                            justify-center
                            min-h-11
                            min-w-36
                            px-7
                            py-3
                            rounded-2xl
                            bg-(--accent)
                            text-black
                            text-sm
                            sm:text-base
                            font-semibold
                            whitespace-nowrap
                            shadow-lg
                            shadow-black/20
                            transition-all
                            duration-300
                            hover:brightness-110
                            hover:-translate-y-1
                            active:scale-95
                        "
                    >
                        {slider.button}
                    </Link>
                </motion.div>
            </div>

            {/* Bottom Decorative Line */}
            <div
                className="
                    absolute
                    bottom-0
                    inset-x-0
                    h-px
                    bg-gradient-to-r
                    from-transparent
                    via-white/30
                    to-transparent
                "
            />
        </section>
    );
}
