import Hero from "./ui/landing/hero";
import Navigation from "./ui/landing/navigationbar";
import Details from "./ui/landing/details";
import Blog from "./ui/landing/blog";
import Features from "./ui/landing/features";
import Footer from "./ui/landing/footer";
import Faq from "./ui/landing/faq";
import Accesories from "./ui/landing/accesories";
import TestimonialCarousel from "./ui/landing/testimonials";
import Pricing from "./ui/landing/pricing";
import Brands from "./ui/landing/brands";

export default function Home() {
  return (
    <>
      <div className="items-center justify-items-center min-h-screen p-4 pb-20 gap-16 sm:p-20 font-[family-name:var(--font-geist-sans)]">
        <main className="flex flex-col gap-8 row-start-2 items-center sm:items-start">
          <Navigation />
          <Hero />
        </main>
        <Details />
        <Features />
        <Accesories />
        <Pricing />
        <Blog />
        <Faq />
        <TestimonialCarousel />
        <Brands />
      </div>
      <Footer />
    </>
  );
}
