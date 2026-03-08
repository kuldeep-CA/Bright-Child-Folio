import { useState } from "react";
import Navbar from "@/components/Navbar";
import Footer from "@/components/Footer";
import gallerySchool from "@/assets/gallery-school.jpg";
import gallerySports from "@/assets/gallery-sports.jpg";
import galleryEvents from "@/assets/gallery-events.jpg";
import activitySwimming from "@/assets/activity-swimming.jpg";
import activityArt from "@/assets/activity-art.jpg";
import activityReading from "@/assets/activity-reading.jpg";
import activityPiano from "@/assets/activity-piano.jpg";
import activitySoccer from "@/assets/activity-soccer.jpg";
import blogStudy from "@/assets/blog-study.jpg";
import { X, ZoomIn } from "lucide-react";

type Category = "All" | "School" | "Sports" | "Events" | "Arts";

const allImages = [
  { src: gallerySchool, label: "Science Fair 2024", category: "School" as Category, desc: "Emma's award-winning science project" },
  { src: gallerySports, label: "Swimming Championship", category: "Sports" as Category, desc: "Gold medal at Oregon Youth Aquatics" },
  { src: galleryEvents, label: "School Talent Show", category: "Events" as Category, desc: "Emma's piano performance on stage" },
  { src: activitySwimming, label: "Morning Practice", category: "Sports" as Category, desc: "Daily swim training at 6 AM" },
  { src: activityArt, label: "Art Studio Session", category: "Arts" as Category, desc: "Working on her watercolor series" },
  { src: activityReading, label: "Reading Corner", category: "School" as Category, desc: "Her favourite spot at home" },
  { src: activityPiano, label: "Piano Recital", category: "Events" as Category, desc: "Annual recital at Portland Music Hall" },
  { src: activitySoccer, label: "Weekend Soccer", category: "Sports" as Category, desc: "Saturday league games with teammates" },
  { src: blogStudy, label: "Study Time", category: "School" as Category, desc: "Preparing for the science olympiad" },
];

const categories: Category[] = ["All", "School", "Sports", "Events", "Arts"];

export default function Gallery() {
  const [activeCategory, setActiveCategory] = useState<Category>("All");
  const [lightboxIndex, setLightboxIndex] = useState<number | null>(null);

  const filtered = activeCategory === "All" ? allImages : allImages.filter((img) => img.category === activeCategory);

  const openLightbox = (i: number) => setLightboxIndex(i);
  const closeLightbox = () => setLightboxIndex(null);
  const prevImage = () => setLightboxIndex((i) => (i !== null ? (i - 1 + filtered.length) % filtered.length : null));
  const nextImage = () => setLightboxIndex((i) => (i !== null ? (i + 1) % filtered.length : null));

  return (
    <div className="min-h-screen">
      <Navbar />

      <section className="pt-24 pb-12 bg-gradient-hero">
        <div className="container mx-auto px-4 text-center">
          <span className="section-tag">📸 Gallery</span>
          <h1 className="section-title text-4xl sm:text-5xl mt-2">Photo Gallery</h1>
          <p className="section-subtitle max-w-xl mx-auto">Snapshots of Emma's adventures, achievements, and everyday moments.</p>
        </div>
      </section>

      <section className="py-12 bg-card">
        <div className="container mx-auto px-4">
          {/* Category Filter */}
          <div className="flex flex-wrap gap-2 justify-center mb-10">
            {categories.map((cat) => (
              <button
                key={cat}
                onClick={() => setActiveCategory(cat)}
                className={`px-5 py-2 rounded-full font-nunito font-semibold text-sm transition-all duration-200 ${
                  activeCategory === cat
                    ? "bg-gradient-primary text-white shadow-md"
                    : "bg-muted text-muted-foreground hover:bg-primary-light hover:text-primary"
                }`}
              >
                {cat}
              </button>
            ))}
          </div>

          {/* Grid */}
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-5">
            {filtered.map((img, i) => (
              <div
                key={img.label}
                className="card-hover rounded-2xl overflow-hidden group relative cursor-pointer shadow-card"
                onClick={() => openLightbox(i)}
              >
                <img
                  src={img.src}
                  alt={img.label}
                  className="w-full h-56 object-cover group-hover:scale-105 transition-transform duration-500"
                  loading="lazy"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-foreground/70 via-transparent to-transparent opacity-0 group-hover:opacity-100 transition-all duration-300 flex flex-col justify-end p-4">
                  <span className="font-nunito font-bold text-white text-sm">{img.label}</span>
                  <span className="text-white/70 text-xs">{img.desc}</span>
                </div>
                <div className="absolute top-3 right-3 w-8 h-8 bg-card/90 rounded-full flex items-center justify-center opacity-0 group-hover:opacity-100 transition-opacity duration-300 shadow">
                  <ZoomIn className="w-4 h-4 text-foreground" />
                </div>
                <div className="absolute top-3 left-3">
                  <span className="profile-badge bg-card/90 text-foreground shadow-sm px-2.5 py-1 rounded-full text-xs font-semibold">
                    {img.category}
                  </span>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Lightbox */}
      {lightboxIndex !== null && (
        <div
          className="fixed inset-0 bg-foreground/90 z-50 flex items-center justify-center p-4"
          onClick={closeLightbox}
        >
          <button
            onClick={closeLightbox}
            className="absolute top-4 right-4 w-10 h-10 bg-white/20 hover:bg-white/30 rounded-full flex items-center justify-center text-white transition-colors"
          >
            <X className="w-5 h-5" />
          </button>
          <div
            className="relative max-w-3xl w-full"
            onClick={(e) => e.stopPropagation()}
          >
            <img
              src={filtered[lightboxIndex].src}
              alt={filtered[lightboxIndex].label}
              className="w-full rounded-2xl shadow-lg max-h-[70vh] object-contain"
            />
            <div className="mt-3 text-center">
              <p className="font-nunito font-bold text-white text-lg">{filtered[lightboxIndex].label}</p>
              <p className="text-white/60 text-sm">{filtered[lightboxIndex].desc}</p>
            </div>
          </div>
          <button
            onClick={(e) => { e.stopPropagation(); prevImage(); }}
            className="absolute left-4 top-1/2 -translate-y-1/2 w-10 h-10 bg-white/20 hover:bg-white/30 rounded-full flex items-center justify-center text-white transition-colors text-xl font-bold"
          >
            ‹
          </button>
          <button
            onClick={(e) => { e.stopPropagation(); nextImage(); }}
            className="absolute right-4 top-1/2 -translate-y-1/2 w-10 h-10 bg-white/20 hover:bg-white/30 rounded-full flex items-center justify-center text-white transition-colors text-xl font-bold"
          >
            ›
          </button>
        </div>
      )}

      <Footer />
    </div>
  );
}
