"use client";

import { useState, useMemo } from "react";
import Link from "next/link";

/* ------------------ DUMMY BLOG DATA ------------------ */

const BLOGS = [
  {
    id: 1,
    title: "The Untold Stories of Taj Mahal",
    excerpt: "Discover hidden architectural symbolism and lesser-known stories behind the Taj Mahal.",
    image: "/taj.jpg",
    author: "Priya Singh",
    category: "History",
    date: "2024-05-12",
    slug: "taj-mahal-untold-stories",
  },
  {
    id: 2,
    title: "Agra Fort: Power & Politics",
    excerpt: "How Agra Fort shaped Mughal administration and imperial decisions.",
    image: "/agra-fort.jpg",
    author: "Rahul Verma",
    category: "Architecture",
    date: "2024-04-20",
    slug: "agra-fort-history",
  },
  {
    id: 3,
    title: "Mughal Gardens Explained",
    excerpt: "Understanding Charbagh design philosophy in Mughal monuments.",
    image: "/garden.jpg",
    author: "Anjali Kapoor",
    category: "Culture",
    date: "2024-03-15",
    slug: "mughal-gardens",
  },
  {
    id: 4,
    title: "Fatehpur Sikri – The Lost Capital",
    excerpt: "Why Akbar abandoned Fatehpur Sikri after only 14 years.",
    image: "/fatehpur.jpg",
    author: "Amit Sharma",
    category: "History",
    date: "2024-02-01",
    slug: "fatehpur-sikri",
  },
];

/* ------------------ MAIN COMPONENT ------------------ */

export default function Blogs() {
  const [search, setSearch] = useState("");
  const [category, setCategory] = useState("All");
  const [page, setPage] = useState(1);

  const POSTS_PER_PAGE = 6;

  const categories = ["All", ...new Set(BLOGS.map(b => b.category))];

  const filteredBlogs = useMemo(() => {
    return BLOGS.filter(blog => {
      const matchCategory = category === "All" || blog.category === category;
      const matchSearch =
        blog.title.toLowerCase().includes(search.toLowerCase()) ||
        blog.excerpt.toLowerCase().includes(search.toLowerCase());
      return matchCategory && matchSearch;
    });
  }, [search, category]);

  const totalPages = Math.ceil(filteredBlogs.length / POSTS_PER_PAGE);
  const paginatedBlogs = filteredBlogs.slice(
    (page - 1) * POSTS_PER_PAGE,
    page * POSTS_PER_PAGE
  );

  return (
    <div className="min-h-screen bg-gray-50">

      {/* HERO */}
      <section className="bg-[#c2634b] text-white py-20 text-center">
        <h1 className="text-4xl font-bold mb-4">Our Blog</h1>
        <p className="text-lg opacity-90 max-w-2xl mx-auto">
          Discover stories, insights, and history behind India’s heritage
        </p>

        {/* SEARCH */}
        <div className="mt-8 max-w-xl mx-auto flex bg-white rounded-full overflow-hidden shadow-lg">
          <input
            className="flex-1 px-5 py-3 text-black outline-none"
            placeholder="Search articles..."
            value={search}
            onChange={(e) => {
              setSearch(e.target.value);
              setPage(1);
            }}
          />
          <button className="bg-[#c2634b] px-6 text-white font-medium">
            Search
          </button>
        </div>

        {/* CATEGORIES */}
        <div className="flex flex-wrap justify-center gap-3 mt-6">
          {categories.map(cat => (
            <button
              key={cat}
              onClick={() => {
                setCategory(cat);
                setPage(1);
              }}
              className={`px-4 py-2 rounded-full text-sm transition
                ${category === cat
                  ? "bg-white text-[#c2634b] font-semibold"
                  : "bg-white/20 hover:bg-white/30"}`}
            >
              {cat}
            </button>
          ))}
        </div>
      </section>

      {/* BLOG LIST */}
      <section className="max-w-7xl mx-auto px-6 py-16">
        {paginatedBlogs.length === 0 && (
          <p className="text-center text-gray-500">No blogs found.</p>
        )}

        <div className="grid gap-8 sm:grid-cols-2 lg:grid-cols-3">
          {paginatedBlogs.map(blog => (
            <BlogCard key={blog.id} blog={blog} />
          ))}
        </div>

        {/* PAGINATION */}
        {totalPages > 1 && (
          <div className="flex justify-center items-center gap-3 mt-12">
            <button
              disabled={page === 1}
              onClick={() => setPage(p => p - 1)}
              className="px-4 py-2 border rounded disabled:opacity-40"
            >
              Prev
            </button>

            {Array.from({ length: totalPages }).map((_, i) => (
              <button
                key={i}
                onClick={() => setPage(i + 1)}
                className={`w-10 h-10 rounded border
                  ${page === i + 1
                    ? "bg-[#c2634b] text-white"
                    : "bg-white"}`}
              >
                {i + 1}
              </button>
            ))}

            <button
              disabled={page === totalPages}
              onClick={() => setPage(p => p + 1)}
              className="px-4 py-2 border rounded disabled:opacity-40"
            >
              Next
            </button>
          </div>
        )}
      </section>
    </div>
  );
}

/* ------------------ BLOG CARD ------------------ */

function BlogCard({ blog }) {
  return (
    <div className="bg-white rounded-xl shadow hover:shadow-lg transition overflow-hidden">
      <img
        src={blog.image}
        alt={blog.title}
        className="w-full h-52 object-cover"
      />

      <div className="p-6">
        <span className="text-xs uppercase text-[#c2634b] font-semibold">
          {blog.category}
        </span>

        <h3 className="text-xl font-bold mt-2 mb-2">
          {blog.title}
        </h3>

        <p className="text-gray-600 text-sm mb-4">
          {blog.excerpt}
        </p>

        <div className="flex justify-between items-center text-sm text-gray-500">
          <span>{blog.author}</span>
          <span>{new Date(blog.date).toLocaleDateString()}</span>
        </div>

        <Link
          href={`/blogs/${blog.slug}`}
          className="inline-block mt-4 text-[#c2634b] font-semibold hover:underline"
        >
          Read More →
        </Link>
      </div>
    </div>
  );
}
