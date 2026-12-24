import { useState } from "react";
import { Link } from "react-router-dom";
import {
  Search,
  BookOpen,
  ArrowRight,
  Clock,
  Calendar,
  AlertCircle,
  Filter,
  FileText
} from "lucide-react";
import Meta from "../components/Meta";
import { blogPosts, BlogPost } from "../data/blog";

export default function BlogPage() {
  const [searchQuery, setSearchQuery] = useState("");
  const [selectedCategory, setSelectedCategory] = useState("All");

  const categories = [
    "All",
    "Patient Safety & Surgery",
    "Pain Management",
    "Medical Expertise",
    "Patient Guide",
    "Anesthesia Types",
    "Recovery & Pain"
  ];

  const filteredPosts = blogPosts.filter((post) => {
    const matchesSearch =
      post.title.toLowerCase().includes(searchQuery.toLowerCase()) ||
      post.excerpt.toLowerCase().includes(searchQuery.toLowerCase()) ||
      post.category.toLowerCase().includes(searchQuery.toLowerCase());
    const matchesCategory =
      selectedCategory === "All" || post.category === selectedCategory;
    return matchesSearch && matchesCategory;
  });

  const blogSchema = {
    "@context": "https://schema.org",
    "@type": "CollectionPage",
    name: "Medical Articles & Patient Education Guides",
    description: "Doctor-authored clinical education guides on anesthesiology, chronic pain management, spinal blocks, and surgical recovery by Prof. Dr. M. H. M. Delwar Hossain.",
    publisher: {
      "@type": "Physician",
      name: "Brig. Gen. (Retd.) Prof. Dr. M. H. M. Delwar Hossain"
    },
    hasPart: blogPosts.map((p) => ({
      "@type": "BlogPosting",
      headline: p.title,
      description: p.excerpt,
      url: `https://drmhmdelwar.com/blog/${p.slug}`,
      datePublished: "2026-10-18"
    }))
  };

  return (
    <div className="space-y-14 lg:space-y-20 py-8">
      {/* DYNAMIC SEO META */}
      <Meta
        title="Medical Articles & Patient Guides | Prof. Dr. M. H. M. Delwar Hossain"
        description="Evidence-informed clinical guides on anesthesia safety, surgery preparation, chronic pain management, and post-operative recovery by Prof. Dr. M. H. M. Delwar Hossain."
        canonicalPath="/blog"
        keywords={[
          "anesthesia safety guide",
          "pre-anesthesia checkup dhaka",
          "chronic pain management bangladesh",
          "maxillary nerve block article",
          "spinal vs general anesthesia",
          "post surgical pain relief"
        ]}
        schema={blogSchema}
      />

      {/* 1. BLOG HEADER */}
      <section className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 text-center space-y-4">
        <div className="inline-flex items-center gap-2 text-xs font-semibold text-[#075B96] uppercase tracking-wider bg-[#EAF5F8] px-3 py-1.5 rounded-md">
          <BookOpen className="w-3.5 h-3.5" />
          <span>Patient Awareness & Clinical Insights</span>
        </div>

        <h1 className="text-3xl sm:text-4xl lg:text-5xl font-extrabold text-[#123B5D] tracking-tight">
          Medical Insights & Patient Guides
        </h1>

        <p className="text-base sm:text-lg text-[#718096] max-w-2xl mx-auto">
          Clear, doctor-written guides to help you understand anesthesia safety, prepare for surgical procedures, and manage chronic pain effectively.
        </p>

        {/* Search & Filter Toolbar */}
        <div className="max-w-3xl mx-auto pt-6 flex flex-col sm:flex-row gap-3">
          <div className="relative flex-1">
            <Search className="w-4 h-4 text-[#718096] absolute left-3.5 top-1/2 -translate-y-1/2" />
            <input
              type="text"
              value={searchQuery}
              onChange={(e) => setSearchQuery(e.target.value)}
              placeholder="Search by topic, symptom, or question..."
              className="w-full pl-10 pr-4 py-3 rounded-xl border border-slate-200 bg-white text-sm focus:outline-none focus:ring-2 focus:ring-[#075B96] shadow-2xs"
            />
          </div>

          <div className="flex items-center gap-2 overflow-x-auto pb-1 sm:pb-0">
            <Filter className="w-4 h-4 text-[#718096] shrink-0 hidden sm:block" />
            <select
              value={selectedCategory}
              onChange={(e) => setSelectedCategory(e.target.value)}
              className="px-3.5 py-3 rounded-xl border border-slate-200 bg-white text-xs font-medium text-[#243746] focus:outline-none focus:ring-2 focus:ring-[#075B96] shadow-2xs cursor-pointer"
            >
              {categories.map((c) => (
                <option key={c} value={c}>
                  {c === "All" ? "All Categories" : c}
                </option>
              ))}
            </select>
          </div>
        </div>
      </section>

      {/* 2. ARTICLES GRID - NO PICTURES AS REQUESTED */}
      <section className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        {filteredPosts.length === 0 ? (
          <div className="text-center py-16 bg-white rounded-2xl border border-slate-200 p-8 space-y-3">
            <p className="text-lg font-bold text-[#123B5D]">
              No articles found matching "{searchQuery}"
            </p>
            <p className="text-sm text-[#718096]">
              Try searching with different keywords or reset category filters.
            </p>
            <button
              type="button"
              onClick={() => {
                setSearchQuery("");
                setSelectedCategory("All");
              }}
              className="px-4 py-2 text-xs font-semibold text-white bg-[#075B96] rounded-lg mt-2"
            >
              Reset Filters
            </button>
          </div>
        ) : (
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6 sm:gap-8">
            {filteredPosts.map((post: BlogPost) => (
              <article
                key={post.slug}
                className="bg-white rounded-2xl border border-[#075B96]/15 p-7 shadow-xs hover:shadow-md hover:border-[#075B96]/30 transition-all duration-200 flex flex-col justify-between group"
              >
                <div className="space-y-4">
                  {/* Category & Metadata header without picture */}
                  <div className="flex items-center justify-between gap-2 text-xs">
                    <span className="text-[11px] font-bold text-[#075B96] bg-[#EAF5F8] px-2.5 py-1 rounded-md">
                      {post.category}
                    </span>
                    <div className="flex items-center gap-1.5 text-[#718096]">
                      <Clock className="w-3.5 h-3.5" />
                      <span>{post.readTime}</span>
                    </div>
                  </div>

                  {/* Body Content */}
                  <div className="space-y-2.5">
                    <h2 className="text-lg sm:text-xl font-bold text-[#123B5D] group-hover:text-[#075B96] transition-colors leading-snug">
                      <Link to={`/blog/${post.slug}`}>{post.title}</Link>
                    </h2>

                    <p className="text-xs sm:text-sm text-[#718096] leading-relaxed line-clamp-3">
                      {post.excerpt}
                    </p>
                  </div>
                </div>

                {/* Footer metadata without picture */}
                <div className="pt-5 mt-5 border-t border-slate-100 flex items-center justify-between text-xs">
                  <div className="flex items-center gap-1.5 text-[#718096]">
                    <Calendar className="w-3.5 h-3.5" />
                    <span>{post.publishedDate}</span>
                  </div>

                  <Link
                    to={`/blog/${post.slug}`}
                    className="inline-flex items-center gap-1.5 font-semibold text-[#075B96] hover:text-[#064877] transition-colors"
                  >
                    <span>Read Guide</span>
                    <ArrowRight className="w-3.5 h-3.5" />
                  </Link>
                </div>
              </article>
            ))}
          </div>
        )}
      </section>

      {/* 3. MEDICAL DISCLAIMER NOTICE */}
      <section className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="p-6 rounded-2xl bg-amber-50/70 border border-amber-200 flex items-start gap-3.5 text-xs text-[#243746]">
          <AlertCircle className="w-5 h-5 text-amber-600 shrink-0 mt-0.5" />
          <div className="space-y-1">
            <p className="font-bold text-amber-900">
              Medical & Clinical Information Disclaimer
            </p>
            <p className="text-amber-800/90 leading-relaxed">
              All articles published here are strictly for general informational and educational guidance. They do not constitute personalized medical advice, diagnosis, or treatment plans. Patients facing surgery or chronic pain symptoms should always arrange a direct in-person evaluation with a licensed physician.
            </p>
          </div>
        </div>
      </section>
    </div>
  );
}
