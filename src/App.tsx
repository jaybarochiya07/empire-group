import { useState, useEffect } from "react";
import Navbar from "./components/layout/Navbar";
import Hero from "./components/home/Hero";
import ProductPreview from "./components/home/ProductPreview";
import AboutPreview from "./components/home/AboutPreview";
import ProductPage from "./components/pages/ProductPage";
import BlogPage from "./components/pages/BlogPage";
import ContactPage from "./components/pages/ContactPage";
import LicensePage from "./components/pages/LicensePage";
import WhyChooseUs from "./components/home/WhyChooseUs";
import GlobalSection from "./components/home/GlobalSection";
import CTASection from "./components/home/CTASection";
import Footer from "./components/layout/Footer";

function App() {
  const [currentView, setCurrentView] = useState("home");

  useEffect(() => {
    const handleHash = () => {
      const fullHash = window.location.hash.substring(1);
      const [path] = fullHash.split("?");
      if (["home", "product", "blog", "contact", "license"].includes(path)) {
        setCurrentView(path);
      } else {
        setCurrentView("home");
      }
    };
    window.addEventListener("hashchange", handleHash);
    handleHash(); // Initial execution
    return () => window.removeEventListener("hashchange", handleHash);
  }, []);

  return (
    <div className="min-h-screen bg-white text-neutral-dark overflow-x-hidden flex flex-col font-sans">
      {/* Sticky Header */}
      <Navbar />

      {/* Main View Area */}
      <main className="flex-grow">
        {currentView === "home" ? (
          <>
            {/* 1. Hero Section (includes floating stats) */}
            <Hero />

            {/* 2. Featured Products Grid */}
            <ProductPreview />

            {/* 4. About Preview Section (includes image slider carousel) */}
            <AboutPreview />

            {/* 5. Why Choose Us Grid */}
            <WhyChooseUs />

            {/* 6. Global Reach Map */}
            <GlobalSection />

            {/* 10. Call to Action Banner & Scrolling Marquee Ticker */}
            <CTASection />
          </>
        ) : currentView === "product" ? (
          <ProductPage />
        ) : currentView === "blog" ? (
          <BlogPage />
        ) : currentView === "contact" ? (
          <ContactPage />
        ) : currentView === "license" ? (
          <LicensePage />
        ) : (
          /* Blank Placeholder Page for other views */
          <div className="min-h-[70vh] bg-white flex flex-col items-center justify-center p-8 border-b border-neutral-dark/5">
            <div className="text-center max-w-md">
              <h1 className="font-serif text-3xl md:text-4xl font-bold text-primary mb-3 uppercase tracking-wider">
                {currentView}
              </h1>
              <div className="h-0.5 w-12 bg-accent mx-auto mb-6"></div>
              <p className="text-neutral-dark/45 text-sm font-sans tracking-wide">
                This page is blank for now. Select "Home" from the menu to return.
              </p>
            </div>
          </div>
        )}
      </main>

      {/* Footer */}
      <Footer />
    </div>
  );
}

export default App;
