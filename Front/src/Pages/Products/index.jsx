import React, { useEffect, useState } from "react";

import { useTranslation } from "react-i18next";

import {
    FiArrowUpRight,
    FiSearch,
} from "react-icons/fi";

import { motion } from "motion/react";

import { fetchData, resolveMediaUrl } from "../../Utils/fetchData";

import Notify from "../../Utils/Notify";

import { Link, useLocation, useNavigate, useSearchParams } from "react-router-dom";
import ProductSkeleton from "../../Components/Skeleton/ProductSekeleton";

export default function Products() {
    const { t, i18n } = useTranslation();
    const lang = i18n.language;
    const navigate = useNavigate()
    const product = t("product", {
        returnObjects: true,
    });

    const [searchParams] = useSearchParams();

    const brand = searchParams.get("brand");
    const [products, setProducts] = useState([]);
    const [search, setSearch] = useState("");
    const location = useLocation()
    let footerLink = location.search.split('=')?.at(-1);



    const [activeBrand, setActiveBrand] = useState(
        brand || "all"
    );

    const [loading, setLoading] = useState(true);
    const [sort, setSort] = useState("order");
    const [category, setCategory] = useState()
    const [page, setPage] = useState(1);
    const [totalPage, setTotalPage] = useState(0);
    const [filterCat, setFilterCat] = useState()
    const LIMIT = 6;

    // ================= SYNC URL FILTERS =================

    useEffect(() => {

        setActiveBrand(brand || "all");

        setPage(1);

    }, [brand]);


    // categoryFilter


    useEffect(() => {
        (async () => {
            const result = await fetchData(`/public/product-categories?lang=${lang}`)
            console.log(result)
            if (result.success) {
                setCategory(result.data)
            } else {
                Notify('error', 'خطا در بارگزاری دسته بندی')
            }
        })()
    }, [lang])

    const items = category?.map((item, index) => {
        return (
            <button
                key={index}
                onClick={() => {
                    setFilterCat(item._id);
                    navigate('/products')
                }}
                className="px-5 py-2.5 rounded-xl text-xs font-medium cursor-pointer
            bg-white/[0.03] border border-white/10
            text-white/60 hover:text-lime-400
            hover:bg-lime-400/10 transition-all"
            >
                {item.name}
            </button>
        );
    });
    // ================= GET PRODUCTS =================

    useEffect(() => {

        const getProducts = async () => {

            setLoading(true);

            try {

                const params = new URLSearchParams();

                params.set("lang", lang);
                params.set("sort", sort);
                params.set("limit", LIMIT);
                params.set("page", page);


                // Search

                if (search.trim()) {

                    params.set(
                        "q",
                        search.trim()
                    );

                }

                if (filterCat) {
                    params.set('category', filterCat)
                }

                if (footerLink) {
                    params.set("category", footerLink)
                }



                // Brand

                if (activeBrand !== "all") {

                    params.set(
                        "brand",
                        activeBrand
                    );

                }


                const result = await fetchData(
                    `/public/products?${params.toString()}`
                );

                console.log(result)
                if (!result?.success) {

                    Notify(
                        "error",
                        "خطا در بارگزاری محصولات"
                    );

                    setProducts([]);

                    return;

                }


                setTotalPage(
                    Math.ceil(
                        result.meta.pagination.total / LIMIT
                    )
                );

                setProducts(
                    result?.data || []
                );


            } catch (error) {

                console.error(error);

                Notify(
                    "error",
                    "خطا در دریافت محصولات"
                );

                setProducts([]);

            } finally {

                setLoading(false);

            }

        };

        getProducts();

    }, [
        lang,
        sort,
        activeBrand,
        search,
        LIMIT,
        page,
        filterCat,
        footerLink
    ]);




    return (


        <main className="w-full min-h-screen bg-[#080d14] text-white">
            <title>{t("seo.products.title")}</title>

            <meta
                name="description"
                content={t("seo.products.description")}
            />

            <meta name="robots" content="index, follow" />

            <link
                rel="canonical"
                href="https://servatafrinanab.com/products"
            />

            <meta property="og:type" content="website" />

            <meta
                property="og:site_name"
                content="ثروت آفرینان آب"
            />

            <meta
                property="og:title"
                content={t("seo.products.title")}
            />

            <meta
                property="og:description"
                content={t("seo.products.description")}
            />

            <meta
                property="og:url"
                content="https://servatafrinanab.com/products"
            />

            <meta
                property="og:image"
                content="https://servatafrinanab.com/Logo.png"
            />

            {/* ================= HERO ================= */}

            <section
                className="
        relative
        min-h-[55vh]
        flex
        items-center
        overflow-hidden
        border-b
        border-sky-300/15
    "
            >

                {/* Background */}

                <div
                    className="
            absolute
            inset-0
            bg-linear-to-br
            from-[#123B5A]
            via-[#0B2945]
            to-[#061B32]
        "
                />


                {/* Glow */}

                <div
                    className="
            absolute
            w-100
            h-100
            rounded-full
            bg-sky-400/15
            blur-[120px]
            -right-30
            top-10
        "
                />


                <motion.div
                    initial={{
                        opacity: 0,
                        y: 50,
                    }}
                    animate={{
                        opacity: 1,
                        y: 0,
                    }}
                    transition={{
                        duration: 0.8,
                        ease: [0.22, 1, 0.36, 1],
                    }}
                    className="
            relative
            z-10
            w-full
            max-w-7xl
            mx-auto
            px-6
            sm:px-10
            lg:px-16
            pt-32
            pb-20
        "
                >

                    {/* Small title */}

                    <p
                        className="
                text-[#A7FF21]
                text-xs
                tracking-[0.2em]
                mb-5
            "
                    >
                        ○ {product.smallTitle}
                    </p>


                    {/* Title */}

                    <h1
                        className="
                text-3xl
                sm:text-4xl
                lg:text-5xl
                font-semibold
                leading-tight
                max-w-3xl
                text-white
            "
                    >
                        {product.bigTitle}
                    </h1>


                    {/* Description */}

                    <p
                        className="
                mt-6
                max-w-2xl
                text-sm
                sm:text-base
                leading-7
                text-sky-100/70
            "
                    >
                        {product.description}
                    </p>

                </motion.div>

            </section>


            {/* ================= PRODUCTS ================= */}

            <section
                className="
    mx-auto
    px-6
    sm:px-10
    lg:px-20
    py-16
    bg-linear-to-br
    from-[#081F35]
    via-[#061626]
    to-[#050F1B]
"
            >

                {/* ================= FILTER ================= */}

                <motion.div
                    initial={{
                        opacity: 0,
                        y: 30,
                    }}
                    whileInView={{
                        opacity: 1,
                        y: 0,
                    }}
                    viewport={{
                        once: true,
                    }}
                    transition={{
                        duration: 0.6,
                    }}
                    className="
                        flex
                        flex-col
                        lg:flex-row
                        lg:items-center
                        lg:justify-between
                        gap-6
                        mb-12
                    "
                >

                    {/* Categories */}

                    <div
                        className="
                            flex
                            items-center
                            gap-2
                            flex-wrap
                            h-max
                        "
                    >




                        {/* All */}

                        <div className="w-full flex flex-wrap items-center gap-3">

                            <button onClick={() => setFilterCat(null)}
                                className="px-5 py-2.5 rounded-xl text-xs font-medium cursor-pointer
        bg-white/[0.03] border border-white/10
        text-white/60 hover:text-lime-400
        hover:bg-lime-400/10 transition-all"
                            >
                                {t('product.viewAll')}
                            </button>

                            {
                                items
                            }

                        </div>

                        {/* Categories */}



                    </div>


                    {/* Search + Sort */}

                    <div
                        className="
                            flex
                            flex-col
                            sm:flex-row
                            gap-3
                            w-full
                            lg:w-auto
                        "
                    >

                        {/* Search */}

                        <div
                            className="
                                relative
                                w-full
                                sm:w-64
                            "
                        >

                            <FiSearch
                                className="
                                    absolute
                                    right-4
                                    top-1/2
                                    -translate-y-1/2
                                    text-white/30
                                "
                            />

                            <input
                                type="text"
                                value={search}
                                onChange={(e) =>
                                    setSearch(
                                        e.target.value
                                    )
                                }
                                placeholder={t('product.searchPlaceholder')}
                                className="
                                    w-full
                                    h-11
                                    bg-white/5
                                    border
                                    border-white/10
                                    outline-none
                                    px-4
                                    pr-11
                                    text-sm
                                    text-white
                                    placeholder:text-white/30
                                    focus:border-lime-400/50
                                    transition-colors
                                    rounded-2xl
                                "
                            />

                        </div>


                        {/* Sort */}

                        <select
                            value={sort}
                            onChange={(e) =>
                                setSort(e.target.value)
                            }
                            className="
                                h-11
                                w-full
                                sm:w-44
                                bg-[#101720]
                                border
                                border-white/10
                                outline-none
                                px-3
                                text-sm
                                text-white/70
                                focus:border-lime-400/50
                                cursor-pointer
                                rounded-2xl
                                flex
                                items-center
                                justify-center
                            "
                        >

                            <option
                                value="order"
                                className="bg-[#101720]"
                            >
                                {t('product.sort.default')}
                            </option>

                            <option
                                value="newest"
                                className="bg-[#101720]"
                            >
                                {t('product.sort.newest')}
                            </option>

                            <option
                                value="oldest"
                                className="bg-[#101720]"
                            >
                                {t('product.sort.oldest')}
                            </option>

                            <option
                                value="name"
                                className="bg-[#101720]"
                            >
                                {t('product.sort.name')}
                            </option>

                        </select>

                    </div>

                </motion.div>


                {/* ================= LOADING ================= */}

                {loading && <ProductSkeleton />}


                {/* ================= PRODUCT GRID ================= */}

                {!loading &&
                    products?.length > 0 && (

                        <div
                            className="
                                grid
                                grid-cols-1
                                sm:grid-cols-2
                                lg:grid-cols-3
                                gap-6
                            "
                        >

                            {products.map(
                                (item, index) => (
                                    <Link to={`/detail-product/${item?._id}`} key={item?._id}>
                                        <motion.div
                                            initial={{
                                                opacity: 0,
                                                y: 50,
                                            }}
                                            whileInView={{
                                                opacity: 1,
                                                y: 0,
                                            }}
                                            viewport={{
                                                once: true,
                                                amount: 0.15,
                                            }}
                                            transition={{
                                                duration: 0.6,
                                                delay: index * 0.1,
                                            }}
                                            whileHover={{
                                                y: -8,
                                            }}
                                            className="
        cursor-pointer
        group
        relative
        overflow-hidden
        flex
        flex-col
        h-full
        bg-linear-to-br
        from-[#102B43]
        via-[#0B2035]
        to-[#071626]
        border
        border-sky-300/10
        hover:border-[#A7FF21]/50
        shadow-[0_10px_35px_rgba(0,15,35,0.25)]
        transition-all
        duration-500
    "
                                        >

                                            {/* Product Image */}

                                            <div
                                                className="
            relative
            h-72
            shrink-0
            overflow-hidden
            bg-[#0A1B2B]
            flex
            items-center
            justify-center
        "
                                            >

                                                <motion.img
                                                    src={resolveMediaUrl(item.thumbnail)}
                                                    alt={item?.name || ""}
                                                    whileHover={{
                                                        scale: 1.06,
                                                    }}
                                                    transition={{
                                                        duration: 0.6,
                                                    }}
                                                    className="
                w-full
                h-full
                object-contain
                p-5
                relative
                z-0
            "
                                                />

                                                {/* Overlay */}

                                                <div
                                                    className="
                absolute
                inset-0
                pointer-events-none
                bg-linear-to-t
                from-[#071626]/80
                via-transparent
                to-transparent
            "
                                                />

                                                {/* Category */}

                                                {(item?.category?.name || item?.category) && (
                                                    <span
                                                        className="
                    absolute
                    top-5
                    right-5
                    z-10
                    px-3
                    py-1.5
                    bg-[#061B32]/85
                    backdrop-blur-md
                    border
                    border-sky-300/20
                    text-[10px]
                    text-[#A7FF21]
                "
                                                    >
                                                        {item?.category?.name || item?.category}
                                                    </span>
                                                )}

                                            </div>


                                            {/* Content */}

                                            <div
                                                className="
            p-6
            flex
            flex-col
            flex-1
        "
                                            >

                                                {/* Name */}

                                                <h2
                                                    className="
                text-xl
                font-semibold
                leading-tight
                mb-4
                min-h-[3.5rem]
                line-clamp-2
                text-white
                group-hover:text-[#A7FF21]
                transition-colors
                duration-300
            "
                                                >
                                                    {item?.name}
                                                </h2>


                                                {/* Description */}

                                                <p
                                                    className="
                text-sm
                text-sky-100/55
                leading-7
                h-[5.25rem]
                line-clamp-3
                overflow-hidden
                mb-6
            "
                                                >
                                                    {item?.shortDescription || item?.description}
                                                </p>


                                                {/* Details */}

                                                <motion.div
                                                    whileHover={{
                                                        x: 5,
                                                    }}
                                                    className="
                mt-auto
                flex
                items-center
                gap-2
                text-xs
                font-semibold
                text-[#A7FF21]
                cursor-pointer
                w-fit
            "
                                                >
                                                    <FiArrowUpRight />
                                                    {t('product.viewDetails')}
                                                </motion.div>

                                            </div>

                                        </motion.div>
                                    </Link>
                                )
                            )}

                        </div>

                    )}


                {/* ================= PAGINATION ================= */}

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


                {/* ================= EMPTY ================= */}

                {!loading &&
                    products?.length === 0 && (

                        <div
                            className="
                                py-24
                                text-center
                                text-white/40
                            "
                        >
                            محصولی پیدا نشد.
                        </div>

                    )}

            </section>

        </main>
    );
}
