"use client";

import { useState } from "react";
import Link from "next/link";

const teamMembers = [
  {
    name: "Vivek Bist",
    role: "Director",
    bio: "Bringing over two decades of logistics and international business expertise.",
    imageUrl: "/vivek.jpeg",
  },
  {
    name: "Sagar Choudhary",
    role: "Director",
    bio: "8+ years of industry experience in historical research & documentation.",
    imageUrl: "/sagar.JPG",
  },
  {
    name: "TBD",
    role: "Technology Lead",
    bio: "We’re hiring! If you believe in our mission, let’s connect.",
    imageUrl: "/vikram.jpg",
  },
  {
    name: "YBD",
    role: "Content Curator",
    bio: "We’re hiring! If you believe in our mission, let’s connect.",
    imageUrl: "/priya.jpg",
  },
];

const testimonials = [
  {
    quote:
      "Project Kabir transformed my understanding of Agra's monuments. The historical context and stories they provide add so much depth to these already magnificent sites.",
    author: "Rahul Malhotra",
    role: "History Enthusiast",
  },
  {
    quote:
      "As a teacher, I've found Project Kabir to be an invaluable resource for educating students about our cultural heritage in an engaging way.",
    author: "Sunita Verma",
    role: "History Teacher",
  },
  {
    quote:
      "The interactive map feature made planning my visit to Agra so much easier, and the historical context enhanced my appreciation of each monument.",
    author: "James Wilson",
    role: "International Tourist",
  },
];

export default function About() {
  const [play, setPlay] = useState(false);

  return (
    <main className="overflow-hidden">
      {/* HERO */}
      <section
        className="relative py-32 text-center text-white bg-cover bg-center"
        style={{ backgroundImage: "url('/about-hero-bg.jpg')" }}
      >
        <div className="absolute inset-0 bg-black/60"></div>
        <div className="relative z-10 max-w-3xl mx-auto px-6">
          <h1 className="text-4xl md:text-6xl font-extrabold mb-4">
            Our Story
          </h1>
          <p className="text-lg md:text-xl opacity-90">
            Connecting the past with the present through digital storytelling
          </p>
        </div>
      </section>

      {/* MISSION */}
      <section className="py-20 bg-white text-center px-6">
        <div className="max-w-3xl mx-auto text-black">
          <h2 className="text-3xl font-bold mb-6">Our Mission</h2>
            <p>
        Project Kabir aims to bridge the gap between rich historical heritage and contemporary audiences by leveraging
        technology to create immersive, educational experiences. We believe that understanding our past is essential to
        appreciating our present and building our future.
      </p>
      <p>
        Through interactive maps, curated historical content, and engaging storytelling, we strive to make cultural
        heritage accessible to everyone—from local residents to international visitors, from students to scholars.
      </p>
          <p className="text-gray-600">
            We make cultural heritage accessible to students, scholars,
            locals, and global travelers.
          </p>
        </div>
      </section>

      {/* VISION & VALUES */}
      <section className="py-20 bg-gray-100 px-6">
        <div className="max-w-6xl mx-auto grid md:grid-cols-2 gap-12 text-black">
          <div>
            <h2 className="text-4xl font-bold mb-4 underline decoration-orange-600 decoration-4">Our Vision</h2>
            <p className="text-2xl text-gray-600 leading-relaxed">
             We envision a world where historical knowledge is democratized and made engaging through technology, where
            cultural heritage is preserved digitally for future generations, and where every monument tells its complete
            story to all who wish to listen.
            </p>
          </div>

          <div>
            <h2 className="text-4xl font-bold mb-6 underline decoration-orange-600 decoration-4">Our Values</h2>
            <ul className="space-y-4 text-gray-700">
              <li>🏛️ <strong>Preservation</strong> Documenting and digitally preserving our cultural heritage for future generations</li>
              <li>🔍 <strong>Accuracy</strong> Committing to historical accuracy and scholarly research in all our content</li>
              <li>🌐 <strong>Accessibility</strong>Making historical knowledge accessible to people of all backgrounds</li>
              <li>💡 <strong>Innovation</strong>Using technology to create engaging, interactive historical experiences</li>
            </ul>
          </div>
        </div>
      </section>

      {/* VIDEO */}
      <section className="py-20 bg-[#c2634b] text-white text-center px-6">
        <h2 className="text-3xl font-bold mb-4">
          Experience Project Kabir
        </h2>
        <p className="mb-8 opacity-90">
          Watch our introduction video
        </p>

        <div className="max-w-3xl mx-auto rounded-xl overflow-hidden shadow-lg">
          {!play ? (
            <div
              className="relative cursor-pointer"
              onClick={() => setPlay(true)}
            >
              <img src="/video-thumbnail.jpg" alt="Video" />
              <div className="absolute inset-0 flex items-center justify-center">
                <div className="w-20 h-20 bg-black/70 rounded-full flex items-center justify-center text-3xl">
                  ▶
                </div>
              </div>
            </div>
          ) : (
            <iframe
              className="w-full aspect-video"
              src="https://www.youtube.com/embed/dQw4w9WgXcQ?autoplay=1"
              allowFullScreen
            />
          )}
        </div>
      </section>

      {/* TEAM */}
      <section className="py-20 bg-white px-6">
        <h2 className="text-3xl font-bold text-center mb-12 text-black">
          Our Team
        </h2>

        <div className="max-w-6xl mx-auto grid sm:grid-cols-2 lg:grid-cols-4 gap-8 text-black">
          {teamMembers.map((m) => (
            <div
              key={m.name}
              className="border rounded-xl p-6 text-center shadow hover:shadow-lg transition"
            >
              <img
                src={m.imageUrl}
                alt={m.name}
                className="w-32 h-32 mx-auto rounded-full object-cover mb-4"
              />
              <h3 className="font-semibold text-lg">{m.name}</h3>
              <p className="text-[#c2634b]">{m.role}</p>
              <p className="text-sm text-gray-600 mt-2">{m.bio}</p>
            </div>
          ))}
        </div>
      </section>

      {/* TESTIMONIALS */}
      <section className="py-20 bg-gray-100 px-6">
        <h2 className="text-3xl font-bold text-center mb-12 text-black">
          What People Say
        </h2>

        <div className="max-w-6xl mx-auto grid md:grid-cols-3 gap-8 text-black">
          {testimonials.map((t, i) => (
            <div
              key={i}
              className="bg-white p-6 rounded-xl shadow"
            >
              <p className="italic mb-4">“{t.quote}”</p>
              <strong>{t.author}</strong>
              <p className="text-sm text-gray-500">{t.role}</p>
            </div>
          ))}
        </div>
      </section>

      {/* CTA */}
      <section className="py-20 bg-white text-center px-6">
        <h2 className="text-3xl font-bold mb-4 text-black">
          Join Us on this Journey
        </h2>
        <p className="mb-8 text-gray-600">
          Ready to explore rich heritage with us?
        </p>

        <div className="flex flex-col sm:flex-row justify-center gap-4">
          <Link
            href="/map"
            className="px-8 py-3 bg-[#c2634b] text-white rounded-full font-semibold"
          >
            Explore Sites
          </Link>
          <Link
            href="/contact"
            className="px-8 py-3 border border-[#c2634b] text-[#c2634b] rounded-full font-semibold"
          >
            Contact Us
          </Link>
        </div>
      </section>
    </main>
  );
}
