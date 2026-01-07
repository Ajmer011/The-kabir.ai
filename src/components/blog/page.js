"use client";

import { useState, useMemo } from "react";
import Link from "next/link";

/* ------------------ BLOG DATA ------------------ */

const BLOGS = [
  {
    id: 1,
    title: "Singapore in Lights – My July Getaway",
    excerpt: "Neon streets, skyline views, and a futuristic glow.",
    image: "https://firebasestorage.googleapis.com/v0/b/ecostory-site.firebasestorage.app/o/blogs%2Fhero%2F1755014114148_Screenshot_2025-08-12_at_9.21.18_PM-min_2.png?alt=media&token=b0ebf536-26af-4b76-aed5-f64015acf4b6",
    author: "Ankur",
    category: "Gateway",
    date: "2025-08-12",
    slug: "singapore-in-lights",
    featured: true,
  },
  {
    id: 2,
    title: "From Snowy Peaks to Sacred Shrines",
    excerpt: "Snow-covered paths, silence, and spiritual calm.",
    image: "https://firebasestorage.googleapis.com/v0/b/ecostory-site.firebasestorage.app/o/blogs%2Fhero%2F1754981149304_Screenshot_2025-08-12_at_12.14.49_PM.png?alt=media&token=4c0cde71-3b43-4072-8e28-f75bb2fd3a0e",
    author: "Jyoti",
    category: "Gateway",
    date: "2025-08-12",
    slug: "snowy-peaks",
    featured: true,
  },
  {
    id: 3,
    title: "Rahul at the Taj: A Journey Beyond Marble",
    excerpt: "Seeing the Taj through art, history, and silence.",
    image: "https://firebasestorage.googleapis.com/v0/b/ecostory-site.firebasestorage.app/o/blogs%2Fhero%2F1753952979129_Screenshot_2025-07-31_at_2.39.22_PM.png?alt=media&token=dd80d78d-1ba0-4a11-a0fa-8ff675bd11da",
    author: "Rahul",
    category: "Tomb",
    date: "2025-07-31",
    slug: "rahul-at-taj",
    featured: true,
  },

  /* LATEST ARTICLES */
  {
    id: 4,
    title: "Agra Fort: Power & Politics",
    excerpt: "How Agra Fort shaped Mughal administration.",
    image: "https://firebasestorage.googleapis.com/v0/b/ecostory-site.firebasestorage.app/o/blogs%2Fhero%2F1753950425409_Screenshot_2025-07-31_at_1.55.02_PM.png?alt=media&token=1c0f9ac0-106a-4bb2-871e-ea8f65eb5c37",
    author: "Rahul Verma",
    category: "Fort",
    date: "2024-04-20",
    slug: "agra-fort-history",
  },
  {
    id: 5,
    title: "Mughal Gardens Explained",
    excerpt: "Understanding Charbagh design philosophy.",
    image: "https://firebasestorage.googleapis.com/v0/b/ecostory-site.firebasestorage.app/o/blogs%2Fhero%2F1753943281596_Screenshot_2025-07-31_at_11.57.36_AM.png?alt=media&token=031ee884-0a09-47fc-88df-56749fd5d302",
    author: "Anjali Kapoor",
    category: "Garden",
    date: "2024-03-15",
    slug: "mughal-gardens",
  },
  {
    id: 6,
    title: "Fatehpur Sikri – The Lost Capital",
    excerpt: "Why Akbar abandoned Fatehpur Sikri.",
    image: "/fatehpur.jpg",
    author: "Amit Sharma",
    category: "Palace",
    date: "2024-02-01",
    slug: "fatehpur-sikri",
  },
];

/* ------------------ PAGE ------------------ */

