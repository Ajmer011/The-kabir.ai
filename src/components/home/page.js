"use client";

import { useEffect } from "react";
import Link from "next/link";

export default function HomePage() {
  useEffect(() => {
    setTimeout(() => {
      document
        .getElementById("loader")
        ?.classList.add("opacity-0", "pointer-events-none");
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
          <h1 className="text-5xl md:text-5xl font-extrabold mb-6">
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
      {/* ===== Explore Project Kabir Section ===== */}
<div className="w-full flex justify-center py-20 bg-white">
  <div className="max-w-7xl w-full px-6">
    
    {/* Heading */}
    <div className="text-center mb-14">
      <h2 className="text-4xl font-bold text-gray-900">
        Explore Project Kabir
      </h2>
      <div className="w-16 h-1 bg-orange-500 mx-auto my-4 rounded"></div>
      <p className="text-gray-600 text-lg max-w-2xl mx-auto">
        Connecting the past with the present through interactive exploration and cultural storytelling.
      </p>
    </div>

    {/* Cards */}
    <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-8">

      {/* Card 1 */}
      <div className="bg-white rounded-2xl shadow-md p-8 text-center transition hover:shadow-xl">
        <div className="w-16 h-16 mx-auto mb-6 flex items-center justify-center rounded-xl bg-orange-50 
                        transform transition duration-500 hover:rotate-y-180">
          ⏱️
        </div>
        <h3 className="text-xl font-semibold mb-3 text-gray-950">Historical Context</h3>
        <p className="text-gray-600">
          Understand the rich history behind Agra's monuments and their cultural significance.
        </p>
      </div>

      {/* Card 2 */}
      <div className="bg-white rounded-2xl shadow-md p-8 text-center transition hover:shadow-xl">
        <div className="w-16 h-16 mx-auto mb-6 flex items-center justify-center rounded-xl bg-orange-50 
                        transform transition duration-500 hover:rotate-y-180">
          🗺️
        </div>
        <h3 className="text-xl font-semibold mb-3  text-gray-950">Interactive Map</h3>
        <p className="text-gray-600">
          Navigate through an interactive map showcasing historical monuments and curated routes.
        </p>
      </div>

      {/* Card 3 */}
      <div className="bg-white rounded-2xl shadow-md p-8 text-center transition hover:shadow-xl">
        <div className="w-16 h-16 mx-auto mb-6 flex items-center justify-center rounded-xl bg-orange-50 
                        transform transition duration-500 hover:rotate-y-180">
          ✨
        </div>
        <h3 className="text-xl font-semibold mb-3  text-gray-950">Cultural Stories</h3>
        <p className="text-gray-600">
          Discover untold stories and the cultural heritage preserved within these monuments.
        </p>
      </div>

      {/* Card 4 */}
      <div className="bg-white rounded-2xl shadow-md p-8 text-center transition hover:shadow-xl">
        <div className="w-16 h-16 mx-auto mb-6 flex items-center justify-center rounded-xl bg-orange-50 
                        transform transition duration-500 hover:rotate-y-180">
          📱
        </div>
        <h3 className="text-xl font-semibold mb-3  text-gray-950">Mobile App</h3>
        <p className="text-gray-600">
          Continue exploring with our mobile app for an immersive on-the-go experience.
        </p>
      </div>

    </div>
  </div>
</div>
{/* ===== End Section ===== */}


      {/* TIMELINE */}
            {/* HISTORICAL TIMELINE (NEW DESIGN) */}
      <section className="py-24 bg-white">
       <div className="bg-white py-20 px-4">
  {/* Heading */}
  <div className="text-center mb-20">
    <h2 className="text-3xl font-semibold text-gray-800">
      Historical Timeline
    </h2>
    <div className="w-12 h-1 bg-orange-500 mx-auto mt-3 mb-4 rounded"></div>
    <p className="text-gray-500">
      Key moments in rich historical past
    </p>
  </div>

  {/* Timeline */}
  <div className="relative max-w-5xl mx-auto">
    {/* Center vertical line */}
    <div className="absolute left-1/2 top-0 h-full w-[2px] bg-gray-200 -translate-x-1/2"></div>

    {/* ===== ITEM 1 ===== */}
    <div className="relative flex items-center mb-24">
      <div className="w-1/2"></div>

      {/* Dot */}
      <div className="absolute left-1/2 -translate-x-1/2 z-10">
        <span className="block w-4 h-4 rounded-full bg-orange-500 border-4 border-orange-200"></span>
      </div>

      {/* Card */}
      <div className="w-1/2 pl-10">
        <div className="bg-white shadow-lg rounded-xl p-6 text-center">
          <p className="text-orange-500 font-semibold mb-2">1565</p>
          <h3 className="text-lg font-semibold text-gray-800 mb-3">
            Construction of Agra Fort Begins
          </h3>
          <p className="text-gray-600 text-sm">
            Emperor Akbar initiated the construction of the Agra Fort using red sandstone.
          </p>
        </div>
      </div>
    </div>

    {/* ===== ITEM 2 ===== */}
    <div className="relative flex items-center mb-24">
      {/* Card */}
      <div className="w-1/2 pr-10 flex justify-end">
        <div className="bg-white shadow-lg rounded-xl p-6 text-center max-w-md">
          <p className="text-orange-500 font-semibold mb-2">1631</p>
          <h3 className="text-lg font-semibold text-gray-800 mb-3">
            Taj Mahal Construction Begins
          </h3>
          <p className="text-gray-600 text-sm">
            Shah Jahan began building the Taj Mahal as a memorial to his wife Mumtaz Mahal.
          </p>
        </div>
      </div>

      {/* Dot */}
      <div className="absolute left-1/2 -translate-x-1/2 z-10">
        <span className="block w-4 h-4 rounded-full bg-orange-500 border-4 border-orange-200"></span>
      </div>

      <div className="w-1/2"></div>
    </div>

    {/* ===== ITEM 3 ===== */}
    <div className="relative flex items-center mb-24">
      <div className="w-1/2"></div>

      {/* Dot */}
      <div className="absolute left-1/2 -translate-x-1/2 z-10">
        <span className="block w-4 h-4 rounded-full bg-orange-500 border-4 border-orange-200"></span>
      </div>

      {/* Card */}
      <div className="w-1/2 pl-10">
        <div className="bg-white shadow-lg rounded-xl p-6 text-center">
          <p className="text-orange-500 font-semibold mb-2">1648</p>
          <h3 className="text-lg font-semibold text-gray-800 mb-3">
            Completion of Taj Mahal
          </h3>
          <p className="text-gray-600 text-sm">
            The main mausoleum of the Taj Mahal was completed after 17 years of construction.
          </p>
        </div>
      </div>
    </div>

    {/* ===== ITEM 4 ===== */}
    <div className="relative flex items-center">
      {/* Card */}
      <div className="w-1/2 pr-10 flex justify-end">
        <div className="bg-white shadow-lg rounded-xl p-6 text-center max-w-md">
          <p className="text-orange-500 font-semibold mb-2">1658</p>
          <h3 className="text-lg font-semibold text-gray-800 mb-3">
            Shah Jahan Imprisoned
          </h3>
          <p className="text-gray-600 text-sm">
            Shah Jahan was imprisoned in Agra Fort by his son Aurangzeb, where he spent his last years.
          </p>
        </div>
      </div>

      {/* Dot */}
      <div className="absolute left-1/2 -translate-x-1/2 z-10">
        <span className="block w-4 h-4 rounded-full bg-orange-500 border-4 border-orange-200"></span>
      </div>

      <div className="w-1/2"></div>
    </div>
  </div>
</div>

      </section>



            {/* EXPERIENCE THE GRANDEUR */}
      <section className="py-24 bg-gradient-to-r from-[#ffd1c1] to-[#ffbfa9]">
        <div className="max-w-7xl mx-auto px-6">
          <div className="grid grid-cols-1 md:grid-cols-2 items-center gap-14">
            
            {/* LEFT – IMAGE CARD */}
            <div className="bg-[#f9eeee] rounded-3xl shadow-2xl p-10 flex items-center justify-center">
              <img
                src="/taj_mahal.jpg"
                alt="Taj Mahal 3D"
                className="max-w-full hover:scale-105 transition-transform duration-500"
              />
            </div>

            {/* RIGHT – CONTENT */}
            <div>
              <h2 className="text-4xl font-bold text-black mb-4">
                Experience the Grandeur
              </h2>

              <div className="w-14 h-[3px] bg-[#c2634b] mb-6" />

              <p className="text-gray-700 text-lg max-w-md mb-8 leading-relaxed">
                Immerse yourself in the architectural marvels of India with our
                interactive guides and detailed histories of each monument.
              </p>

              <Link
                href="/map"
                className="inline-block px-8 py-4 bg-[#c2634b] text-white font-semibold rounded-md hover:bg-[#b55a44] transition"
              >
                Start Exploring
              </Link>
            </div>
          </div>
        </div>
      </section>


      {/* FEATURED MONUMENTS */}
      <section className="py-24 bg-white">
        <div className="max-w-7xl mx-auto px-6">
          <div className="text-center mb-16">
            <h2 className="text-4xl font-bold text-black">
              Featured Monuments
            </h2>
            <div className="w-14 h-[3px] bg-[#c2634b] mx-auto my-4" />
            <p className="text-gray-600">
              Explore iconic historical sites that define cultural landscape
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-10">
            {[
              {
                title: "Taj Mahal",
                location: "Agra, Uttar Pradesh",
                image: "/taj_mahal.jpg",
                desc:
                  "An ivory-white marble mausoleum built by Emperor Shah Jahan.",
              },
              {
                title: "Agra Fort",
                location: "Agra, Uttar Pradesh",
                image: "/agra_fort.jpg",
                desc:
                  "The main residence of the Mughal emperors until 1638.",
              },
              {
                title: "Fatehpur Sikri",
                location: "Near Agra, Uttar Pradesh",
                image: "/fatehpur.jpg",
                desc:
                  "Founded by Emperor Akbar and served briefly as Mughal capital.",
              },
            ].map((item) => (
              <div
                key={item.title}
                className="group bg-white rounded-2xl shadow-lg overflow-hidden hover:-translate-y-3 hover:shadow-2xl transition-all duration-300"
              >
                <div className="relative h-56 overflow-hidden">
                  <img
                    src={item.image}
                    alt={item.title}
                    className="w-full h-full object-cover group-hover:scale-110 transition-transform duration-500"
                  />
                  <span className="absolute top-4 right-4 bg-[#c2634b] text-white text-xs px-3 py-1 rounded">
                    Mughal Era
                  </span>
                </div>

                <div className="p-6">
                  <h3 className="text-xl font-semibold text-black mb-1">
                    {item.title}
                  </h3>
                  <p className="text-sm text-gray-500 mb-4">
                    📍 {item.location}
                  </p>
                  <p className="text-gray-600 text-sm">{item.desc}</p>

                  <div className="flex justify-between items-center mt-6 text-sm">
                    <span className="text-[#c2634b] font-medium cursor-pointer hover:underline">
                      View Details →
                    </span>
                    <span className="text-blue-600 cursor-pointer hover:underline">
                      Locate
                    </span>
                  </div>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* LATEST STORIES */}
      <section className="py-24 bg-gray-50">
        <div className="max-w-7xl mx-auto px-6">
          <div className="text-center mb-16">
            <h2 className="text-4xl font-bold text-black">
              Latest Stories
            </h2>
            <div className="w-14 h-[3px] bg-[#c2634b] mx-auto my-4" />
            <p className="text-gray-600">
              Explore our blog for historical insights and cultural tales
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-10">
            {[
              {
                title:
                  "The Untold Stories of Taj Mahal's Architecture",
                image: "/taj_architecture.jpg",
                tags: ["Architecture", "History"],
                date: "May 15, 2023",
                author: "Priya Singh",
                desc:
                  "Discover the hidden architectural details and symbolism within the world’s most famous mausoleum.",
              },
              {
                title:
                  "Cultural Influences on Mughal Monument Designs",
                image: "/mughal_designs.jpg",
                tags: ["Culture", "Architecture"],
                date: "April 22, 2023",
                author: "Rahul Verma",
                desc:
                  "Exploring how Persian, Indian, and Islamic traditions merged to shape Mughal identity.",
              },
              {
                title:
                  "A Day in the Life of Shah Jahan's Court",
                image: "/shahjahan_court.jpg",
                tags: ["History", "Lifestyle"],
                date: "March 10, 2023",
                author: "Anjali Kapoor",
                desc:
                  "Reimagining daily proceedings and cultural life inside the royal Mughal court.",
              },
            ].map((blog) => (
              <div
                key={blog.title}
                className="bg-white rounded-2xl shadow-lg overflow-hidden hover:-translate-y-3 hover:shadow-2xl transition-all duration-300"
              >
                <img
                  src={blog.image}
                  alt={blog.title}
                  className="h-56 w-full object-cover"
                />

                <div className="p-6">
                  <div className="flex gap-2 mb-4">
                    {blog.tags.map((tag) => (
                      <span
                        key={tag}
                        className="text-xs px-3 py-1 rounded bg-[#fdeae4] text-[#c2634b]"
                      >
                        {tag}
                      </span>
                    ))}
                  </div>

                  <h3 className="text-xl font-semibold text-black mb-3">
                    {blog.title}
                  </h3>

                  <p className="text-sm text-gray-500 mb-4">
                    {blog.date} · {blog.author}
                  </p>

                  <p className="text-gray-600 text-sm mb-6">
                    {blog.desc}
                  </p>

                  <span className="text-[#c2634b] font-medium cursor-pointer hover:underline">
                    Read More →
                  </span>
                </div>
              </div>
            ))}
          </div>

          <div className="text-center mt-14">
            <Link
              href="/blog"
              className="inline-block px-10 py-4 border border-[#c2634b] text-[#c2634b] rounded-md font-medium hover:bg-[#c2634b] hover:text-white transition"
            >
              View All Articles
            </Link>
          </div>
        </div>
      </section>

      {/* CTA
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
      </section> */}


            {/* TAKE KABIR WITH YOU */}
      <section className="py-24 bg-[#c2634b]">
        <div className="max-w-7xl mx-auto px-6">
          <div className="relative overflow-hidden rounded-3xl bg-gradient-to-br from-[#0f1115] via-[#141823] to-[#0b0d12] p-12 md:p-16 flex flex-col md:flex-row items-center gap-12">
            
            {/* LEFT CONTENT */}
            <div className="flex-1 text-white">
              <h2 className="text-4xl font-bold mb-6">
                Take Kabir With You
              </h2>
              <p className="text-gray-300 max-w-md mb-8 leading-relaxed">
                Download our mobile app to explore historical monuments on the go
                with guided tours, audio narrations, and interactive experiences.
              </p>

              <div className="flex gap-4">
                <img
                  src="/app_store.png"
                  alt="App Store"
                  className="h-12 cursor-pointer hover:scale-105 transition"
                />
                <img
                  src="/playstore_badge.png"
                  alt="Google Play"
                  className="h-12 cursor-pointer hover:scale-105 transition"
                />
              </div>
            </div>

            {/* RIGHT MOBILE MOCKUP */}
            <div className="relative flex-1 flex justify-center">
              <div className="relative w-[220px] md:w-[260px] rotate-6">
                <img
                  src="https://cdn.dribbble.com/userupload/42004042/file/original-a6c87713eb94d004ee47b534492073d7.gif"
                  alt="Mobile App Preview"
                  className="rounded-3xl shadow-2xl"
                />
                <div className="absolute -inset-4 bg-[#c2634b]/20 blur-3xl -z-10" />
              </div>
            </div>
          </div>
        </div>
      </section>


      {/* FOOTER STRIP */}
      <div className="h-10 bg-[#c2634b]" />
    </>
  );
}
