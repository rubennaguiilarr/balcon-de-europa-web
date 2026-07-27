import { createFileRoute } from "@tanstack/react-router";
import { Toaster } from "@/components/ui/sonner";
import { Navbar } from "@/components/Navbar";
import { Hero } from "@/components/Hero";
import { Intro } from "@/components/Intro";
import { Experience } from "@/components/Experience";
import { Views } from "@/components/Views";
import { Menu } from "@/components/Menu";
import { Gallery } from "@/components/Gallery";
import { Surroundings } from "@/components/Surroundings";
import { Apartments } from "@/components/Apartments";
import { Testimonials } from "@/components/Testimonials";
import { Reservation } from "@/components/Reservation";
import { Contact } from "@/components/Contact";
import { FAQ } from "@/components/FAQ";
import { Footer } from "@/components/Footer";

const jsonLd = {
  "@context": "https://schema.org",
  "@type": "Restaurant",
  name: "Balcón de Maro",
  image: "/og-image.jpg",
  address: {
    "@type": "PostalAddress",
    streetAddress: "C/ Real, 2",
    addressLocality: "Maro",
    postalCode: "29787",
    addressRegion: "Málaga",
    addressCountry: "ES",
  },
  telephone: "+34672678018",
  servesCuisine: ["Mediterranean", "Spanish"],
  priceRange: "€€",
  openingHours: "Mo-Su 11:00-00:00",
  url: "/",
};

export const Route = createFileRoute("/")({
  head: () => ({
    meta: [
      { title: "Balcón de Maro | Restaurante con vistas al mar en Maro" },
      {
        name: "description",
        content:
          "Disfruta de tapas, desayunos, hamburguesas, cocina española y unas vistas únicas al Mediterráneo en Balcón de Maro, junto a la Cueva de Nerja.",
      },
      { property: "og:title", content: "Balcón de Maro | Restaurante con vistas al mar" },
      {
        property: "og:description",
        content:
          "Restaurante familiar en Maro con terraza y vistas al Mediterráneo. Cocina mediterránea, tapas, desayunos y cenas al atardecer.",
      },
      { property: "og:type", content: "restaurant" },
      { property: "og:url", content: "/" },
      { name: "twitter:card", content: "summary_large_image" },
    ],
    links: [{ rel: "canonical", href: "/" }],
    scripts: [
      { type: "application/ld+json", children: JSON.stringify(jsonLd) },
    ],
  }),
  component: Index,
});

function Index() {
  return (
    <main className="relative overflow-hidden bg-white text-[color:var(--ink)]">
      <Navbar />
      <Hero />
      <Intro />
      <Experience />
      <Views />
      <Menu />
      <Gallery />
      <Surroundings />
      <Apartments />
      <Testimonials />
      <Reservation />
      <Contact />
      <FAQ />
      <Footer />
      <Toaster position="top-center" />
    </main>
  );
}
