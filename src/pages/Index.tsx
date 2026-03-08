import Navbar from "@/components/Navbar";
import Footer from "@/components/Footer";
import { Link } from "react-router-dom";
import { ArrowRight, Award, BookOpen, Music, Palette, Star, ChevronRight, Quote } from "lucide-react";
import emmaHero from "@/assets/emma-hero.jpg";
import gallerySchool from "@/assets/gallery-school.jpg";
import gallerySports from "@/assets/gallery-sports.jpg";
import galleryEvents from "@/assets/gallery-events.jpg";

const highlights = [
  {
    icon: <Award className="w-6 h-6" />,
    title: "12 Awards",
    desc: "Regional & national competition winner in academics and arts.",
    color: "bg-gold-light text-gold",
  },
  {
    icon: <Music className="w-6 h-6" />,
    title: "Piano Grade 5",
    desc: "Certified Royal Conservatory of Music pianist since age 7.",
    color: "bg-lavender text-lavender-foreground",
  },
  {
    icon: <BookOpen className="w-6 h-6" />,
    title: "Honor Roll",
    desc: "Consistently on the school honor roll with a 4.0 GPA.",
    color: "bg-secondary text-secondary-foreground",
  },
  {
    icon: <Palette className="w-6 h-6" />,
    title: "Young Artist",
    desc: "Featured in 3 citywide art exhibitions and 2 published works.",
    color: "bg-accent text-accent-foreground",
  },
];

const testimonials = [
  {
    quote: "Emma is one of the most curious and dedicated students I've had in 15 years of teaching. She's a true inspiration.",
    name: "Ms. Sarah Thompson",
    role: "Grade 4 Homeroom Teacher",
    initials: "ST",
    color: "bg-primary-light text-primary",
  },
  {
    quote: "Her commitment to swimming practice is outstanding. Emma has the heart of a champion and the discipline of a professional.",
    name: "Coach Michael Rivera",
    role: "Youth Swimming Coach",
    initials: "MR",
    color: "bg-gold-light text-gold",
  },
];

const galleryPreview = [
  { src: gallerySchool, label: "Science Fair 2024" },
  { src: gallerySports, label: "Swimming Championship" },
  { src: galleryEvents, label: "Talent Show" },
];