export default function Blogs() {
  const [activeCategory, setActiveCategory] = useState("All");

  const categories = [
    "All",
    "Fort",
    "Garden",
    "Gateway",
    "Mosque",
    "Palace",
    "Temple",
    "Tomb",
  ];

  /* FILTER LOGIC (SINGLE SOURCE OF TRUTH) */
  const filteredBlogs = useMemo(() => {
    if (activeCategory === "All") return BLOGS;
    return BLOGS.filter(
      blog => blog.category === activeCategory
    );
  }, [activeCategory]);

  const featuredPosts = filteredBlogs.filter(b => b.featured);
  const latestArticles = filteredBlogs.filter(b => !b.featured);

  return (
    <div className="min-h-screen bg-white">

      {/* ================= HERO ================= */}
      <section className="bg-[#c2634b] text-white py-20 text-center">
        <h1 className="text-4xl font-bold mb-3">Our Blog</h1>
        <p className="opacity-90 mb-10">
          Discover stories, insights, and information about Agra’s cultural heritage
        </p>

       
         {/* Search Bar */}
    <div className="flex justify-center mb-12">
      <div className="flex w-full max-w-3xl bg-white rounded-full overflow-hidden shadow-lg">
        <input
          type="text"
          placeholder="Search articles..."
          className="flex-1 px-6 py-4 text-gray-700 outline-none"
        />
        <button className="bg-[#c5664c] px-6 flex items-center justify-center">
          🔍
        </button>
      </div>
    </div> 

        {/* CATEGORY FILTER */}
        <div className="flex flex-wrap justify-center gap-3">
          {categories.map(cat => (
            <button
              key={cat}
              onClick={() => setActiveCategory(cat)}
              className={`px-5 py-2 rounded-full text-sm font-medium transition
                ${
                  activeCategory === cat
                    ? "bg-white text-[#c2634b]"
                    : "bg-white/25 text-white hover:bg-white/40"
                }`}
            >
              {cat}
            </button>
          ))}
        </div>
      </section>

      {/* ================= FEATURED POSTS ================= */}
      {featuredPosts.length > 0 && (
        <section className="py-24">
          <div className="max-w-7xl mx-auto px-6 text-black">

            <div className="text-center mb-16 text-black">
              <h2 className="text-3xl font-bold">Featured Posts</h2>
              <div className="w-14 h-[3px] bg-[#c2634b] mx-auto mt-4" />
            </div>

            <div className="grid grid-cols-1 md:grid-cols-3 gap-12">
              {featuredPosts.map(post => (
                <article key={post.id}>
                  <img
                    src={post.image}
                    alt={post.title}
                    className="rounded-xl mb-6 w-full h-56 object-cover"
                  />

                  <span className="text-xs font-semibold text-[#c2634b] bg-[#fdeae4] px-3 py-1 rounded">
                    {post.category.toUpperCase()}
                  </span>

                  <h3 className="text-xl font-semibold mt-4 mb-2">
                    {post.title}
                  </h3>

                  <p className="text-sm text-gray-500 mb-3">
                    {new Date(post.date).toDateString()} · {post.author}
                  </p>

                  <p className="text-gray-700 mb-6">
                    {post.excerpt}
                  </p>

                  <Link
                    href={`/blogs/${post.slug}`}
                    className="text-[#c2634b] font-medium hover:underline"
                  >
                    Read More →
                  </Link>
                </article>
              ))}
            </div>
          </div>
        </section>
      )}

      {/* ================= LATEST ARTICLES ================= */}
     {/* ================= LATEST ARTICLES ================= */}
<section className="py-24 bg-white">
  <div className="max-w-7xl mx-auto px-6 text-black">

    {/* Heading */}
    <div className="text-center mb-16">
      <h2 className="text-3xl font-bold text-black">
        Latest Articles
      </h2>
      <div className="w-14 h-[3px] bg-[#c2634b] mx-auto mt-4" />
    </div>

    {/* Articles Grid */}
    <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-10">

      {/* 1 */}
      <article className="bg-white rounded-xl shadow-md hover:shadow-xl transition overflow-hidden">
        <img src="https://firebasestorage.googleapis.com/v0/b/ecostory-site.firebasestorage.app/o/blogs%2Fhero%2F1758703189439_Screenshot_2025-09-24_at_2.09.19_PM.png?alt=media&token=a4f6d1e3-ef68-4ce7-871a-1aa24f6c1f8d" className="h-52 w-full object-cover" />
        <div className="p-6">
          <span className="tag">GATEWAY</span>
          <h3 className="title">Serendipity & Sunsets: My Europe Journey</h3>
          <p className="meta">September 24, 2025 · Sai</p>
          <p className="desc">Brussels → Amsterdam → Berlin → Paris → Florence</p>
          <span className="read">Read More →</span>
        </div>
      </article>

      {/* 2 */}
      <article className="bg-white rounded-xl shadow-md hover:shadow-xl transition overflow-hidden">
        <img src="https://firebasestorage.googleapis.com/v0/b/ecostory-site.firebasestorage.app/o/blogs%2Fhero%2F1756193359121_Screenshot_2025-08-26_at_12.52.07_PM.png?alt=media&token=0b9f3b63-5199-4a7e-9479-165efea17597" className="h-52 w-full object-cover" />
        <div className="p-6">
          <span className="tag">GATEWAY</span>
          <h3 className="title">Journey to the Kondava Caves</h3>
          <p className="meta">August 28, 2025 · Deepak</p>
          <p className="desc">A trek through jungle trails and ancient caves.</p>
          <span className="read">Read More →</span>
        </div>
      </article>

      {/* 3 */}
      <article className="bg-white rounded-xl shadow-md hover:shadow-xl transition overflow-hidden">
        <img src="https://firebasestorage.googleapis.com/v0/b/ecostory-site.firebasestorage.app/o/blogs%2Fhero%2F1756189688986_Screenshot_2025-08-26_at_11.57.50_AM.png?alt=media&token=242dcb5f-63ac-425b-8e8e-4f4707ff0240" className="h-52 w-full object-cover" />
        <div className="p-6">
          <span className="tag">GATEWAY</span>
          <h3 className="title">A Cozy Escape to Kamshet</h3>
          <p className="meta">August 26, 2025 · Shubhee</p>
          <p className="desc">Monsoon magic with friends near tranquil lakes.</p>
          <span className="read">Read More →</span>
        </div>
      </article>

      {/* 4 */}
      <article className="bg-white rounded-xl shadow-md hover:shadow-xl transition overflow-hidden">
        <img src="https://firebasestorage.googleapis.com/v0/b/ecostory-site.firebasestorage.app/o/blogs%2Fhero%2F1755014114148_Screenshot_2025-08-12_at_9.21.18_PM-min_2.png?alt=media&token=b0ebf536-26af-4b76-aed5-f64015acf4b6" className="h-52 w-full object-cover" />
        <div className="p-6">
          <span className="tag">GATEWAY</span>
          <h3 className="title">Singapore in Lights – My July Getaway</h3>
          <p className="meta">August 12, 2025 · Ankur</p>
          <p className="desc">Neon streets, skyline views, futuristic glow.</p>
          <span className="read">Read More →</span>
        </div>
      </article>

      {/* 5 */}
      <article className="bg-white rounded-xl shadow-md hover:shadow-xl transition overflow-hidden">
        <img src="https://firebasestorage.googleapis.com/v0/b/ecostory-site.firebasestorage.app/o/blogs%2Fhero%2F1754981149304_Screenshot_2025-08-12_at_12.14.49_PM.png?alt=media&token=4c0cde71-3b43-4072-8e28-f75bb2fd3a0e" className="h-52 w-full object-cover" />
        <div className="p-6">
          <span className="tag">GATEWAY</span>
          <h3 className="title">From Snowy Peaks to Sacred Shrines</h3>
          <p className="meta">August 12, 2025 · Jyoti</p>
          <p className="desc">Winter silence and spiritual calm in the Himalayas.</p>
          <span className="read">Read More →</span>
        </div>
      </article>

      {/* 6 */}
      <article className="bg-white rounded-xl shadow-md hover:shadow-xl transition overflow-hidden">
        <img src="https://firebasestorage.googleapis.com/v0/b/ecostory-site.firebasestorage.app/o/blogs%2Fhero%2F1753952979129_Screenshot_2025-07-31_at_2.39.22_PM.png?alt=media&token=dd80d78d-1ba0-4a11-a0fa-8ff675bd11da" className="h-52 w-full object-cover" />
        <div className="p-6">
          <span className="tag">TOMB</span>
          <h3 className="title">Rahul at the Taj: A Journey Beyond Marble</h3>
          <p className="meta">July 31, 2025 · Rahul</p>
          <p className="desc">Seeing the Taj through art and history.</p>
          <span className="read">Read More →</span>
        </div>
      </article>

      {/* 7 */}
      <article className="bg-white rounded-xl shadow-md hover:shadow-xl transition overflow-hidden">
        <img src="https://firebasestorage.googleapis.com/v0/b/ecostory-site.firebasestorage.app/o/blogs%2Fhero%2F1753950425409_Screenshot_2025-07-31_at_1.55.02_PM.png?alt=media&token=1c0f9ac0-106a-4bb2-871e-ea8f65eb5c37" className="h-52 w-full object-cover" />
        <div className="p-6">
          <span className="tag">TOMB</span>
          <h3 className="title">A Weekend at the Taj Mahal</h3>
          <p className="meta">July 31, 2025 · Andy</p>
          <p className="desc">Smog, sunrise, and something eternal.</p>
          <span className="read">Read More →</span>
        </div>
      </article>

      {/* 8 */}
      <article className="bg-white rounded-xl shadow-md hover:shadow-xl transition overflow-hidden">
        <img src="https://firebasestorage.googleapis.com/v0/b/ecostory-site.firebasestorage.app/o/blogs%2Fhero%2F1753943281596_Screenshot_2025-07-31_at_11.57.36_AM.png?alt=media&token=031ee884-0a09-47fc-88df-56749fd5d302" className="h-52 w-full object-cover" />
        <div className="p-6">
          <span className="tag">TOMB</span>
          <h3 className="title">One Visit is Never Enough</h3>
          <p className="meta">July 31, 2025 · Priya Singh</p>
          <p className="desc">An unforgettable Taj journey with Kabir.</p>
          <span className="read">Read More →</span>
        </div>
      </article>

      {/* 9 */}
      <article className="bg-white rounded-xl shadow-md hover:shadow-xl transition overflow-hidden">
        <img src="https://firebasestorage.googleapis.com/v0/b/ecostory-site.firebasestorage.app/o/blogs%2Fhero%2F1748418042035_078212929Delhi_India_Gate_Main.jpg?alt=media&token=854aa7df-5346-4a43-91b5-66f796300803" className="h-52 w-full object-cover" />
        <div className="p-6">
          <span className="tag">UNCATEGORIZED</span>
          <h3 className="title">My Journey to India Gate</h3>
          <p className="meta">May 28, 2025 · Rahul</p>
          <p className="desc">An evening walk through memory and history.</p>
          <span className="read">Read More →</span>
        </div>
      </article>

    </div>
  </div>
</section>

{/* utility styles */}
<style jsx>{`
  .tag {
    display: inline-block;
    margin-bottom: 0.75rem;
    font-size: 0.75rem;
    font-weight: 600;
    color: #c2634b;
    background: #fdeae4;
    padding: 0.25rem 0.75rem;
    border-radius: 0.375rem;
  }
  .title {
    font-size: 1.05rem;
    font-weight: 600;
    margin-bottom: 0.5rem;
  }
  .meta {
    font-size: 0.8rem;
    color: #6b7280;
    margin-bottom: 0.75rem;
  }
  .desc {
    font-size: 0.875rem;
    color: #4b5563;
    margin-bottom: 1.25rem;
  }
  .read {
    font-size: 0.875rem;
    font-weight: 500;
    color: #c2634b;
    cursor: pointer;
  }
`}</style>

    </div>
  );
}
 