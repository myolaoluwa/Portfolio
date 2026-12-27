import { ProductFilms, ProductUGC } from "@/components/product-films";
import { Gallery } from "@/components/showroom";
import { Spotlights } from "@/components/spotlights";
import { pageMetadata } from "@/lib/seo-metadata";
export const metadata = pageMetadata({
  path: "/work",
  title: "Work — DelighTech",
  description:
    "Explore interactive app demos, publishing agency websites and author portfolios by DelighTech.",
});
export default function Work() {
  return (
    <main className="agency wrap block">
      <h1>Our work</h1>
      <Gallery full />
      <Spotlights full />
      <ProductFilms />
      <ProductUGC />
    </main>
  );
}