export default function Index() {
  return (
    <div className="min-h-screen">
      <Navbar />

      {/* Hero Section */}
      <section className="pt-16 min-h-screen bg-gradient-hero flex items-center overflow-hidden">
        <div className="container mx-auto px-4 py-20">
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 items-center">
            {/* Text Content */}
            <div className="animate-fade-up order-2 lg:order-1">
              <span className="section-tag">✨ Hello, World!</span>
              <h1 className="section-title text-4xl sm:text-5xl lg:text-6xl mb-5">
                Hi, I'm{" "}
                <span className="text-primary relative">
                  Emma Wilson
                </span>{" "}
                🌟
              </h1>
              <p className="text-lg text-muted-foreground leading-relaxed mb-6 max-w-lg">
                I'm a <strong className="text-foreground">10-year-old</strong> student at Sunshine Elementary School in Portland, Oregon. I love swimming, painting, reading, and playing the piano!
              </p>
              <div className="flex flex-wrap gap-2 mb-8">
                {["🎵 Pianist", "🏊 Swimmer", "🎨 Artist", "📚 Book Lover", "⚽ Soccer Fan"].map((tag) => (
                  <span key={tag} className="profile-badge bg-card border border-border text-foreground shadow-sm px-3 py-1.5 rounded-full text-sm">
                    {tag}
                  </span>
                ))}
              </div>
              <div className="flex flex-wrap gap-3">
                <Link to="/about" className="btn-primary">
                  View Full Profile <ArrowRight className="w-4 h-4" />
                </Link>
                <Link to="/achievements" className="btn-outline">
                  See Achievements
                </Link>
              </div>
              {/* Stats Row */}
              <div className="flex gap-6 mt-10 pt-8 border-t border-border/60">
                {[
                  { num: "12+", label: "Awards" },
                  { num: "4.0", label: "GPA" },
                  { num: "3", label: "Sports" },
                  { num: "5", label: "Hobbies" },
                ].map((s) => (
                  <div key={s.label}>
                    <p className="font-nunito font-extrabold text-2xl text-primary">{s.num}</p>
                    <p className="text-xs text-muted-foreground font-medium">{s.label}</p>
                  </div>
                ))}
              </div>
            </div>

            {/* Hero Image */}
            <div className="flex justify-center lg:justify-end order-1 lg:order-2 animate-fade-in">
              <div className="relative">
                <div className="absolute -inset-4 bg-gradient-primary rounded-full blur-2xl opacity-20 animate-float" />
                <div className="relative w-72 h-80 sm:w-80 sm:h-96 lg:w-96 lg:h-[450px] rounded-[2rem] overflow-hidden shadow-lg border-4 border-card">
                  <img
                    src={emmaHero}
                    alt="Emma Wilson - Child Profile"
                    className="w-full h-full object-cover object-top"
                  />
                </div>
                {/* Floating badges */}
                <div className="absolute -top-4 -right-4 bg-card rounded-2xl shadow-md px-3 py-2 flex items-center gap-1.5 animate-float border border-border">
                  <Star className="w-4 h-4 text-gold fill-gold" />
                  <span className="font-nunito font-bold text-sm text-foreground">Honor Roll</span>
                </div>
                <div className="absolute -bottom-4 -left-4 bg-card rounded-2xl shadow-md px-3 py-2 animate-float border border-border" style={{ animationDelay: "1s" }}>
                  <p className="font-nunito font-bold text-sm text-foreground">🏆 12 Awards</p>
                  <p className="text-xs text-muted-foreground">& counting!</p>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Highlights */}
      <section className="py-20 bg-card">
        <div className="container mx-auto px-4">
          <div className="text-center mb-12">
            <span className="section-tag">🌈 Highlights</span>
            <h2 className="section-title">What Makes Emma Special</h2>
            <p className="section-subtitle max-w-xl mx-auto">From academics to arts, Emma shines in every corner of her life.</p>
          </div>
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
            {highlights.map((h) => (
              <div key={h.title} className="card-hover bg-background border border-border rounded-2xl p-6 text-center">
                <div className={`w-14 h-14 rounded-2xl ${h.color} flex items-center justify-center mx-auto mb-4`}>
                  {h.icon}
                </div>
                <h3 className="font-nunito font-bold text-lg text-foreground mb-2">{h.title}</h3>
                <p className="text-sm text-muted-foreground leading-relaxed">{h.desc}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Gallery Preview */}
      <section className="py-20 bg-muted/50">
        <div className="container mx-auto px-4">
          <div className="flex items-end justify-between mb-10">
            <div>
              <span className="section-tag">📸 Gallery</span>
              <h2 className="section-title">Featured Moments</h2>
            </div>
            <Link to="/gallery" className="btn-outline hidden sm:flex">
              View All <ChevronRight className="w-4 h-4" />
            </Link>
          </div>
          <div className="grid grid-cols-1 sm:grid-cols-3 gap-6">
            {galleryPreview.map((g) => (
              <div key={g.label} className="card-hover rounded-2xl overflow-hidden group relative shadow-card">
                <img
                  src={g.src}
                  alt={g.label}
                  className="w-full h-56 object-cover group-hover:scale-105 transition-transform duration-500"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-foreground/60 to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-300 flex items-end p-4">
                  <span className="font-nunito font-bold text-white text-sm">{g.label}</span>
                </div>
              </div>
            ))}
          </div>
          <div className="text-center mt-6 sm:hidden">
            <Link to="/gallery" className="btn-outline">View All Photos</Link>
          </div>
        </div>
      </section>

      {/* Testimonials */}
      <section className="py-20 bg-card">
        <div className="container mx-auto px-4">
          <div className="text-center mb-12">
            <span className="section-tag">💬 Kind Words</span>
            <h2 className="section-title">What People Say</h2>
          </div>
          <div className="grid grid-cols-1 md:grid-cols-2 gap-6 max-w-3xl mx-auto">
            {testimonials.map((t) => (
              <div key={t.name} className="card-hover bg-background border border-border rounded-2xl p-6">
                <Quote className="w-8 h-8 text-primary/30 mb-3" />
                <p className="text-muted-foreground leading-relaxed text-sm mb-5 italic">"{t.quote}"</p>
                <div className="flex items-center gap-3">
                  <div className={`w-10 h-10 rounded-full ${t.color} flex items-center justify-center font-nunito font-bold text-sm`}>
                    {t.initials}
                  </div>
                  <div>
                    <p className="font-nunito font-bold text-sm text-foreground">{t.name}</p>
                    <p className="text-xs text-muted-foreground">{t.role}</p>
                  </div>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* CTA */}
      <section className="py-20 bg-gradient-primary">
        <div className="container mx-auto px-4 text-center">
          <h2 className="font-nunito font-extrabold text-3xl sm:text-4xl text-white mb-4">
            Want to Know More About Emma?
          </h2>
          <p className="text-white/80 mb-8 max-w-md mx-auto">
            Explore her full profile, achievements, gallery, and get in touch with her parents.
          </p>
          <div className="flex flex-wrap gap-3 justify-center">
            <Link to="/about" className="bg-white text-primary font-nunito font-bold px-8 py-3 rounded-full hover:bg-white/90 transition-all shadow-md hover:shadow-hover hover:-translate-y-0.5">
              View Full Profile
            </Link>
            <Link to="/contact" className="bg-white/20 text-white font-nunito font-bold px-8 py-3 rounded-full border-2 border-white/40 hover:bg-white/30 transition-all">
              Contact Parents
            </Link>
          </div>
        </div>
      </section>

      <Footer />
    </div>
  );
}
