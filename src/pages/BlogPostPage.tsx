import React from 'react';
import { useRouter } from '../context/RouterContext';
import { useHospitalData } from '../context/BlogContext';
import { BLOG_POSTS, DOCTORS, HOSPITAL_INFO } from '../data/siteData';
import {
  ChevronRight,
  Clock,
  User,
  Calendar,
  Tag,
  Share2,
  ArrowLeft,
  Heart,
  Activity,
  CheckCircle,
  MessageSquare
} from 'lucide-react';

interface BlogPostPageProps {
  slug: string;
}

export const BlogPostPage: React.FC<BlogPostPageProps> = ({ slug }) => {
  const { navigate, openAppointmentModal } = useRouter();
  const { blogs } = useHospitalData();

  const allBlogs = blogs && blogs.length > 0 ? blogs : BLOG_POSTS;
  const post = allBlogs.find(p => p.slug === slug) || allBlogs[0];

  const relatedPosts = allBlogs.filter(p => p.id !== post.id && (p.category === post.category || true)).slice(0, 2);

  const shareOnWhatsApp = () => {
    const text = encodeURIComponent(`Read this helpful health article by Dr. Vaggar Hospital: "${post.title}" - https://drvaggarhospital.com/blog/${post.slug}`);
    window.open(`https://wa.me/?text=${text}`, '_blank');
  };

  return (
    <div id="blog-post-page" className="min-h-screen bg-slate-50">
      {/* Header / Breadcrumb */}
      <section className="bg-slate-900 text-white py-12 lg:py-16 relative overflow-hidden">
        <div className="max-w-4xl mx-auto px-4 sm:px-6 relative z-10 space-y-4">
          <div className="flex flex-wrap items-center gap-2 text-xs font-semibold text-teal-400 uppercase tracking-wider">
            <button onClick={() => navigate('/')} className="hover:underline text-slate-400">Home</button>
            <ChevronRight className="w-3.5 h-3.5" />
            <button onClick={() => navigate('/blog')} className="hover:underline text-slate-400">Blog</button>
            <ChevronRight className="w-3.5 h-3.5" />
            <span className="text-teal-300">{post.category}</span>
          </div>

          <h1 className="text-2xl sm:text-3xl lg:text-4xl font-extrabold tracking-tight text-white leading-tight">
            {post.title}
          </h1>

          <div className="flex flex-wrap items-center gap-4 text-xs text-slate-300 pt-2 border-t border-slate-800">
            <div className="flex items-center gap-1.5">
              <User className="w-3.5 h-3.5 text-teal-400" />
              <span className="font-semibold text-white">{post.author}</span>
              <span className="text-slate-400">({post.authorRole})</span>
            </div>

            <div className="flex items-center gap-1.5">
              <Calendar className="w-3.5 h-3.5 text-teal-400" />
              <span>{post.publishDate}</span>
            </div>

            <div className="flex items-center gap-1.5">
              <Clock className="w-3.5 h-3.5 text-teal-400" />
              <span>{post.readTime}</span>
            </div>
          </div>
        </div>
      </section>

      {/* Main Content */}
      <section className="py-12">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-10">
            {/* Article Body */}
            <article className="lg:col-span-8 bg-white rounded-2xl p-6 sm:p-10 border border-slate-200 shadow-sm space-y-6">
              {/* Featured Image */}
              <div className="rounded-xl overflow-hidden shadow-sm border border-slate-100 max-h-[420px]">
                <img
                  src={post.imageUrl}
                  alt={post.title}
                  className="w-full h-full object-cover"
                />
              </div>

              {/* Excerpt Lead */}
              <p className="text-sm sm:text-base font-semibold text-teal-900 bg-teal-50/80 p-4 rounded-xl border-l-4 border-teal-600 leading-relaxed">
                {post.excerpt}
              </p>

              {/* Render Structured Content */}
              <div className="prose prose-slate max-w-none text-xs sm:text-sm text-slate-700 leading-relaxed space-y-4">
                {post.content.split('\n\n').map((paragraph, idx) => {
                  const trimmed = paragraph.trim();
                  if (!trimmed) return null;

                  if (trimmed.startsWith('### ')) {
                    return (
                      <h2 key={idx} className="text-base sm:text-lg font-bold text-slate-900 pt-4 pb-1 border-b border-slate-100">
                        {trimmed.replace('### ', '')}
                      </h2>
                    );
                  }

                  if (trimmed.startsWith('---')) {
                    return <hr key={idx} className="my-6 border-slate-200" />;
                  }

                  if (trimmed.startsWith('- ')) {
                    const lines = trimmed.split('\n');
                    return (
                      <ul key={idx} className="list-disc pl-5 space-y-1.5 text-xs sm:text-sm text-slate-700">
                        {lines.map((line, lIdx) => (
                          <li key={lIdx}>
                            <span dangerouslySetInnerHTML={{
                              __html: line.replace(/^- /, '')
                                .replace(/\*\*(.*?)\*\*/g, '<strong>$1</strong>')
                                .replace(/\*(.*?)\*/g, '<em>$1</em>')
                            }} />
                          </li>
                        ))}
                      </ul>
                    );
                  }

                  if (trimmed.startsWith('1. ') || trimmed.startsWith('2. ') || trimmed.startsWith('3. ')) {
                    const lines = trimmed.split('\n');
                    return (
                      <ol key={idx} className="list-decimal pl-5 space-y-2 text-xs sm:text-sm text-slate-700">
                        {lines.map((line, lIdx) => (
                          <li key={lIdx}>
                            <span dangerouslySetInnerHTML={{
                              __html: line.replace(/^\d+\.\s*/, '')
                                .replace(/\*\*(.*?)\*\*/g, '<strong>$1</strong>')
                                .replace(/\*(.*?)\*/g, '<em>$1</em>')
                            }} />
                          </li>
                        ))}
                      </ol>
                    );
                  }

                  // Standard paragraph with bold/italic replacements
                  return (
                    <p
                      key={idx}
                      className="leading-relaxed"
                      dangerouslySetInnerHTML={{
                        __html: trimmed
                          .replace(/\*\*(.*?)\*\*/g, '<strong>$1</strong>')
                          .replace(/\*(.*?)\*/g, '<em>$1</em>')
                      }}
                    />
                  );
                })}
              </div>

              {/* Tags & Share */}
              <div className="pt-6 border-t border-slate-200 flex flex-col sm:flex-row items-start sm:items-center justify-between gap-4">
                <div className="flex flex-wrap items-center gap-1.5">
                  <Tag className="w-3.5 h-3.5 text-slate-400" />
                  {post.tags.map((tag, idx) => (
                    <span
                      key={idx}
                      className="text-[11px] bg-slate-100 text-slate-700 px-2.5 py-1 rounded-md font-medium"
                    >
                      #{tag}
                    </span>
                  ))}
                </div>

                <div className="flex items-center gap-2">
                  <button
                    onClick={shareOnWhatsApp}
                    className="inline-flex items-center gap-1.5 bg-emerald-600 hover:bg-emerald-500 text-white text-xs font-semibold px-3 py-1.5 rounded-lg transition-colors"
                  >
                    <MessageSquare className="w-3.5 h-3.5" />
                    <span>Share on WhatsApp</span>
                  </button>
                </div>
              </div>

              {/* Back to blog */}
              <div className="pt-2">
                <button
                  onClick={() => navigate('/blog')}
                  className="inline-flex items-center gap-1.5 text-xs font-bold text-teal-700 hover:underline"
                >
                  <ArrowLeft className="w-3.5 h-3.5" />
                  <span>Back to all health articles</span>
                </button>
              </div>
            </article>

            {/* Sidebar */}
            <aside className="lg:col-span-4 space-y-6">
              {/* Doctor Consultation CTA */}
              <div className="bg-gradient-to-br from-teal-900 to-slate-900 text-white rounded-2xl p-6 border border-teal-700 space-y-4">
                <div className="w-10 h-10 rounded-xl bg-teal-500/20 text-teal-300 flex items-center justify-center">
                  <Calendar className="w-5 h-5" />
                </div>
                <h3 className="text-base font-bold">Have Questions About This Condition?</h3>
                <p className="text-xs text-slate-300 leading-relaxed">
                  Consult directly with our specialists in Vijayapura. Schedule an in-person OPD appointment or diagnostic evaluation.
                </p>
                <button
                  onClick={() => openAppointmentModal(post.author)}
                  className="w-full py-2.5 bg-teal-500 hover:bg-teal-400 text-slate-950 text-xs font-bold rounded-xl transition-colors shadow-sm"
                >
                  Book Doctor Appointment
                </button>
              </div>

              {/* Hospital Quick Info */}
              <div className="bg-white rounded-2xl p-5 border border-slate-200 shadow-sm space-y-3">
                <h4 className="text-xs font-bold uppercase tracking-wider text-slate-900">
                  Dr. Vaggar Hospital Vijayapura
                </h4>
                <p className="text-xs text-slate-600 leading-relaxed">
                  Near Bus-stand, Meenaxi Chowk, Godbole Mala, Vijayapura, Karnataka 586101.
                </p>
                <div className="pt-2 border-t border-slate-100 text-xs text-slate-700 space-y-1.5">
                  <div><strong>Helpline:</strong> {HOSPITAL_INFO.phoneFormatted}</div>
                  <div><strong>OPD:</strong> Mon - Sat (9 AM - 8 PM)</div>
                </div>
              </div>

              {/* Related Posts */}
              {relatedPosts.length > 0 && (
                <div className="bg-white rounded-2xl p-5 border border-slate-200 shadow-sm space-y-3">
                  <h4 className="text-xs font-bold uppercase tracking-wider text-slate-900">
                    Related Articles
                  </h4>
                  <div className="space-y-3">
                    {relatedPosts.map((rPost) => (
                      <div
                        key={rPost.id}
                        onClick={() => navigate(`/blog/${rPost.slug}`)}
                        className="cursor-pointer group flex items-start gap-3 p-2 rounded-lg hover:bg-slate-50 transition-colors"
                      >
                        <img
                          src={rPost.imageUrl}
                          alt={rPost.title}
                          className="w-14 h-14 rounded-lg object-cover shrink-0"
                        />
                        <div>
                          <h5 className="text-xs font-bold text-slate-800 group-hover:text-teal-700 line-clamp-2">
                            {rPost.title}
                          </h5>
                          <span className="text-[10px] text-slate-400">{rPost.readTime}</span>
                        </div>
                      </div>
                    ))}
                  </div>
                </div>
              )}
            </aside>
          </div>
        </div>
      </section>
    </div>
  );
};
