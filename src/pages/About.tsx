import Navbar from "@/components/Navbar";
import Footer from "@/components/Footer";
import emmaHero from "@/assets/emma-hero.jpg";
import { BookOpen, Music, Palette, Heart, Star, Zap, Globe, Smile } from "lucide-react";

const education = [
  { year: "2024–2025", grade: "Grade 5", school: "Sunshine Elementary School", gpa: "4.0", note: "Honor Roll Student" },
  { year: "2023–2024", grade: "Grade 4", school: "Sunshine Elementary School", gpa: "4.0", note: "Perfect Attendance Award" },
  { year: "2022–2023", grade: "Grade 3", school: "Sunshine Elementary School", gpa: "3.9", note: "Best Student Award" },
];

const traits = [
  { icon: <Star className="w-5 h-5" />, label: "Determined", color: "bg-gold-light text-gold" },
  { icon: <Heart className="w-5 h-5" />, label: "Compassionate", color: "bg-accent text-accent-foreground" },
  { icon: <Zap className="w-5 h-5" />, label: "Creative", color: "bg-lavender text-lavender-foreground" },
  { icon: <Globe className="w-5 h-5" />, label: "Curious", color: "bg-secondary text-secondary-foreground" },
  { icon: <Smile className="w-5 h-5" />, label: "Cheerful", color: "bg-primary-light text-primary" },
  { icon: <BookOpen className="w-5 h-5" />, label: "Academic", color: "bg-gold-light text-gold" },
];

const interests = [
  { emoji: "🎵", label: "Piano & Music" },
  { emoji: "🏊", label: "Swimming" },
  { emoji: "📚", label: "Reading" },
  { emoji: "🎨", label: "Painting & Art" },
  { emoji: "⚽", label: "Soccer" },
  { emoji: "🌿", label: "Gardening" },
  { emoji: "🐾", label: "Animals" },
  { emoji: "🔭", label: "Stargazing" },
];

const funFacts = [
  { emoji: "📖", fact: "Has read over 120 books by age 10", sub: "Reads 2–3 books per week on average" },
  { emoji: "🏅", fact: "Won her first award at age 6", sub: "A citywide drawing competition" },
  { emoji: "🎹", fact: "Practices piano 45 mins daily", sub: "Never misses a practice session" },
  { emoji: "🌍", fact: "Speaks basic French & Spanish", sub: "Learning through online classes" },
];

