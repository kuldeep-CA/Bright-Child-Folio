import Navbar from "@/components/Navbar";
import Footer from "@/components/Footer";
import activitySwimming from "@/assets/activity-swimming.jpg";
import activityArt from "@/assets/activity-art.jpg";
import activityPiano from "@/assets/activity-piano.jpg";
import activitySoccer from "@/assets/activity-soccer.jpg";

const sports = [
  { img: activitySwimming, title: "Competitive Swimming", desc: "Emma trains 4 days a week and competes in regional championships. She holds the under-10 record for 50m freestyle in her school district.", badge: "🥇 Regional Champion", since: "Since age 7" },
  { img: activitySoccer, title: "Soccer", desc: "Playing on the Portland Pineapples youth team every Saturday. Emma loves being a midfielder and has scored 8 goals this season.", badge: "⚽ Team Player", since: "Since age 8" },
];

const arts = [
  { img: activityArt, title: "Painting & Drawing", desc: "Emma's preferred medium is watercolor. Her series 'Seasons of the Forest' was exhibited at the Portland Young Artists Gallery in 2024.", badge: "🎨 Exhibited Artist" },
  { img: activityPiano, title: "Piano", desc: "Practicing 45 minutes daily, Emma passed her Grade 5 Royal Conservatory exam with Distinction. She performs at school recitals twice a year.", badge: "🎹 Grade 5 Certified" },
];

const projects = [
  { emoji: "🌊", title: "Ocean Ecosystems & Plastic Pollution", desc: "1st place at the Oregon Regional Science Fair 2025. Emma created a model showing the impact of microplastics on marine life.", award: "1st Place — Science Fair 2025" },
  { emoji: "✍️", title: "The Forest That Remembered", desc: "A 12-page illustrated storybook written and illustrated by Emma. Published in the Young Authors Anthology 2024.", award: "Published — Young Authors 2024" },
  { emoji: "🔢", title: "Math Olympiad Preparation", desc: "Emma spends 30 minutes daily on advanced math problem sets, preparing for the state-level Math Olympiad.", award: "Top 10% — District Math Test" },
];

const routine = [
  { time: "6:00 AM", activity: "Wake up & morning stretch", emoji: "☀️" },
  { time: "6:30 AM", activity: "Swimming practice (Mon, Wed, Fri)", emoji: "🏊" },
  { time: "8:00 AM", activity: "Breakfast with family", emoji: "🥞" },
  { time: "8:45 AM", activity: "School starts", emoji: "🏫" },
  { time: "3:30 PM", activity: "School ends / homework time", emoji: "📚" },
  { time: "5:00 PM", activity: "Piano practice (45 min)", emoji: "🎹" },
  { time: "5:45 PM", activity: "Outdoor play / soccer (Sat)", emoji: "⚽" },
  { time: "6:30 PM", activity: "Dinner with family", emoji: "🍽️" },
  { time: "7:30 PM", activity: "Free time — reading or art", emoji: "🎨" },
  { time: "9:00 PM", activity: "Bedtime & reading before sleep", emoji: "🌙" },
];

export default function Activities() {
  return (
    <div className="min-h-screen">
      <Navbar />

      <section className="pt-24 pb-12 bg-gradient-hero">
        <div className="container mx-auto px-4 text-center">
          <span className="section-tag">🎯 Activities</span>
          <h1 className="section-title text-4xl sm:text-5xl mt-2">Emma's Activities</h1>
          <p className="section-subtitle max-w-xl mx-auto">Sports, art, projects, and her daily routine — a full look at Emma's vibrant life.</p>
        </div>
      </section>

      {/* Sports */}
      <section className="py-16 bg-card">
        <div className="container mx-auto px-4">
          <div className="text-center mb-12">
            <span className="section-tag">🏅 Sports</span>
            <h2 className="section-title">Athletic Activities</h2>
          </div>
          <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
            {sports.map((s) => (
              <div key={s.title} className="card-hover bg-background border border-border rounded-2xl overflow-hidden">
                <div className="relative h-52 overflow-hidden">
                  <img src={s.img} alt={s.title} className="w-full h-full object-cover" />
                  <div className="absolute top-3 left-3">
                    <span className="profile-badge bg-card/95 text-foreground shadow-sm px-3 py-1.5 rounded-full text-xs font-semibold">{s.badge}</span>
                  </div>
                </div>
                <div className="p-5">
                  <div className="flex items-start justify-between mb-2">
                    <h3 className="font-nunito font-bold text-lg text-foreground">{s.title}</h3>
                    <span className="text-xs text-muted-foreground bg-muted px-2.5 py-1 rounded-full font-medium">{s.since}</span>
                  </div>
                  <p className="text-sm text-muted-foreground leading-relaxed">{s.desc}</p>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Arts */}
      <section className="py-16 bg-muted/50">
        <div className="container mx-auto px-4">
          <div className="text-center mb-12">
            <span className="section-tag">🎨 Arts</span>
            <h2 className="section-title">Art & Creativity</h2>
          </div>
          <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
            {arts.map((a) => (
              <div key={a.title} className="card-hover bg-card border border-border rounded-2xl overflow-hidden">
                <div className="relative h-52 overflow-hidden">
                  <img src={a.img} alt={a.title} className="w-full h-full object-cover" />
                  <div className="absolute top-3 left-3">
                    <span className="profile-badge bg-card/95 text-foreground shadow-sm px-3 py-1.5 rounded-full text-xs font-semibold">{a.badge}</span>
                  </div>
                </div>
                <div className="p-5">
                  <h3 className="font-nunito font-bold text-lg text-foreground mb-2">{a.title}</h3>
                  <p className="text-sm text-muted-foreground leading-relaxed">{a.desc}</p>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Projects */}
      <section className="py-16 bg-card">
        <div className="container mx-auto px-4">
          <div className="text-center mb-12">
            <span className="section-tag">🔬 Projects</span>
            <h2 className="section-title">School Projects</h2>
          </div>
          <div className="grid grid-cols-1 sm:grid-cols-3 gap-5">
            {projects.map((p) => (
              <div key={p.title} className="card-hover bg-background border border-border rounded-2xl p-5">
                <span className="text-4xl block mb-3">{p.emoji}</span>
                <h3 className="font-nunito font-bold text-base text-foreground mb-2">{p.title}</h3>
                <p className="text-sm text-muted-foreground leading-relaxed mb-4">{p.desc}</p>
                <span className="profile-badge bg-gold-light text-gold px-3 py-1.5 rounded-full text-xs font-semibold">{p.award}</span>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Daily Routine */}
      <section className="py-16 bg-muted/50">
        <div className="container mx-auto px-4">
          <div className="text-center mb-12">
            <span className="section-tag">⏰ Routine</span>
            <h2 className="section-title">Emma's Daily Schedule</h2>
          </div>
          <div className="max-w-lg mx-auto space-y-3">
            {routine.map((r) => (
              <div key={r.time} className="flex gap-4 items-center bg-card border border-border rounded-xl px-4 py-3 card-hover">
                <span className="font-nunito font-bold text-xs text-primary w-16 flex-shrink-0">{r.time}</span>
                <span className="w-px h-6 bg-border" />
                <span className="text-lg">{r.emoji}</span>
                <span className="text-sm text-foreground font-medium">{r.activity}</span>
              </div>
            ))}
          </div>
        </div>
      </section>

      <Footer />
    </div>
  );
}
