import { useParams, Link } from "react-router-dom";
import { blogPosts } from "./Blog";
import Navbar from "@/components/Navbar";
import Footer from "@/components/Footer";
import { ArrowLeft, Clock, Tag, Share2 } from "lucide-react";

export default function BlogPost() {
  const { slug } = useParams<{ slug: string }>();
  const post = blogPosts.find((p) => p.slug === slug);

  if (!post) {
    return (
      <div className="min-h-screen">
        <Navbar />
        <div className="pt-32 text-center">
          <h2 className="section-title">Post Not Found</h2>
          <Link to="/blog" className="btn-primary mt-6 inline-flex">
            <ArrowLeft className="w-4 h-4" /> Back to Blog
          </Link>
        </div>
        <Footer />
      </div>
    );
  }

  const others = blogPosts.filter((p) => p.slug !== slug).slice(0, 3);

  return (
    <div className="min-h-screen">
      <Navbar />

      {/* Hero Image */}
      <div className="pt-16 relative h-72 overflow-hidden">
        <img src={post.img} alt={post.title} className="w-full h-full object-cover" />
        <div className="absolute inset-0 bg-gradient-to-t from-foreground/70 to-transparent" />
        <div className="absolute bottom-6 left-0 right-0">
          <div className="container mx-auto px-4">
            <span className="profile-badge bg-primary text-white px-3 py-1.5 rounded-full text-xs font-semibold mb-3 inline-block">
              {post.category}
            </span>
            <h1 className="font-nunito font-extrabold text-2xl sm:text-3xl text-white max-w-2xl">{post.title}</h1>
          </div>
        </div>
      </div>

      <div className="container mx-auto px-4 py-12">
        <div className="max-w-2xl mx-auto">
          {/* Meta */}
          <div className="flex items-center gap-4 mb-8 pb-6 border-b border-border">
            <Link to="/blog" className="btn-outline !py-1.5 !px-3 text-xs">
              <ArrowLeft className="w-3 h-3" /> Back to Blog
            </Link>
            <span className="flex items-center gap-1 text-xs text-muted-foreground">
              <Clock className="w-3 h-3" /> {post.date}
            </span>
            <span className="flex items-center gap-1 text-xs text-muted-foreground">
              <Tag className="w-3 h-3" /> {post.readTime}
            </span>
          </div>

          {/* Content */}
          <div className="prose max-w-none">
            {post.content.split("\n\n").map((paragraph, i) => (
              <p key={i} className="text-foreground/80 leading-relaxed mb-5 text-base">
                {paragraph}
              </p>
            ))}
          </div>

          {/* Author Card */}
          <div className="mt-10 bg-gradient-hero border border-border rounded-2xl p-5 flex items-center gap-4">
            <div className="w-14 h-14 rounded-full bg-primary-light flex items-center justify-center font-nunito font-extrabold text-xl text-primary flex-shrink-0">
              E
            </div>
            <div>
              <p className="font-nunito font-bold text-base text-foreground">Written by Emma Wilson</p>
              <p className="text-sm text-muted-foreground">Age 10 · Grade 5 · Sunshine Elementary School, Portland OR</p>
            </div>
          </div>
        </div>

        {/* More Posts */}
        {others.length > 0 && (
          <div className="max-w-3xl mx-auto mt-16">
            <h3 className="font-nunito font-bold text-xl text-foreground mb-6">More Posts</h3>
            <div className="grid grid-cols-1 sm:grid-cols-3 gap-5">
              {others.map((p) => (
                <Link key={p.slug} to={`/blog/${p.slug}`} className="card-hover bg-card border border-border rounded-2xl overflow-hidden block">
                  <img src={p.img} alt={p.title} className="w-full h-36 object-cover" loading="lazy" />
                  <div className="p-3">
                    <p className="font-nunito font-bold text-xs text-foreground leading-snug">{p.title}</p>
                    <p className="text-xs text-muted-foreground mt-1">{p.date}</p>
                  </div>
                </Link>
              ))}
            </div>
          </div>
        )}
      </div>

      <Footer />
    </div>
  );
}