export default function About() {
  return (
    <div className="min-h-screen">
      <Navbar />

      {/* Page Header */}
      <section className="pt-24 pb-12 bg-gradient-hero">
        <div className="container mx-auto px-4 text-center">
          <span className="section-tag">👤 About Emma</span>
          <h1 className="section-title text-4xl sm:text-5xl mt-2">
            Getting to Know Emma
          </h1>
          <p className="section-subtitle max-w-xl mx-auto">
            A bright, spirited 10-year-old with a love for learning, creating, and making the world a better place.
          </p>
        </div>
      </section>

      {/* Biography */}
      <section className="py-16 bg-card">
        <div className="container mx-auto px-4">
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 items-center">
            <div className="rounded-2xl overflow-hidden shadow-md">
              <img src={emmaHero} alt="Emma Wilson" className="w-full h-[450px] object-cover object-top" />
            </div>
            <div>
              <span className="section-tag">📝 Biography</span>
              <h2 className="section-title text-3xl mb-4">Emma's Story</h2>
              <p className="text-muted-foreground leading-relaxed mb-4">
                Emma Rose Wilson was born on March 15, 2015, in Portland, Oregon. From her very first steps, Emma showed a remarkable curiosity about the world around her — always asking questions, always eager to learn something new.
              </p>
              <p className="text-muted-foreground leading-relaxed mb-4">
                Growing up in a family that values education and creativity, Emma developed a love for reading at age 4, started piano lessons at 5, and discovered her passion for competitive swimming at 7. Today, she juggles academics, arts, and athletics with a smile that never seems to fade.
              </p>
              <p className="text-muted-foreground leading-relaxed mb-6">
                Her parents, David and Jennifer Wilson, describe her as "our little wonder" — a child whose enthusiasm for life is only matched by her kindness toward others. Emma dreams of becoming a marine biologist someday so she can combine her love of science and the ocean.
              </p>
              <div className="grid grid-cols-2 gap-3">
                {[
                  ["🎂 Birthday", "March 15, 2015"],
                  ["📍 Location", "Portland, Oregon"],
                  ["🏫 School", "Sunshine Elementary"],
                  ["🌟 Grade", "5th Grade"],
                  ["💫 Dream", "Marine Biologist"],
                  ["🌐 Languages", "English, French (basic)"],
                ].map(([k, v]) => (
                  <div key={k} className="bg-muted rounded-xl p-3">
                    <p className="text-xs text-muted-foreground font-medium mb-0.5">{k}</p>
                    <p className="font-nunito font-semibold text-sm text-foreground">{v}</p>
                  </div>
                ))}
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Education */}
      <section className="py-16 bg-muted/50">
        <div className="container mx-auto px-4">
          <div className="text-center mb-10">
            <span className="section-tag">🏫 Education</span>
            <h2 className="section-title">Academic Journey</h2>
          </div>
          <div className="max-w-2xl mx-auto space-y-4">
            {education.map((e, i) => (
              <div key={i} className="card-hover bg-card border border-border rounded-2xl p-5 flex gap-5 items-start">
                <div className="w-12 h-12 rounded-xl bg-primary-light text-primary flex items-center justify-center font-nunito font-bold text-xs text-center leading-tight flex-shrink-0">
                  {e.grade}
                </div>
                <div className="flex-1">
                  <div className="flex items-start justify-between gap-2">
                    <div>
                      <h3 className="font-nunito font-bold text-base text-foreground">{e.school}</h3>
                      <p className="text-sm text-muted-foreground">{e.year}</p>
                    </div>
                    <span className="profile-badge bg-gold-light text-gold px-2.5 py-1 rounded-full text-xs shrink-0">{e.note}</span>
                  </div>
                  <p className="text-xs text-muted-foreground mt-1">GPA: <strong className="text-foreground">{e.gpa}</strong></p>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Traits */}
      <section className="py-16 bg-card">
        <div className="container mx-auto px-4">
          <div className="text-center mb-10">
            <span className="section-tag">💎 Character</span>
            <h2 className="section-title">Personality Traits</h2>
          </div>
          <div className="flex flex-wrap gap-3 justify-center max-w-lg mx-auto">
            {traits.map((t) => (
              <div key={t.label} className={`flex items-center gap-2 px-4 py-2.5 rounded-full font-nunito font-semibold text-sm card-hover ${t.color}`}>
                {t.icon}
                {t.label}
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Interests */}
      <section className="py-16 bg-muted/50">
        <div className="container mx-auto px-4">
          <div className="text-center mb-10">
            <span className="section-tag">🎯 Interests</span>
            <h2 className="section-title">Hobbies & Passions</h2>
          </div>
          <div className="grid grid-cols-2 sm:grid-cols-4 gap-4 max-w-2xl mx-auto">
            {interests.map((i) => (
              <div key={i.label} className="card-hover bg-card border border-border rounded-2xl p-4 text-center">
                <span className="text-3xl block mb-2">{i.emoji}</span>
                <p className="font-nunito font-semibold text-sm text-foreground">{i.label}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Fun Facts */}
      <section className="py-16 bg-card">
        <div className="container mx-auto px-4">
          <div className="text-center mb-10">
            <span className="section-tag">⚡ Fun Facts</span>
            <h2 className="section-title">Did You Know?</h2>
          </div>
          <div className="grid grid-cols-1 sm:grid-cols-2 gap-5 max-w-2xl mx-auto">
            {funFacts.map((f) => (
              <div key={f.fact} className="card-hover bg-gradient-card border border-border rounded-2xl p-5 flex gap-4 items-start">
                <span className="text-3xl">{f.emoji}</span>
                <div>
                  <p className="font-nunito font-bold text-sm text-foreground mb-0.5">{f.fact}</p>
                  <p className="text-xs text-muted-foreground">{f.sub}</p>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      <Footer />
    </div>
  );
}
