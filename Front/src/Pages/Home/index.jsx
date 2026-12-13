import { useTranslation } from "react-i18next";

import Slider from "../../Components/HeroSection";
import Products from "./Products";
import ContactInfo from "./ContactInfo";
import Category from "./Category";

export default function Home() {

  return (
    <>
      <title>ثروت آفرینان آب | تجهیزات آبیاری و راهکارهای نوین کشاورزی</title>

      <meta
        name="description"
        content="ثروت آفرینان آب؛ عرضه تجهیزات آبیاری قطره‌ای، بارانی و تحت فشار، پمپ و لوازم کشاورزی با مشاوره فنی."
      />

      <meta name="robots" content="index, follow, max-image-preview:large" />

      <link
        rel="canonical"
        href="https://servatafrinanab.com/"
      />

      <meta property="og:type" content="website" />
      <meta property="og:site_name" content="ثروت آفرینان آب" />
      <meta property="og:locale" content="fa_IR" />

      <meta
        property="og:title"
        content="ثروت آفرینان آب | تجهیزات آبیاری و راهکارهای نوین کشاورزی"
      />

      <meta
        property="og:description"
        content="ثروت آفرینان آب؛ عرضه تجهیزات آبیاری قطره‌ای، بارانی و تحت فشار، پمپ و لوازم کشاورزی با مشاوره فنی."
      />

      <meta property="og:url" content="https://servatafrinanab.com/" />

      <meta
        property="og:image"
        content="https://servatafrinanab.com/Logo.png"
      />
      <Slider />
      <Products />
      <Category />
      <ContactInfo />
    </>
  );
}