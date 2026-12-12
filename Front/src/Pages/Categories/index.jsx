import React, { useEffect, useState } from "react";

import { motion } from "motion/react";

import {
  FiArrowUpRight,
  FiGrid,
  FiStar,
  FiChevronRight,
} from "react-icons/fi";

import { fetchData, resolveMediaUrl } from "../../Utils/fetchData";
import Notify from "../../Utils/Notify";

import { useTranslation } from "react-i18next";
import { Link, useNavigate } from "react-router-dom";
import CategorySkeleton from "../../Components/Skeleton/CategorySkeleton";

export default function Categories() {
  const LIMIT = 6
  const { i18n, t } = useTranslation();
  const lang = i18n.language;
  const [categories, setCategories] = useState([]);
  const [page, setPage] = useState(1)
  const [totalPage, setTotalPage] = useState()
  const [loading, setLoading] = useState(true)

  useEffect(() => {
    const getCategories = async () => {
      setLoading(true);

      try {
        const params = new URLSearchParams();

        params.set("page", page);
        params.set("limit", LIMIT);
        params.set("lang", lang);

        const result = await fetchData(
          `/public/product-categories?${params.toString()}`
        );

        if (!result?.success) {
          Notify("error", "خطا در دریافت دسته‌بندی‌ها");
          setCategories([]);
          return;
        }
        console.log(result)
        setTotalPage(
          Math.ceil(result.meta.pagination.total / LIMIT)
        );

        setCategories(result?.data || []);
      } catch (error) {
        console.error(error);

        Notify("error", "خطا در دریافت دسته‌بندی‌ها");
        setCategories([]);
      } finally {
        setLoading(false);
      }
    };

    getCategories();
  }, [lang, LIMIT, page]);


  const item = categories.map((item) => (

    <Link to={`/detail-categories/${item._id}`}>

      <article
        key={item._id}
        className="
        group
        relative
        overflow-hidden
        rounded-2xl
        border
        border-sky-300/10
        bg-linear-to-br
        from-[#102B43]
        via-[#0B2035]
        to-[#071626]
        cursor-pointer
        transition-all
        duration-500
        hover:border-sky-300/30
        hover:shadow-[0_15px_40px_rgba(0,20,45,0.35)]
    "
      >
        {/* IMAGE */}

        <div
          className="
            relative
            h-48
            overflow-hidden
            bg-[#0A1B2B]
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
                duration-700
                ease-out
                group-hover:scale-105
            "
          />

          {/* Dark Gradient */}

          <div
            className="
                absolute
                inset-0
                bg-linear-to-t
                from-[#071626]
                via-[#071626]/15
                to-transparent
            "
          />

          {/* Featured */}

          {item.isFeatured && (
            <div
              className="
                    absolute
                    top-4
                    left-4
                    flex
                    items-center
                    gap-1.5
                    px-2.5
                    py-1.5
                    rounded-full
                    bg-[#061B32]/85
                    backdrop-blur-md
                    border
                    border-sky-300/20
                    text-[10px]
                    text-[#A7FF21]
                "
            >
              <FiStar />
              {t("categoriesPage.card.featured")}
            </div>
          )}

          {/* Icon */}

          {item.icon && (
            <div
              className="
                    absolute
                    bottom-4
                    left-4
                    w-10
                    h-10
                    rounded-xl
                    overflow-hidden
                    border
                    border-sky-300/20
                    bg-[#061B32]/85
                    backdrop-blur-md
                    shadow-lg
                "
            >
              <img
                src={resolveMediaUrl(item.icon)}
                alt=""
                loading="lazy"
                decoding="async"
                className="
                        w-full
                        h-full
                        object-cover
                    "
              />
            </div>
          )}
        </div>

        {/* CONTENT */}

        <div className="p-5">

          {/* Name */}

          <div
            className="
                flex
                items-start
                justify-between
                gap-4
            "
          >
            <h3
              className="
                    text-base
                    sm:text-lg
                    font-semibold
                    leading-6
                    text-white
                    transition-colors
                    duration-300
                    group-hover:text-sky-300
                "
            >
              {item.name}
            </h3>

            <div
              className="
                    shrink-0
                    w-9
                    h-9
                    rounded-full
                    border
                    border-sky-300/15
                    flex
                    items-center
                    justify-center
                    text-sky-100/40
                    transition-all
                    duration-300
                    group-hover:bg-sky-400
                    group-hover:text-[#061B32]
                    group-hover:border-sky-400
                "
            >
              <FiArrowUpRight />
            </div>
          </div>

          {/* Description */}

          <p
            className="
                mt-3
                text-xs
                sm:text-sm
                leading-6
                text-sky-100/50
                line-clamp-3
            "
          >
            {item.description}
          </p>

          {/* Bottom */}

          <div
            className="
                mt-5
                pt-4
                border-t
                border-sky-300/10
                flex
                items-center
                justify-between
            "
          >
            <span
              className="
                    text-[10px]
                    uppercase
                    tracking-widest
                    text-sky-100/30
                "
            >
              {t("categoriesPage.card.explore")}
            </span>

            <FiChevronRight
              className="
                    text-sky-100/40
                    transition-all
                    duration-300
                    group-hover:translate-x-1
                    group-hover:text-sky-300
                "
            />
          </div>
        </div>

        {/* HOVER GLOW */}

        <div
          className="
            pointer-events-none
            absolute
            -bottom-20
            -right-20
            w-40
            h-40
            rounded-full
            bg-sky-400/10
            blur-3xl
            opacity-0
            group-hover:opacity-100
            transition-opacity
            duration-500
        "
        />
      </article>

    </Link>

  ))

  return (
    <main className="
    min-h-screen
    bg-linear-to-br
    from-[#0B2945]
    via-[#071A2D]
    to-[#050F1B]
    text-white
">


      <title>{t("seo.categories.title")}</title>

      <meta
        name="description"
        content={t("seo.categories.description")}
      />

      <meta
        name="robots"
        content="index, follow"
      />

      <link
        rel="canonical"
        href="https://servatafrinanab.com/categories"
      />

      <meta
        property="og:type"
        content="website"
      />

      <meta
        property="og:site_name"
        content="ثروت آفرینان آب"
      />

      <meta
        property="og:title"
        content={t("seo.categories.title")}
      />

      <meta
        property="og:description"
        content={t("seo.categories.description")}
      />

      <meta
        property="og:url"
        content="https://servatafrinanab.com/categories"
      />

      <meta
        property="og:image"
        content="https://servatafrinanab.com/Logo.png"
      />

      {/* =====================================================
          HERO
      ===================================================== */}

      <section
        className="
          relative
          overflow-hidden
          pt-32
          pb-16
          px-5
          sm:px-8
          lg:px-16
          xl:px-24
        "
      >

        {/* Background Glow */}

        <div
          className="
            pointer-events-none
            absolute
            -top-40
            right-0
            w-96
            h-96
            rounded-full
            bg-lime-400/10
            blur-[120px]
          "
        />

        <div
          className="
            pointer-events-none
            absolute
            bottom-0
            left-0
            w-72
            h-72
            rounded-full
            bg-blue-500/5
            blur-[100px]
          "
        />

        <div className="relative max-w-7xl mx-auto">

          <motion.div
            initial={{
              opacity: 0,
              y: 25,
            }}
            animate={{
              opacity: 1,
              y: 0,
            }}
            transition={{
              duration: 0.5,
              ease: [0.22, 1, 0.36, 1],
            }}
          >

            {/* Small Title */}

            <div
              className="
                flex
                items-center
                gap-2
                mb-5
                text-lime-400
                text-[10px]
                sm:text-xs
                font-medium
                tracking-[0.2em]
                uppercase
              "
            >

              <span
                className="
                  w-2
                  h-2
                  rounded-full
                  bg-lime-400
                  shadow-[0_0_12px_rgba(163,230,53,0.7)]
                "
              />

              {t("categoriesPage.hero.label")}

            </div>

            {/* Title */}

            <h1
              className="
                max-w-3xl
                text-3xl
                sm:text-4xl
                md:text-5xl
                lg:text-6xl
                font-semibold
                leading-[1.1]
                tracking-tight
              "
            >

              {t("categoriesPage.hero.title")}

              <span className="text-lime-400">
                {" "}
                {t("categoriesPage.hero.titleHighlight")}
              </span>

            </h1>

            {/* Description */}

            <p
              className="
                max-w-2xl
                mt-6
                text-sm
                sm:text-base
                leading-7
                text-white/45
              "
            >

              {t("categoriesPage.hero.description")}

            </p>

          </motion.div>

        </div>

      </section>


      {/* =====================================================
          CATEGORIES
      ===================================================== */}

      <section
        className="
          px-5
          sm:px-8
          lg:px-16
          xl:px-24
          pb-24
        "
      >

        <div className="max-w-7xl mx-auto">

          {/* Section Header */}

          <div
            className="
              flex
              flex-col
              sm:flex-row
              sm:items-end
              sm:justify-between
              gap-5
              mb-8
            "
          >

            <div>

              <div
                className="
                  flex
                  items-center
                  gap-2
                  text-white/40
                  text-xs
                "
              >

                <FiGrid />

                <span>
                  {t("categoriesPage.section.label")}
                </span>

              </div>

              <h2
                className="
                  mt-2
                  text-xl
                  sm:text-2xl
                  font-semibold
                "
              >

                {t("categoriesPage.section.title")}

              </h2>

            </div>

          </div>


          {/* =================================================
              GRID
          ================================================= */}

          <motion.div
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
              grid
              grid-cols-1
              sm:grid-cols-2
              lg:grid-cols-3
              gap-5
            "
          >


            {loading ? <CategorySkeleton count={6} /> : item}
          </motion.div>

        </div>
        <div className="mt-14 flex items-center justify-center gap-2">
          {Array.from({ length: totalPage }).map((_, index) => (
            <button
              key={index}
              onClick={() => setPage(index + 1)}
              className={`
                relative
                w-10
                h-10
                flex
                items-center
                justify-center
                text-sm
                font-medium
                border
                transition-all
                duration-300
                ${page === index + 1
                  ? `
                            bg-lime-400
                            text-black
                            border-lime-400
                            shadow-[0_0_20px_rgba(163,230,53,0.2)]
                        `
                  : `
                            bg-[#101720]
                            text-white/50
                            border-white/10
                            hover:text-lime-400
                            hover:border-lime-400/50
                            hover:bg-lime-400/5
                        `
                }
            `}
            >
              {index + 1}
            </button>
          ))}
        </div>
      </section>

    </main>
  );
}
