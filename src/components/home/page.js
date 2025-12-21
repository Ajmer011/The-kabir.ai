"use client";

import { useEffect } from "react";
import Link from "next/link";

export default function HomePage() {
  useEffect(() => {
    setTimeout(() => {
      document.getElementById("loader")?.classList.add("opacity-0", "pointer-events-none");
    }, 2000);
  }, []);

  return (
    <>
      {/* LOADER */}
      <div
        id="loader"
        className="fixed inset-0 z-[9999] flex items-center justify-center bg-white transition-opacity duration-700"
      >
        <h1 className="text-3xl font-bold text-[#c2634b] animate-pulse">
          Project Kabir
        </h1>
      </div>

      {/* HERO */}
      <section className="relative min-h-screen flex items-center justify-center text-white">
        <img
          src="/hero_background.jpg"
          className="absolute inset-0 w-full h-full object-cover"
          alt=""
        />
        <div className="absolute inset-0 bg-black/50" />

        <div className="relative z-10 max-w-4xl px-6 text-center">
          <h1 className="text-5xl md:text-6xl font-extrabold mb-6">
            Step Into History & Timeless Heritage
          </h1>
          <p className="text-lg md:text-xl mb-10 opacity-90">
            Discover hidden stories, cultural marvels, and India’s rich past.
          </p>

          <div className="flex flex-col sm:flex-row gap-4 justify-center">
            <Link
              href="/map"
              className="px-8 py-4 bg-[#c2634b] rounded-full font-semibold hover:bg-[#b55a44]"
            >
              Explore History
            </Link>
            <Link
              href="/about"
              className="px-8 py-4 border border-white rounded-full font-semibold hover:bg-white hover:text-black"
            >
              Learn More
            </Link>
          </div>
        </div>
      </section>

      {/* FEATURES */}
      <section className="py-24 bg-gray-50">
        <div className="max-w-7xl mx-auto px-6 text-center">
          <h2 className="text-4xl font-bold mb-16">
            Explore Project Kabir
          </h2>

          <div className="grid gap-10 sm:grid-cols-2 lg:grid-cols-4">
            {[
              "Historical Context",
              "Interactive Map",
              "Cultural Stories",
              "Mobile App",
            ].map((item) => (
              <div
                key={item}
                className="bg-white p-8 rounded-2xl shadow-lg hover:-translate-y-3 hover:shadow-2xl transition"
              >
                <h3 className="text-xl font-semibold mb-4">{item}</h3>
                <p className="text-gray-600">
                  Immersive storytelling with historical accuracy.
                </p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* TIMELINE */}
      <section className="py-24">
        <div className="max-w-5xl mx-auto px-6">
          <h2 className="text-4xl font-bold text-center mb-16">
            Historical Timeline
          </h2>

          <div className="space-y-10">
            {[
              ["1565", "Construction of Agra Fort Begins"],
              ["1631", "Taj Mahal Construction Begins"],
              ["1648", "Completion of Taj Mahal"],
              ["1658", "Shah Jahan Imprisoned"],
            ].map(([year, title]) => (
              <div key={year} className="flex gap-6">
                <div className="text-[#c2634b] font-bold text-xl w-20">
                  {year}
                </div>
                <div>
                  <h3 className="font-semibold text-lg">{title}</h3>
                  <p className="text-gray-600">
                    Key milestone in Mughal history.
                  </p>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* CTA */}
      <section className="py-24 bg-gradient-to-r from-[#ffb09c] to-[#ffd6cc] text-center">
        <h2 className="text-4xl font-bold mb-6">
          Experience the Grandeur
        </h2>
        <p className="max-w-2xl mx-auto text-lg mb-10">
          Immerse yourself in India’s architectural marvels.
        </p>
        <Link
          href="/map"
          className="inline-block px-10 py-4 rounded-full bg-[#c2634b] text-white font-semibold hover:bg-[#b55a44]"
        >
          Start Exploring
        </Link>
      </section>

      {/* FOOTER STRIP */}
      <div className="h-10 bg-[#c2634b]" />
    </>
  );
}
