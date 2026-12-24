import { useParams, Link, Navigate } from "react-router-dom";
import {
  Calendar,
  Clock,
  ArrowLeft,
  Share2,
  AlertCircle,
  CheckCircle2,
  ArrowRight,
  MessageSquare
} from "lucide-react";
import Meta from "../components/Meta";
import { blogPosts, BlogPost } from "../data/blog";
import { doctorData } from "../data/doctor";
import { getWhatsAppBookingUrl } from "../utils/whatsapp";
import { useState } from "react";

export default function BlogDetailPage() {
  const { slug } = useParams<{ slug: string }>();
  const [copied, setCopied] = useState(false);

  const post = blogPosts.find((p) => p.slug === slug);

  if (!post) {
    return <Navigate to="/blog" replace />;
  }

  const relatedPosts = blogPosts
    .filter(
      (p) =>
        post.relatedSlugs?.includes(p.slug) ||
        (p.slug !== post.slug && p.category === post.category)
    )
    .slice(0, 3);

  const handleShare = () => {
    if (navigator.share) {
      navigator.share({
        title: post.title,
        text: post.excerpt,
        url: window.location.href
      });
    } else {
      navigator.clipboard.writeText(window.location.href);
      setCopied(true);
      setTimeout(() => setCopied(false), 3000);
    }
  };

  const articleSchema = {
    "@context": "https://schema.org",
    "@type": "BlogPosting",
    headline: post.title,
    description: post.excerpt,
    datePublished: "2026-10-18",
    dateModified: "2026-10-18",
    author: {
      "@type": "Person",
      name: "Brig. Gen. (Retd.) Prof. Dr. M. H. M. Delwar Hossain",
      jobTitle: "Senior Anesthesiologist & Critical Care Specialist"
    },
    publisher: {
      "@type": "Physician",
      name: "Brig. Gen. (Retd.) Prof. Dr. M. H. M. Delwar Hossain"
    },
    mainEntityOfPage: {
      "@type": "WebPage",
      "@id": `https://drmhmdelwar.com/blog/${post.slug}`
    }
  };

  const whatsAppAppointmentUrl = getWhatsAppBookingUrl({
    serviceTitle: `Inquiry regarding article: ${post.title}`
  });

  return (
    <div className="py-8 space-y-12">
      {/* DYNAMIC SEO META */}
      <Meta
        title={`${post.title} | Prof. Dr. M. H. M. Delwar Hossain`}
        description={post.excerpt}
        canonicalPath={`/blog/${post.slug}`}
        ogType="article"
        publishedTime="2026-10-18T00:00:00Z"
        author={post.author.name}
        keywords={[
          post.category,
          "anesthesiology",
          "patient education",
          "Dhaka specialist",
          post.title
        ]}
        schema={articleSchema}
      />

      {/* 1. TOP BREADCRUMB & BACK TO BLOG */}
      <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8">
        <Link
          to="/blog"
          className="inline-flex items-center gap-2 text-xs font-semibold text-[#075B96] hover:text-[#064877] transition-colors group mb-6"
        >
          <ArrowLeft className="w-4 h-4 transition-transform group-hover:-translate-x-1" />
          <span>Back to All Health Articles</span>
        </Link>

        {/* Article Header (Clean Editorial Without Picture) */}
        <header className="space-y-4">
          <div className="flex flex-wrap items-center gap-3 text-xs">
            <span className="font-semibold text-[#075B96] bg-[#EAF5F8] px-3 py-1 rounded-md">
              {post.category}
            </span>
            <span className="flex items-center gap-1 text-[#718096]">
              <Calendar className="w-3.5 h-3.5" />
              <span>{post.publishedDate}</span>
            </span>
            <span aria-hidden="true" className="text-slate-300">
              ·
            </span>
            <span className="flex items-center gap-1 text-[#718096]">
              <Clock className="w-3.5 h-3.5" />
              <span>{post.readTime}</span>
            </span>
          </div>

          <h1 className="text-2xl sm:text-3xl lg:text-4xl font-extrabold text-[#123B5D] tracking-tight leading-tight">
            {post.title}
          </h1>

          <p className="text-base sm:text-lg text-[#718096] leading-relaxed">
            {post.excerpt}
          </p>

          {/* Author Block & Share Button */}
          <div className="pt-4 border-t border-slate-100 flex flex-wrap items-center justify-between gap-4">
            <div>
              <p className="text-sm font-bold text-[#123B5D]">
                {post.author.name}
              </p>
              <p className="text-xs text-[#718096]">{post.author.title}</p>
            </div>

            <button
              type="button"
              onClick={handleShare}
              className="inline-flex items-center gap-1.5 px-3.5 py-1.5 rounded-lg border border-slate-200 bg-white text-xs font-medium text-[#243746] hover:bg-slate-50 transition-colors cursor-pointer"
            >
              <Share2 className="w-3.5 h-3.5 text-[#075B96]" />
              <span>{copied ? "Link Copied!" : "Share Article"}</span>
            </button>
          </div>
        </header>
      </div>

      {/* 2. MAIN ARTICLE BODY - PICTURE FREE */}
      <article className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="bg-white rounded-3xl p-6 sm:p-10 lg:p-12 border border-[#075B96]/15 shadow-xs space-y-8">
          {/* Key Takeaways Box */}
          {post.summaryPoints && post.summaryPoints.length > 0 && (
            <div className="p-6 rounded-2xl bg-[#EAF5F8]/60 border border-[#075B96]/20 space-y-3">
              <h3 className="text-xs font-bold uppercase tracking-wider text-[#075B96]">
                Key Clinical Takeaways:
              </h3>
              <ul className="space-y-2">
                {post.summaryPoints.map((point, idx) => (
                  <li
                    key={idx}
                    className="flex items-start gap-2.5 text-xs sm:text-sm text-[#243746]"
                  >
                    <CheckCircle2 className="w-4 h-4 text-[#07866B] shrink-0 mt-0.5" />
                    <span>{point}</span>
                  </li>
                ))}
              </ul>
            </div>
          )}

          {/* Introduction */}
          <div className="prose max-w-none text-base sm:text-lg text-[#243746] leading-relaxed font-normal">
            <p>{post.content.introduction}</p>
          </div>

          {/* Structured Sections */}
          <div className="space-y-8 pt-2">
            {post.content.sections.map((section, idx) => (
              <section key={idx} className="space-y-3">
                <h2 className="text-xl sm:text-2xl font-bold text-[#123B5D] tracking-tight">
                  {section.heading}
                </h2>

                {section.paragraphs.map((p, pIdx) => (
                  <p
                    key={pIdx}
                    className="text-sm sm:text-base text-[#243746]/90 leading-relaxed"
                  >
                    {p}
                  </p>
                ))}

                {section.bulletPoints && section.bulletPoints.length > 0 && (
                  <ul className="space-y-2 pt-2">
                    {section.bulletPoints.map((b, bIdx) => (
                      <li
                        key={bIdx}
                        className="flex items-start gap-2.5 text-xs sm:text-sm text-[#243746]"
                      >
                        <span className="w-1.5 h-1.5 rounded-full bg-[#008C9A] mt-2 shrink-0" />
                        <span>{b}</span>
                      </li>
                    ))}
                  </ul>
                )}
              </section>
            ))}
          </div>

          {/* Conclusion */}
          <div className="pt-6 border-t border-slate-100 space-y-2">
            <h3 className="text-base sm:text-lg font-bold text-[#123B5D]">
              Consultant's Conclusion
            </h3>
            <p className="text-sm sm:text-base text-[#243746]/90 leading-relaxed">
              {post.content.conclusion}
            </p>
          </div>

          {/* Medical Disclaimer */}
          <div className="p-4 rounded-xl bg-slate-50 border border-slate-200 flex items-start gap-3 text-xs text-[#718096]">
            <AlertCircle className="w-4 h-4 text-amber-600 shrink-0 mt-0.5" />
            <p>
              <strong className="text-[#243746]">Clinical Notice:</strong> This article is authored for public educational awareness and does not replace a customized clinical consultation. Always share your complete medical history and medications with your attending doctor or anesthesiologist prior to any surgery.
            </p>
          </div>
        </div>
      </article>

      {/* 3. INLINE WHATSAPP APPOINTMENT CALLOUT */}
      <section className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="bg-gradient-to-r from-[#123B5D] to-[#075B96] rounded-3xl p-6 sm:p-8 text-white flex flex-col sm:flex-row items-center justify-between gap-6 shadow-md">
          <div className="space-y-1 text-center sm:text-left">
            <h3 className="text-lg font-bold text-white">
              Have Questions Regarding Your Surgery or Pain?
            </h3>
            <p className="text-xs text-[#EAF5F8]/80">
              Schedule a consultation with Prof. Dr. Delwar directly on WhatsApp.
            </p>
          </div>

          <div className="flex items-center gap-3 shrink-0">
            <a
              href={whatsAppAppointmentUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="px-5 py-2.5 rounded-xl text-xs font-bold text-white bg-[#07866B] hover:bg-[#066f58] transition-colors flex items-center gap-1.5 shadow-sm"
            >
              <MessageSquare className="w-4 h-4" />
              <span>Book on WhatsApp</span>
            </a>
          </div>
        </div>
      </section>

      {/* 4. RELATED ARTICLES GRID - NO PICTURES */}
      {relatedPosts.length > 0 && (
        <section className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 space-y-6 pt-4">
          <div className="flex items-center justify-between">
            <h3 className="text-xl font-bold text-[#123B5D]">
              Related Medical Articles
            </h3>
            <Link
              to="/blog"
              className="text-xs font-semibold text-[#075B96] hover:text-[#064877]"
            >
              View All Articles
            </Link>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-3 gap-5">
            {relatedPosts.map((rPost) => (
              <Link
                key={rPost.slug}
                to={`/blog/${rPost.slug}`}
                className="bg-white rounded-2xl border border-slate-200 p-5 hover:shadow-md hover:border-[#075B96]/30 transition-all group flex flex-col justify-between"
              >
                <div className="space-y-2">
                  <span className="text-[10px] font-bold text-[#008C9A] uppercase tracking-wider">
                    {rPost.category}
                  </span>
                  <h4 className="text-xs sm:text-sm font-bold text-[#123B5D] group-hover:text-[#075B96] transition-colors line-clamp-2">
                    {rPost.title}
                  </h4>
                </div>
                <div className="pt-3 mt-3 border-t border-slate-100 flex items-center justify-between text-[11px] text-[#718096]">
                  <span>{rPost.readTime}</span>
                  <ArrowRight className="w-3.5 h-3.5 text-[#075B96]" />
                </div>
              </Link>
            ))}
          </div>
        </section>
      )}
    </div>
  );
}
