// app/hakkimizda/page.tsx
import { Metadata } from "next";
import { SITE_CONFIG } from "@/lib/constants";
import AboutHero from "@/components/about/AboutHero";
import CtaBand from "@/components/shared/CtaBand";
import AboutStory from "@/components/about/AboutStory";
import AboutNarrative from "@/components/about/AboutNarrative";
import AboutValues from "@/components/about/AboutValues";
import AboutWorkshopGallery from "@/components/about/AboutWorkshopGallery";

export const metadata: Metadata = {
  title: `Hakkımızda | ${SITE_CONFIG.fullName}`,
  description:
    "Samsun'da boyasız göçük düzeltme hizmeti veriyoruz. 40 yılı aşkın meslek tecrübemizle, uygun hasarlarda aracınızın orijinal boyasını koruyoruz.",
  openGraph: {
    title: `Hakkımızda | ${SITE_CONFIG.name}`,
    description:
      "Samsun'da boyasız göçük düzeltme hizmeti veriyoruz. 40 yılı aşkın meslek tecrübemizle, uygun hasarlarda aracınızın orijinal boyasını koruyoruz.",
    images: [
      {
        url: "/images/about-og.jpg",
        width: 1200,
        height: 630,
        alt: "Vega PDR Hakkımızda",
      },
    ],
    type: "website",
  },
  alternates: {
    canonical: "/hakkimizda",
  },
};

export default function HakkimizdaPage() {
  return (
    <>
      <AboutHero />
      <AboutNarrative />
      <AboutStory />
      <AboutValues />
      <AboutWorkshopGallery />
      <CtaBand
        title="Aracınızdaki hasara birlikte bakalım."
        whatsappMessage="Merhaba, atölyeniz hakkında bilgi aldım. Aracımdaki hasar için fotoğraf gönderiyorum."
      />
    </>
  );
}
