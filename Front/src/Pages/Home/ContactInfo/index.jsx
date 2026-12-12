import React from "react";
import img from '../../../assets/image/contact-section.webp'
import { useTranslation } from "react-i18next";

import {
    FiPhone,
    FiMail,
    FiMapPin,
    FiArrowUpRight,
} from "react-icons/fi";

import { motion } from "motion/react";

export default function ContactInfo() {
    const { t } = useTranslation();

    const contactInfo = t("contactInfo", {
        returnObjects: true,
    });

    return (
        <div
            className="
  relative
  w-full
  min-h-screen
  overflow-hidden
  bg-[linear-gradient(120deg,#168B9A_0%,#164B68_50%,#102B46_100%)]
  text-white
  px-4
  py-12
  min-[480px]:px-6
  sm:py-16
  md:px-8
  lg:px-12
  lg:py-20
  xl:px-16
  2xl:px-20
  flex
  items-center
"

        >
            <div
                className="
  w-full
  max-w-7xl
  mx-auto
  grid
  grid-cols-1
  lg:grid-cols-2
  gap-8
  sm:gap-10
  lg:gap-12
  xl:gap-20
  items-center
"
            >
                {/* video */}
                <motion.div
                    initial={{
                        opacity: 0,
                        x: -30,
                        scale: 0.95,
                    }}
                    whileInView={{
                        opacity: 1,
                        x: 0,
                        scale: 1,
                    }}
                    viewport={{
                        amount: 0.3,
                        once: true,
                    }}
                    transition={{
                        duration: 0.9,
                        ease: [0.22, 1, 0.36, 1],
                    }}
                    className="
  relative
  w-full
  h-56
  min-[375px]:h-64
  sm:h-80
  md:h-96
  lg:h-[32rem]
  xl:h-[36rem]
  overflow-hidden
  rounded-2xl
"
                >
                    <motion.img
                        src={img}
                        alt={contactInfo.bigTitle}
                        initial={{
                            scale: 1.1,
                        }}
                        whileInView={{
                            scale: 1,
                        }}
                        viewport={{
                            once: true,
                        }}
                        transition={{
                            duration: 1.4,
                            ease: "easeOut",
                        }}
                        loading="lazy"
                        decoding="async"
                        className="
  w-full
  h-full
  object-cover
  object-center
  rounded-2xl
"
                    />
                </motion.div>

                {/* Content */}
                <motion.div
                    initial={{
                        opacity: 0,
                        x: 30,
                    }}
                    whileInView={{
                        opacity: 1,
                        x: 0,
                    }}
                    viewport={{
                        amount: 0.3,
                        once: true,
                    }}
                    transition={{
                        duration: 0.8,
                        ease: [0.22, 1, 0.36, 1],
                    }}
                    className="
  w-full
  min-w-0
  flex
  flex-col
  text-white
  py-2
  lg:py-4
"
                >
                    {/* Small Title */}
                    <p
                        className="
  text-[10px]
  min-[375px]:text-xs
  sm:text-sm
  tracking-[0.15em]
  sm:tracking-[0.2em]
  text-lime-300
  mb-3
  sm:mb-4
"
                    >
                        ○ {contactInfo.smallTitle}
                    </p>

                    {/* Title */}
                    <h2
                        className="
  w-full
  max-w-xl
  text-2xl
  min-[375px]:text-3xl
  sm:text-4xl
  lg:text-4xl
  xl:text-5xl
  font-semibold
  leading-[1.4]
  sm:leading-tight
  text-balance
  mb-4
  sm:mb-5
"
                    >
                        {contactInfo.bigTitle}
                    </h2>

                    {/* Description */}
                    <p
                        className="
  w-full
  max-w-lg
  text-xs
  min-[375px]:text-sm
  sm:text-base
  leading-7
  text-white/60
  mb-6
  sm:mb-8
  lg:mb-10
  text-pretty
"
                    >
                        {contactInfo.description}
                    </p>

                    {/* Contact Items */}
                    <div className="w-full flex flex-col">
                        {/* Phone */}
                        <motion.a
                            href={`tel:${contactInfo.phoneValue}`}
                            whileHover={{ x: 8 }}
                            transition={{ duration: 0.25 }}
                            className="
  group
  w-full
  min-w-0
  flex
  items-center
  justify-between
  gap-3
  sm:gap-4
  py-4
  sm:py-5
  border-b
  border-white/15
  cursor-pointer
"
                        >
                            <div className="min-w-0 flex items-center gap-3 sm:gap-4">
                                <div
                                    className="
  shrink-0
  w-9
  h-9
  sm:w-10
  sm:h-10
  flex
  items-center
  justify-center
  rounded-full
  bg-white/10
  text-lime-300
  group-hover:bg-lime-300
  group-hover:text-black
  transition-all
  duration-300
"
                                >
                                    <FiPhone />
                                </div>

                                <div className="min-w-0 flex-1">
                                    <p
                                        className="
  text-[11px]
  sm:text-xs
  text-white/40
  mb-1
"
                                    >
                                        {contactInfo.phone}
                                    </p>

                                    <p
                                        className="
  text-xs
  min-[375px]:text-sm
  sm:text-base
  break-all
"
                                    >
                                        {contactInfo.phoneValue}
                                    </p>
                                </div>
                            </div>

                            <FiArrowUpRight
                                className="
                                    shrink-0
                                    text-white/40
                                    group-hover:text-lime-300
                                    transition-colors
                                "
                            />
                        </motion.a>

                        {/* Phone2 */}
                        <motion.a
                            href={`tel:${contactInfo.phoneValue2}`}
                            whileHover={{ x: 8 }}
                            transition={{ duration: 0.25 }}
                            className="
  group
  w-full
  min-w-0
  flex
  items-center
  justify-between
  gap-3
  sm:gap-4
  py-4
  sm:py-5
  border-b
  border-white/15
  cursor-pointer
"
                        >
                            <div className="min-w-0 flex items-center gap-3 sm:gap-4">
                                <div
                                    className="
  shrink-0
  w-9
  h-9
  sm:w-10
  sm:h-10
  flex
  items-center
  justify-center
  rounded-full
  bg-white/10
  text-lime-300
  group-hover:bg-lime-300
  group-hover:text-black
  transition-all
  duration-300
"
                                >
                                    <FiPhone />
                                </div>

                                <div className="min-w-0 flex-1">
                                    <p
                                        className="
  text-[11px]
  sm:text-xs
  text-white/40
  mb-1
"
                                    >
                                        {contactInfo.phone}
                                    </p>

                                    <p
                                        className="
  text-xs
  min-[375px]:text-sm
  sm:text-base
  break-all
"
                                    >
                                        {contactInfo.phoneValue2}
                                    </p>
                                </div>
                            </div>

                            <FiArrowUpRight
                                className="
                                    shrink-0
                                    text-white/40
                                    group-hover:text-lime-300
                                    transition-colors
                                "
                            />
                        </motion.a>

                        {/* Address */}
                        <motion.a
                            href="https://nshn.ir/7b1dsCWJjgsE"
                            target="_blank"
                            rel="noopener noreferrer"
                            whileHover={{ x: 8 }}
                            transition={{ duration: 0.25 }}
                            className="
        group
        w-full
        min-w-0
        flex
        items-center
        justify-between
        gap-3
        sm:gap-4
        py-4
        sm:py-5
        border-b
        border-white/15
        cursor-pointer
    "
                        >
                            <div className="min-w-0 flex flex-1 items-center gap-3 sm:gap-4">

                                <div
                                    className="
                shrink-0
                w-9
                h-9
                sm:w-10
                sm:h-10
                flex
                items-center
                justify-center
                rounded-full
                bg-white/10
                text-lime-300
                group-hover:bg-lime-300
                group-hover:text-black
                transition-all
                duration-300
            "
                                >
                                    <FiMapPin />
                                </div>

                                <address className="min-w-0 flex-1">
                                    <p className="text-[11px] sm:text-xs text-white/40 mb-1">
                                        {contactInfo.address}
                                    </p>

                                    <p
                                        className="
                    text-xs
                    min-[375px]:text-sm
                    sm:text-base
                    leading-6
                    line-clamp-2
                    break-words
                "
                                    >
                                        {contactInfo.addressValue}
                                    </p>
                                </address>
                            </div>

                            <FiArrowUpRight
                                className="
            shrink-0
            text-white/40
            text-lg
            sm:text-xl
            group-hover:text-lime-300
            transition-colors
        "
                            />
                        </motion.a>
                    </div>
                </motion.div>
            </div>
        </div>
    );
}