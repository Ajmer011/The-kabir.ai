"use client";

import { useState } from "react";

const faqItems = [
 {
    title: "What is Project Kabir?",
    content: "Project Kabir is an initiative to document and showcase the rich cultural and historical heritage of Agra through interactive digital experiences. We aim to make history accessible, engaging, and educational for everyone.",
    isOpen: true
  },
  {
    title: "Is the mobile app free to download?",
    content: "Yes, the Project Kabir mobile app is completely free to download and use. Some premium features may require in-app purchases, but all core functionalities are available at no cost."
  },
  {
    title: "Do I need to create an account to use the map feature?",
    content: "While basic map browsing is available to all visitors, creating a free account allows you to save favorite monuments, create custom routes, and share your experiences with others."
  },
  {
    title: "How accurate is the historical information provided?",
    content: "All historical content on Project Kabir is thoroughly researched and verified by our team of historians and cultural experts. We strive for historical accuracy while making the content accessible and engaging."
  },
  {
    title: "Can I contribute content to Project Kabir?",
    content: "Yes! We welcome contributions from historians, researchers, and cultural enthusiasts. Please contact us through the form on this page to discuss potential collaboration opportunities."
  },
  {
    title: "Are there guided tours available through the app?",
    content: "Yes, our mobile app offers several curated audio tours for different historical sites in Agra. These guided experiences provide historical context, stories, and navigation assistance as you explore."
  },
];

export default function ContactPage() {
  const [open, setOpen] = useState(0);

  return (
    <main>
      {/* HERO */}
      <section className="relative overflow-hidden bg-gradient-to-br from-[#c2634b] to-[#ad5541] text-white py-32 text-center">
        <div className="absolute inset-0 bg-[radial-gradient(circle_at_10%_20%,rgba(255,255,255,0.12),transparent_30%),radial-gradient(circle_at_90%_80%,rgba(255,255,255,0.12),transparent_30%)] animate-pulse" />
        <div className="relative z-10 max-w-3xl mx-auto px-6">
          <h1 className="text-4xl md:text-6xl font-extrabold mb-4">
            Get in Touch
          </h1>
          <p className="text-lg opacity-90">
            Have questions or feedback? We’d love to hear from you.
          </p>
        </div>
      </section>

      {/* CONTACT SECTION */}
      <section className="py-24 bg-white">
        <div className="max-w-7xl mx-auto grid lg:grid-cols-2 gap-12 px-6 text-black">
          {/* INFO */}
          <div className="bg-gradient-to-br from-white to-[#fcf9f8] rounded-3xl shadow-xl p-10 hover:-translate-y-1 transition">
            <h2 className="text-3xl font-bold mb-6 border-b-4 inline-block border-[#c2634b]">
              Contact Information
            </h2>

            <div className="space-y-6 mt-8 text-gray-700">
              <Info title="Phone" value="+91 91763 96060" />
              <Info title="Email" value="sagar@kabir-ai.com" />
              <Info
                title="Address"
                value="ECHOSTORY EXPERIENCES PVT LTD, Gurgaon, Haryana"
              />
              <Info
                title="Working Hours"
                value="Mon–Fri: 9AM–5PM | Sat: 10AM–2PM"
              />
            </div>

            {/* SOCIAL */}
            <div className="mt-10">
              <h3 className="text-xl font-semibold mb-4">Connect With Us</h3>
              <div className="flex gap-4">
                {["F", "T", "I", "Y"].map((s) => (
                  <div
                    key={s}
                    className="w-12 h-12 rounded-xl bg-[#c2634b]/15 text-[#c2634b] flex items-center justify-center font-bold hover:bg-[#c2634b] hover:text-white hover:-translate-y-1 transition"
                  >
                    {s}
                  </div>
                ))}
              </div>
            </div>
          </div>

          {/* FORM */}
          <div className="bg-gradient-to-br from-white to-[#fcf9f8] rounded-3xl shadow-xl p-10 hover:-translate-y-1 transition">
            <h2 className="text-3xl text-black font-bold mb-4 border-b-4 inline-block border-[#c2634b]">
              Send Us a Message
            </h2>

            <form className="space-y-4 mt-8">
              <Input label="Name" />
              <Input label="Phone" />
              <Input label="Subject" />
              <Textarea label="Message" />

              <button className="w-full py-3 rounded-full bg-[#c2634b] text-white font-semibold hover:bg-[#b55a44] transition">
                Send Message
              </button>
            </form>
          </div>
        </div>
      </section>

      {/* MAP */}
      <section className="relative">
        <div className="absolute inset-0 bg-gradient-to-b from-[#c2634b]/20 to-transparent pointer-events-none" />
        <iframe
          className="w-full h-[450px] grayscale hover:grayscale-0 transition"
          loading="lazy"
          src="https://www.google.com/maps?q=Agra&output=embed"
        />
      </section>

      {/* FAQ */}
      <section className="py-24 bg-gray-50">
        <h2 className="text-4xl font-bold text-center mb-12 text-black">
          Frequently Asked Questions
        </h2>

        <div className="max-w-3xl mx-auto px-6 space-y-4 text-black">
          {faqItems.map((f, i) => (
            <div
              key={i}
              className="bg-white rounded-xl shadow cursor-pointer"
              onClick={() => setOpen(open === i ? -1 : i)}
            >
              <div className="p-5 font-semibold flex justify-between">
                {f.title}
                <span>{open === i ? "−" : "+"}</span>
              </div>
              {open === i && (
                <div className="px-5 pb-5 text-gray-600">
                  {f.content}
                </div>
              )}
            </div>
          ))}
        </div>
      </section>
    </main>
  );
}

/* SMALL HELPERS */
function Info({ title, value }) {
  return (
    <div className="flex gap-4 items-start hover:bg-[#c2634b]/5 p-3 rounded-xl transition">
      <div className="w-12 h-12 rounded-xl bg-[#c2634b]/15 text-[#c2634b] flex items-center justify-center font-bold">
        ●
      </div>
      <div>
        <h4 className="font-semibold">{title}</h4>
        <p className="text-sm">{value}</p>
      </div>
    </div>
  );
}

function Input({ label }) {
  return (
    <div>
      <label className="text-sm font-medium">{label}</label>
      <input className="w-full mt-1 p-3 border rounded-md focus:ring-2 focus:ring-[#c2634b]/40 outline-none" />
    </div>
  );
}

function Textarea({ label }) {
  return (
    <div>
      <label className="text-sm font-medium">{label}</label>
      <textarea className="w-full mt-1 p-3 border rounded-md min-h-[120px] focus:ring-2 focus:ring-[#c2634b]/40 outline-none" />
    </div>
  );
}
