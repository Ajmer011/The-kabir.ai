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
      "Project Kabir transformed my understanding of Agra's monuments.",
    author: "Rahul Malhotra",
    role: "History Enthusiast",
  },
  {
    quote:
      "An invaluable resource for teaching cultural heritage.",
    author: "Sunita Verma",
    role: "History Teacher",
  },
  {
    quote:
      "The interactive map enhanced my appreciation of monuments.",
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
        <div className="max-w-3xl mx-auto">
          <h2 className="text-3xl font-bold mb-6">Our Mission</h2>
          <p className="text-gray-600 mb-4">
            Project Kabir bridges historical heritage with contemporary
            audiences using immersive digital experiences.
          </p>
          <p className="text-gray-600">
            We make cultural heritage accessible to students, scholars,
            locals, and global travelers.
          </p>
        </div>
      </section>

      {/* VISION & VALUES */}
      <section className="py-20 bg-gray-100 px-6">
        <div className="max-w-6xl mx-auto grid md:grid-cols-2 gap-12">
          <div>
            <h2 className="text-3xl font-bold mb-4">Our Vision</h2>
            <p className="text-gray-600 leading-relaxed">
              A world where historical knowledge is preserved digitally,
              democratized, and shared through engaging technology.
            </p>
          </div>

          <div>
            <h2 className="text-3xl font-bold mb-6">Our Values</h2>
            <ul className="space-y-4 text-gray-700">
              <li>🏛️ <strong>Preservation</strong> – Cultural heritage protection</li>
              <li>🔍 <strong>Accuracy</strong> – Scholarly research</li>
              <li>🌐 <strong>Accessibility</strong> – Open to everyone</li>
              <li>💡 <strong>Innovation</strong> – Tech-driven storytelling</li>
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
        <h2 className="text-3xl font-bold text-center mb-12">
          Our Team
        </h2>

        <div className="max-w-6xl mx-auto grid sm:grid-cols-2 lg:grid-cols-4 gap-8">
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
        <h2 className="text-3xl font-bold text-center mb-12">
          What People Say
        </h2>

        <div className="max-w-6xl mx-auto grid md:grid-cols-3 gap-8">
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
        <h2 className="text-3xl font-bold mb-4">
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
