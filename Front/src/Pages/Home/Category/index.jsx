import React, { useEffect, useState } from "react";

import {
  FiArrowRight,
  FiDroplet,
  FiTruck,
  FiLink,
} from "react-icons/fi";

import { motion } from "motion/react";

import { useTranslation } from "react-i18next";

import { fetchData, resolveMediaUrl } from "../../../Utils/fetchData";

import Notify from "../../../Utils/Notify";
import { Link } from "react-router-dom";
import HomeCategorySkeleton from "../../../Components/Skeleton/HomeCategorySkeleton";

export default function Category() {
  const { t, i18n } = useTranslation();

  const lang = i18n.language;

  const [categories, setCategories] = useState([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    (async () => {
      const result = await fetchData(
        `/public/product-categories?lang=${lang}`
      );

      if (!result?.success) {
        Notify("error", "خطا در بارگزاری دسته بندی ها");
        setLoading(false);
        return;
      }
      setLoading(false);
      setCategories(result?.data || []);
    })();
  }, [lang]);

  const category = t("category", {
    returnObjects: true,
  });

  return (
    <section
      className="
  w-full
  min-h-screen
  bg-[linear-gradient(120deg,#075C68_0%,#10515C_50%,#091D32_100%)]
  text-white
  px-4
  py-12
  min-[480px]:px-6
  sm:py-14
  md:px-8
  md:py-16
  lg:px-12
  lg:py-20
  xl:px-16
  2xl:px-20
  flex
  items-center
"
    >
      {/* ================= MAIN CONTAINER ================= */}

      <motion.div
        initial={{
          opacity: 0,
          y: 20,
        }}
        animate={{ opacity: 1, y: 0 }}
        transition={{
          duration: 0.45,
          ease: [0.22, 1, 0.36, 1],
        }}
        className="
          flex
          flex-col
          w-full
          max-w-7xl
          mx-auto
        "
      >
        {/* ================= HEADER ================= */}

        <div
          className="
  w-full
  max-w-2xl
  mb-8
  sm:mb-10
  lg:mb-14
"
        >
          {/* Small Title */}

          <motion.p
            initial={{
              opacity: 0,
              y: 12,
            }}
            animate={{
              opacity: 1,
              y: 0,
            }}
            transition={{
              duration: 0.35,
              delay: 0.08,
              ease: "easeOut",
            }}
            className="
  text-[10px]
  min-[375px]:text-xs
  sm:text-sm
  md:text-base
  text-lime-400
  font-medium
  tracking-[0.15em]
  sm:tracking-[0.2em]
  mb-3
  sm:mb-4
"
          >
            ○ {category.smallTitle}
          </motion.p>

          {/* Big Title */}

          <h2
            className="
  text-xl
  min-[375px]:text-1xl
  sm:text-2xl
  md:text-3xl
  lg:text-4xl
  font-semibold
  max-w-xl
  leading-[1.4]
  sm:leading-[1.7]

  mb-3
  sm:mb-5
"
          >
            {category.bigTitle}
          </h2>

          {/* Description */}

          <p
            className="
  text-[11px]
  min-[375px]:text-xs
  sm:text-sm
  md:text-base
  leading-6
  sm:leading-7
  text-white/60
  max-w-xl
  mb-4
  sm:mb-6
  text-pretty
"
          >
            {category.description}
          </p>

          {/* View All */}

          <Link to={"/categories"}>
            <motion.div
              whileHover={{
                x: 6,
              }}
              transition={{
                duration: 0.2,
              }}
              className="
  flex
  items-center
  gap-2
  w-fit
  text-lime-400
  text-[10px]
  sm:text-xs
  md:text-sm
  font-semibold
  tracking-wider
  cursor-pointer
"
            >
              <FiArrowRight />
              <span>{category.viewAll}</span>
            </motion.div>
          </Link>
        </div>

        {/* ================= CATEGORY CARDS ================= */}

        {loading ? (
          <div
            className="
  w-full
  grid
  grid-cols-1
  min-[480px]:grid-cols-2
  lg:grid-cols-3
  2xl:grid-cols-4
  gap-3
  min-[480px]:gap-4
  lg:gap-5
  2xl:gap-6
"
          >
            <HomeCategorySkeleton />
          </div>
        ) : (
          <motion.div
            key="categories-loaded"
            initial="hidden"
            animate="visible"
            variants={{
              hidden: {},
              visible: {
                transition: {
                  staggerChildren: 0.06,
                },
              },
            }}
            className="
  w-full
  grid
  grid-cols-1
  min-[480px]:grid-cols-2
  lg:grid-cols-3
  2xl:grid-cols-4
  gap-3
  min-[480px]:gap-4
  lg:gap-5
  2xl:gap-6
"
          >
            {categories?.map((item) => (
              <Link to={`/detail-categories/${item._id}`} key={item._id}>
                <motion.div
                  variants={{
                    hidden: {
                      opacity: 0,
                      y: 18,
                    },

                    visible: {
                      opacity: 1,
                      y: 0,
                      transition: {
                        duration: 0.35,
                        ease: [0.22, 1, 0.36, 1],
                      },
                    },
                  }}
                  whileHover={{
                    backgroundColor: "rgba(255,255,255,0.06)",
                  }}
                  transition={{
                    backgroundColor: {
                      duration: 0.2,
                    },
                  }}
                  className="
  group
  h-full
  min-w-0
  p-3
  min-[375px]:p-4
  sm:p-5
  lg:p-5
  2xl:p-6
  border
  border-white/15
  cursor-pointer
  transition-colors
  duration-300
  relative
  overflow-hidden
  flex
  flex-col
  rounded-xl
  sm:rounded-2xl
"
                >
                  {/* ================= IMAGE ================= */}

                  <div
                    className="
                  w-full
                  h-36
                  sm:h-40
                  md:h-44
                  lg:h-40
                  xl:h-44
                  mb-5
                  overflow-hidden
                  rounded-lg
                  bg-black/10
                  relative
                "
                  >
                    <img
                      src={resolveMediaUrl(item.image)}
                      alt={item.name}
                      loading="lazy"
                      decoding="async"
                      className="
                    w-full
                    h-full
                    object-contain
                    transition-transform
                    duration-500
                    ease-out
                    group-hover:scale-110
                  "
                    />

                    {/* Image Overlay */}

                    <div
                      className="
                    absolute
                    inset-0

                    bg-gradient-to-t
                    from-black/30
                    via-transparent
                    to-transparent

                    opacity-0
                    group-hover:opacity-100

                    transition-opacity
                    duration-300
                  "
                    />
                  </div>

                  {/* ================= TITLE ================= */}
                  <h3
                    className="
                  text-xs

                  sm:text-sm

                  font-medium

                  leading-6

                  mb-2

                  line-clamp-2

                  transition-colors
                  duration-300

                  group-hover:text-lime-300
                "
                  >
                    {item.name}
                  </h3>

                  {/* ================= DESCRIPTION ================= */}

                  <p
                    className="
                  sm:text-[14px]
                  leading-6
                  text-justify
                  text-white/50
                  line-clamp-3
                  mb-5
                "
                  >
                    {item.description}
                  </p>

                  {/* ================= ARROW ================= */}

                  <div
                    className="
                  mt-auto

                  w-7
                  h-7

                  rounded-full

                  flex
                  items-center
                  justify-center

                  border
                  border-white/10

                  text-lime-400

                  transition-all
                  duration-300

                  group-hover:bg-lime-400
                  group-hover:text-[#1643a0]
                  group-hover:border-lime-400

                  group-hover:translate-x-1
                "
                  >
                    <FiArrowRight
                      className="
                    text-xs
                  "
                    />
                  </div>

                  {/* ================= DECORATIVE GLOW ================= */}

                  <div
                    className="
                  absolute

                  -bottom-16
                  -right-16

                  w-32
                  h-32

                  rounded-full

                  bg-lime-400/10

                  blur-3xl

                  opacity-0

                  group-hover:opacity-100

                  transition-opacity
                  duration-300

                  pointer-events-none
                "
                  />
                </motion.div>
              </Link>
            ))}
          </motion.div>
        )}
      </motion.div>
    </section>
  );
}