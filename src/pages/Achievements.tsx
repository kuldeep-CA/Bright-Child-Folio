import Navbar from "@/components/Navbar";
import Footer from "@/components/Footer";
import achievementsBanner from "@/assets/achievements-banner.jpg";
import { Trophy } from "lucide-react";

const timeline = [
  { year: "2025", title: "Regional Science Fair Winner", org: "Oregon Regional Science Foundation", desc: "First place for 'Ocean Ecosystems and Plastic Pollution' project.", color: "bg-gold-light text-gold border-gold" },
  { year: "2024", title: "Citywide Art Exhibition", org: "Portland Young Artists Program", desc: "One of 10 artists selected from over 500 citywide submissions.", color: "bg-lavender text-lavender-foreground border-lavender" },
  { year: "2024", title: "Swimming Gold Medal", org: "Oregon Youth Aquatics Championship", desc: "First place in 50m Freestyle for the 9–10 age group.", color: "bg-primary-light text-primary border-primary-light" },
  { year: "2023", title: "Piano Grade 5 Certification", org: "Royal Conservatory of Music", desc: "Passed with Distinction (highest level) on her first attempt.", color: "bg-secondary text-secondary-foreground border-secondary" },
  { year: "2023", title: "State Spelling Bee — 2nd Place", org: "Oregon Department of Education", desc: "Runner-up in the statewide spelling bee competition.", color: "bg-gold-light text-gold border-gold" },
  { year: "2022", title: "Best Young Artist Award", org: "Portland Schools Creative Arts Festival", desc: "Awarded for her watercolor series 'Seasons of the Forest'.", color: "bg-accent text-accent-foreground border-accent" },
];

const certificates = [
  { title: "Honors Mathematics", issuer: "Sunshine Elementary School", date: "June 2025", icon: "🔢" },
  { title: "Reading Excellence Award", issuer: "Portland Public Libraries", date: "April 2025", icon: "📖" },
  { title: "Piano Grade 5 – Distinction", issuer: "Royal Conservatory of Music", date: "November 2024", icon: "🎹" },
  { title: "Swimming Level 8", issuer: "American Red Cross", date: "August 2024", icon: "🏊" },
  { title: "Creative Writing Star", issuer: "Young Authors Program", date: "May 2024", icon: "✍️" },
  { title: "Science Olympiad Participant", issuer: "Oregon Science Foundation", date: "March 2024", icon: "🔬" },
];

const skills = [
  { label: "Mathematics", level: 95, color: "bg-primary" },
  { label: "Reading & Writing", level: 98, color: "bg-gold" },
  { label: "Piano", level: 88, color: "bg-lavender-foreground" },
  { label: "Swimming", level: 92, color: "bg-secondary-foreground" },
  { label: "Art & Design", level: 90, color: "bg-accent-foreground" },
  { label: "Science", level: 85, color: "bg-primary" },
];

const badgeColors = [
  "bg-gold-light text-gold",
  "bg-primary-light text-primary",
  "bg-lavender text-lavender-foreground",
  "bg-accent text-accent-foreground",
  "bg-secondary text-secondary-foreground",
];

