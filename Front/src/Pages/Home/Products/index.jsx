import React, { useEffect, useState } from 'react'
import { useTranslation } from 'react-i18next'
import { FiArrowDownRight } from 'react-icons/fi'
import { motion } from "motion/react";
import { Swiper, SwiperSlide } from "swiper/react";
import { Autoplay, Pagination, Navigation } from "swiper/modules";

import "swiper/css";
import "swiper/css/pagination";
import "swiper/css/navigation";
import { fetchData, resolveMediaUrl } from '../../../Utils/fetchData';
import Notify from '../../../Utils/Notify';
import { Link } from 'react-router-dom';
export default function Products() {

  const { t, i18n } = useTranslation()
  const langue = i18n.language;

  const [products, setProduct] = useState([])
  useEffect(() => {
    (async () => {
      const result = await fetchData(`/public/products?lang=${langue}`)
      if (!result.success) {
        Notify('error', 'خطا در بارگزاری محصولات')
      }
      setProduct(result.data)
    })()
  }, [langue])


  const product = t("product", {
    returnObjects: true
  })


  const items = products?.map((e, index) => {
    return (
      <SwiperSlide key={e._id}>
        <motion.article
          initial={{
            opacity: 0,
            y: 50,
            scale: 0.97
          }}
          whileInView={{
            opacity: 1,
            y: 0,
            scale: 1
          }}
          viewport={{
            amount: 0.15
          }}
          transition={{
            duration: 0.7,
            delay: index * 0.1,
            ease: [0.22, 1, 0.36, 1]
          }}
          className="
    product-container
    group
    relative
    h-full
    flex
    flex-col
    overflow-hidden
    rounded-3xl
     bg-linear-to-br
    from-[#102B43]
    via-[#0B2035]
    to-[#071626]
    border
    border-white/10
    hover:border-lime-400/40
    transition-colors
    duration-500
    cursor-pointer
  "
        >

          <Link to={`detail-product/${e._id}`}>
            {/* Image */}
            <div className="
  relative
  h-48
  min-[375px]:h-52
  sm:h-60
  md:h-64
  lg:h-72
  xl:h-76
  shrink-0
  overflow-hidden
  bg-[#0A1B2B]
  flex
  items-center
  justify-center
">

              <motion.img
                src={resolveMediaUrl(e.thumbnail)}
                loading='lazy'
                decoding='async'
                alt={e.name}
                className="
  
  inset-0
  w-full
  h-full
  object-contain
  select-none
  transition-transform
  duration-700
  ease-out
  group-hover:scale-105
"
                initial={{
                  scale: 1.08
                }}
                whileInView={{
                  scale: 1
                }}

                transition={{
                  duration: 1.2,
                  ease: "easeOut"
                }}
              />

              {/* Category */}
              <motion.span
                initial={{
                  opacity: 0,
                  x: 30
                }}
                whileInView={{
                  opacity: 1,
                  x: 0
                }}

                transition={{
                  duration: 0.2,
                  delay: 0.25 + index * 0.15
                }}
                className="
              absolute
              top-0
              right-6/12
              transform translate-6/12
              px-3
              py-1.5
              rounded-full
              bg-black/20
              backdrop-blur-md
              border
              border-white/10
              text-xs
              text-lime-400
              text-nowrap
            "
              >
                {e.categoryId?.name}
              </motion.span>

            </div>

            {/* Content */}
            <div className="
  text-container
  flex
  flex-col
  flex-1
  p-4
  min-[375px]:p-5
  sm:p-5
  lg:p-6
">

              {/* Small title */}
              <motion.p
                initial={{
                  opacity: 0,
                  y: 15
                }}
                whileInView={{
                  opacity: 1,
                  y: 0
                }}

                transition={{
                  duration: 0.2,
                  delay: 0.3 + index * 0.15
                }}
                className="
              text-[10px]
              sm:text-xs
              text-lime-400
              tracking-widest
              uppercase
              mb-3
            "
              >
                {e.model}
              </motion.p>

              {/* Title */}
              <motion.h3
                initial={{
                  opacity: 0,
                  y: 20
                }}
                whileInView={{
                  opacity: 1,
                  y: 0
                }}

                transition={{
                  duration: 0.2,
                  delay: 0.4 + index * 0.15
                }}
                className="
  text-lg
  min-[375px]:text-xl
  sm:text-2xl
  font-semibold
  mb-3
  leading-snug
  wrap-break-word
"
              >
                {e.name}
              </motion.h3>

              {/* Description */}
              <motion.p
                initial={{
                  opacity: 0,
                  y: 20
                }}
                whileInView={{
                  opacity: 1,
                  y: 0
                }}

                transition={{
                  duration: 0.2,
                  delay: 0.5 + index * 0.15
                }}
                className="
  text-xs
  sm:text-sm
  leading-6
  sm:leading-7
  text-white/50
  mb-5
  sm:mb-6
  max-w-full
  line-clamp-2
  wrap-break-word
"
              >
                {e.shortDescription}
              </motion.p>

              {/* Tags / Info */}
              <motion.div
                initial={{
                  opacity: 0,
                  y: 15
                }}
                whileInView={{
                  opacity: 1,
                  y: 0
                }}

                transition={{
                  duration: 0.2,
                  delay: 0.6 + index * 0.15
                }}
                className="
  flex
  flex-col
  gap-2
  mt-auto
  items-center
"
              >

                <div
                  className="
  max-w-full
  px-2.5
  sm:px-3
  py-1
  rounded-full
  bg-white/5
  border
  border-white/10
  text-[10px]
  sm:text-xs
  text-white/60
  wrap-break-word
  text-center
"
                >
                  {e.sku}
                </div>

                <div
                  className="
  max-w-full
  px-2.5
  sm:px-3
  py-1
  rounded-full
  bg-white/5
  border
  border-white/10
  text-[10px]
  sm:text-xs
  text-white/60
  break-words
"
                >
                  {e.brandId?.name}
                </div>

              </motion.div>

            </div>
          </Link>
        </motion.article>
      </SwiperSlide>
    )
  })
  return (
    <section className="
  w-full
  min-h-screen
  bg-[linear-gradient(120deg,#075C68_0%,#10515C_50%,#091D32_100%)]
  text-white
  px-4
  sm:px-6
  md:px-10
  lg:px-14
  xl:px-16
  2xl:px-20
  py-12
  sm:py-14
  lg:py-16
"
      aria-labelledby="products-heading"
    >

      {/* Header */}
      <motion.div
        initial="hidden"
        whileInView="visible"
        viewport={{
          once: true,
          amount: 0.3
        }}
        variants={{
          hidden: {},
          visible: {
            transition: {
              staggerChildren: 0.15
            }
          }
        }}
        className="
  flex
  flex-col
  gap-4
  sm:gap-5
  mb-8
  sm:mb-10
  lg:mb-12
  max-w-7xl
"
      >

        {/* Small Title */}
        <motion.p
          variants={{
            hidden: {
              opacity: 0,
              y: -25
            },
            visible: {
              opacity: 1,
              y: 0,
              transition: {
                duration: 0.6,
                ease: "easeOut"
              }
            }
          }}
          className="
  text-xs
  min-[375px]:text-sm
  sm:text-base
  text-lime-400
  font-medium
  tracking-wide
"
        >
          ○ {product.smallTitle}
        </motion.p>


        {/* Big Title */}
        <motion.h2
          id="products-heading"
          variants={{
            hidden: {
              opacity: 0,
              y: 30
            },
            visible: {
              opacity: 1,
              y: 0,
              transition: {
                duration: 0.7,
                ease: [0.22, 1, 0.36, 1]
              }
            }
          }}
          className="
  text-2xl
  min-[375px]:text-1xl
  sm:text-2xl
  lg:text-3xl
  xl:text-4xl
  font-semibold
  max-w-xl
  leading-[1.3]
  sm:leading-tight
  text-balance
"
        >
          {product.bigTitle}
        </motion.h2>


        {/* View All */}
        <Link to={'products'}>
          <motion.div
            variants={{
              hidden: {
                opacity: 0,
                x: -25
              },
              visible: {
                opacity: 1,
                x: 0,
                transition: {
                  duration: 0.6,
                  ease: "easeOut"
                }
              }
            }}
            whileHover={{
              x: 6
            }}
            className="
      flex
      items-center
      gap-2
      text-white/60
      hover:text-lime-400
      transition-colors
      duration-300
      cursor-pointer
      w-fit
    "
          >
            <p className="text-sm sm:text-base">
              {product.viewAll}
            </p>

            <motion.div
              whileHover={{
                rotate: -45
              }}
              transition={{
                duration: 0.25
              }}
            >
              <FiArrowDownRight className="text-lg" />
            </motion.div>
          </motion.div>
        </Link>
      </motion.div>
      {/* Products */}

      <Swiper
        dir="rtl"
        className="px-15!"
        slidesPerView={1}
        spaceBetween={16}
        loop={products?.length > 3}
        autoplay={{
          delay: 3000,
          disableOnInteraction: false,
          pauseOnMouseEnter: true,
        }}
        navigation
        modules={[Autoplay, Navigation]}
        breakpoints={{
          740: {
            slidesPerView: 2,
            spaceBetween: 16,
          },
          1024: {
            slidesPerView: 3,
            spaceBetween: 20,
          },
        }}
      >
        {items}
      </Swiper>

    </section>
  )
}
