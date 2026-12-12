import { useTranslation } from "react-i18next";

import Slider from "../../Components/HeroSection";
import Products from "./Products";
import ContactInfo from "./ContactInfo";
import Category from "./Category";

export default function Home() {
  const { t } = useTranslation();

  return (
    <>
      <title>{t("seo.home.title")}</title>

      <meta
        name="description"
        content={t("seo.home.description")}
      />

      <meta
        name="keywords"
        content={t("seo.home.keywords")}
      />

      <meta name="robots" content="index, follow" />

      <link
        rel="canonical"
        href="https://servatafrinanab.com/"
      />

      <meta property="og:type" content="website" />

      <meta
        property="og:site_name"
        content="ثروت آفرینان آب"
      />

      <meta
        property="og:title"
        content={t("seo.home.title")}
      />

      <meta
        property="og:description"
        content={t("seo.home.description")}
      />

      <meta
        property="og:url"
        content="https://servatafrinanab.com/"
      />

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