export default function Achievements() {
  return (
    <div className="min-h-screen">
      <Navbar />

      {/* Banner */}
      <section className="pt-16 relative h-64 overflow-hidden">
        <img src={achievementsBanner} alt="Achievements" className="w-full h-full object-cover" />
        <div className="absolute inset-0 bg-foreground/50 flex items-center justify-center">
          <div className="text-center">
            <span className="section-tag mx-auto">🏆 Achievements</span>
            <h1 className="font-nunito font-extrabold text-4xl text-white mt-2">Emma's Achievements</h1>
            <p className="text-white/80 mt-2">Awards, certifications, and milestones</p>
          </div>
        </div>
      </section>

      {/* Timeline */}
      <section className="py-16 bg-card">
        <div className="container mx-auto px-4">
          <div className="text-center mb-12">
            <span className="section-tag">📅 Timeline</span>
            <h2 className="section-title">Awards Timeline</h2>
          </div>
          <div className="max-w-2xl mx-auto relative">
            <div className="absolute left-6 top-0 bottom-0 w-0.5 bg-border" />
            <div className="space-y-6">
              {timeline.map((item, i) => (
                <div key={i} className="flex gap-5 relative">
                  <div className={`w-12 h-12 rounded-full border-2 ${item.color} flex items-center justify-center flex-shrink-0 z-10 bg-card font-nunito font-bold text-xs`}>
                    {item.year}
                  </div>
                  <div className="card-hover bg-background border border-border rounded-2xl p-5 flex-1">
                    <div className="flex items-start justify-between gap-2 mb-1">
                      <h3 className="font-nunito font-bold text-base text-foreground">{item.title}</h3>
                      <Trophy className="w-4 h-4 text-gold flex-shrink-0 mt-0.5" />
                    </div>
                    <p className="text-xs text-primary font-semibold mb-2">{item.org}</p>
                    <p className="text-sm text-muted-foreground">{item.desc}</p>
                  </div>
                </div>
              ))}
            </div>
          </div>
        </div>
      </section>

      {/* Certificates Grid */}
      <section className="py-16 bg-muted/50">
        <div className="container mx-auto px-4">
          <div className="text-center mb-12">
            <span className="section-tag">📜 Certificates</span>
            <h2 className="section-title">Certifications & Awards</h2>
          </div>
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-5">
            {certificates.map((c) => (
              <div key={c.title} className="card-hover bg-card border border-border rounded-2xl p-5 flex gap-4 items-start">
                <span className="text-3xl">{c.icon}</span>
                <div>
                  <h3 className="font-nunito font-bold text-sm text-foreground mb-0.5">{c.title}</h3>
                  <p className="text-xs text-primary font-medium mb-1">{c.issuer}</p>
                  <p className="text-xs text-muted-foreground">{c.date}</p>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Skill Levels */}
      <section className="py-16 bg-card">
        <div className="container mx-auto px-4">
          <div className="text-center mb-12">
            <span className="section-tag">📊 Skill Levels</span>
            <h2 className="section-title">Expertise & Progress</h2>
          </div>
          <div className="max-w-xl mx-auto space-y-5">
            {skills.map((s) => (
              <div key={s.label}>
                <div className="flex justify-between mb-1.5">
                  <span className="font-nunito font-semibold text-sm text-foreground">{s.label}</span>
                  <span className="text-xs text-muted-foreground font-medium">{s.level}%</span>
                </div>
                <div className="h-2.5 bg-muted rounded-full overflow-hidden">
                  <div
                    className={`h-full ${s.color} rounded-full transition-all duration-1000`}
                    style={{ width: `${s.level}%` }}
                  />
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Skill Badges */}
      <section className="py-16 bg-muted/50">
        <div className="container mx-auto px-4">
          <div className="text-center mb-10">
            <span className="section-tag">🎖️ Badges</span>
            <h2 className="section-title">Earned Badges</h2>
          </div>
          <div className="flex flex-wrap gap-3 justify-center max-w-2xl mx-auto">
            {[
              "🥇 Gold Swimmer", "📖 Super Reader", "🎵 Grade 5 Pianist",
              "🔬 Science Explorer", "🎨 Creative Artist", "✍️ Young Author",
              "🧮 Math Wizard", "⚽ Team Player", "🌍 Global Citizen",
              "🏆 Honor Roll", "🌱 Eco Champion", "💡 Problem Solver",
            ].map((badge, i) => (
              <span
                key={badge}
                className={`px-4 py-2 rounded-full font-nunito font-semibold text-sm ${badgeColors[i % badgeColors.length]} card-hover cursor-default`}
              >
                {badge}
              </span>
            ))}
          </div>
        </div>
      </section>

      <Footer />
    </div>
  );
}
