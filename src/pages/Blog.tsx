import { Link } from "react-router-dom";
import Navbar from "@/components/Navbar";
import Footer from "@/components/Footer";
import blogStudy from "@/assets/blog-study.jpg";
import blogArt from "@/assets/blog-art.jpg";
import blogScience from "@/assets/blog-science.jpg";
import activitySwimming from "@/assets/activity-swimming.jpg";
import activityPiano from "@/assets/activity-piano.jpg";
import activityReading from "@/assets/activity-reading.jpg";
import { ArrowRight, Clock, Tag } from "lucide-react";

export const blogPosts = [
  {
    slug: "my-science-fair-journey",
    img: blogScience,
    category: "Science",
    date: "March 2, 2025",
    readTime: "4 min read",
    title: "How I Won the Science Fair With My Ocean Project",
    excerpt: "When my teacher announced the science fair, I knew exactly what I wanted to research: ocean plastic pollution. Here's the story of how I built my project, the challenges I faced, and what I learned along the way.",
    content: `When my teacher announced the science fair, I knew exactly what I wanted to research: ocean plastic pollution. I've always loved the ocean and I was sad to learn how much plastic ends up there every year.

My project was called "Ocean Ecosystems & Plastic Pollution." I spent 6 weeks researching, building models, and running experiments. I created a model showing how microplastics move through the food chain from tiny plankton all the way to large fish.

The hardest part was collecting data. I tested water samples from three local rivers and found microplastics in all of them. That was both scary and exciting at the same time!

On the day of the fair, I was very nervous. But when I started explaining my model to the judges, I forgot about being nervous and just talked about something I really love. The judges asked great questions and I knew all the answers.

When they announced first place, I couldn't believe it! This was one of the best days of my life. I learned that when you're passionate about something, it shows — and that's what wins awards.`
  },
  {
    slug: "learning-to-paint-watercolors",
    img: blogArt,
    category: "Art",
    date: "January 18, 2025",
    readTime: "3 min read",
    title: "My Watercolor Journey: From Blobs to Beautiful Forests",
    excerpt: "I started painting with watercolors two years ago and my first paintings looked like colorful blobs. Today, my artwork was exhibited at the Portland Young Artists Gallery. Here's how I improved.",
    content: `My first watercolor painting looked like a colorful blob with some green on top. Mom said it was "abstract" and put it on the fridge. I think she was just being kind!

But I didn't give up. Every week, I watched YouTube tutorials, practiced in my sketchbook, and learned new techniques. I discovered wet-on-wet, dry brushing, and how to mix colors to get exactly the right shade of autumn leaves.

After about a year of practice, I created my "Seasons of the Forest" series — four paintings showing the same forest scene in spring, summer, autumn, and winter. I was so proud of them.

When the Portland Young Artists Gallery selected my series for their spring exhibition, I cried happy tears. Over 500 children submitted artwork and only 10 were chosen. One of my paintings even sold to a family who saw the show!

My advice to anyone learning art: don't compare your beginning to someone else's middle. Everyone starts as a beginner.`
  },
  {
    slug: "becoming-a-faster-swimmer",
    img: activitySwimming,
    category: "Sports",
    date: "November 5, 2024",
    readTime: "5 min read",
    title: "From Last Place to Gold: My Swimming Championship Story",
    excerpt: "At my very first swim meet, I finished last in the 50m freestyle. One year later, I won the gold medal at the Oregon Youth Aquatics Championship. Coach Rivera says it's all about consistency.",
    content: `At my very first swim meet, I finished last. Dead last. My time was 48.2 seconds for 50m freestyle. The winner finished in 31.5 seconds. I cried the whole drive home.

Coach Rivera sat with me that evening and said something I'll never forget: "Emma, today you found out where you start. Now let's find out where you'll finish."

From that day, I started training 4 days a week. Every practice, I focused on one thing: my technique. Coach taught me how to do a proper flip turn, how to breathe without lifting my head too high, and how to maximize my kick efficiency.

Eleven months later, I stood on the starting block at the Oregon Youth Aquatics Championship, heart pounding. When the starter pistol fired, I dove in and everything clicked. I touched the wall and heard the crowd cheering.

My time: 32.1 seconds. First place.

I've learned that success isn't about talent — it's about showing up every day and doing the work, even when it's hard.`
  },
  {
    slug: "piano-grade-5-exam",
    img: activityPiano,
    category: "Music",
    date: "September 22, 2024",
    readTime: "4 min read",
    title: "Passing My Grade 5 Piano Exam With Distinction",
    excerpt: "The Royal Conservatory Grade 5 piano exam is the hardest thing I've ever done. Three pieces, sight-reading, ear training, and theory — all in one hour. Here's how I prepared and what it felt like.",
    content: `The Grade 5 Royal Conservatory exam terrified me. My teacher, Ms. Patterson, told me I had to perform three pieces from memory, sight-read a piece I'd never seen before, demonstrate ear training, and answer theory questions — all in one sitting.

I practiced for five months. Every day, 45 minutes, without fail. Some days I really didn't want to practice, but Mom reminded me: "Would you rather practice today, or be nervous at the exam?"

The hardest piece was the Bach Prelude in C Major. It has almost no rests and requires perfect finger independence. I played it so many times I could play it in my sleep. Sometimes I actually did — Dad says I was moving my fingers under the blanket at night.

On exam day, I walked into the examination room and took three deep breaths. When I started playing my first piece — the Mozart Sonata — all my nervousness disappeared. My fingers just knew what to do.

I passed with Distinction — the highest possible mark. Ms. Patterson cried. I cried. Mom definitely cried.

If you're preparing for a music exam: trust your practice. Your fingers know more than your brain thinks.`
  },
  {
    slug: "100-books-before-11",
    img: activityReading,
    category: "Reading",
    date: "July 30, 2024",
    readTime: "3 min read",
    title: "I Read 100 Books Before My 10th Birthday",
    excerpt: "When I was 8, I made a list of 100 books I wanted to read before turning 10. I finished my last book three weeks before my birthday. Here are my top 5 favorites and why reading changed my life.",
    content: `When I was 8 years old, I made a big list called "100 Books Before I'm 10." I taped it on my wall and put a star next to each one as I finished it.

I read fantasy books, mystery books, science books, biography books, and everything in between. I read at breakfast, during car rides, before bed, and sometimes even while eating lunch at school (Mom says this is a bad habit).

My top 5 favorite books from the list:
1. "The Lightning Thief" by Rick Riordan — because Percy is like me: determined and a little bit chaotic
2. "Charlotte's Web" by E.B. White — I cried so much at the end
3. "The Wild Robot" by Peter Brown — it taught me about belonging and friendship
4. "A Wrinkle in Time" by Madeleine L'Engle — Meg is my hero
5. "Wonder" by R.J. Palacio — changed how I treat people who are different from me

I finished book #100 (Charlotte's Web for the second time) on February 24th, three weeks before my birthday. I rang a little bell I have on my desk.

Reading makes you live a thousand different lives. I highly recommend it.`
  },
  {
    slug: "school-garden-project",
    img: blogStudy,
    category: "School",
    date: "May 14, 2024",
    readTime: "3 min read",
    title: "How Our Class Planted a School Garden",
    excerpt: "This spring, our class took over an empty corner of the school yard and turned it into a vegetable and flower garden. I was the lead researcher and it taught me so much about teamwork and nature.",
    content: `This spring, our teacher Ms. Thompson asked our class: "What would you do with an empty corner of the school yard?" I immediately raised my hand: "A garden!"

It took three months of planning. I volunteered to research which plants grow best in Oregon soil and climate. I created a presentation with 14 slides (maybe a little too many, but Ms. Thompson was very patient).

Our class planted tomatoes, sunflowers, herbs, marigolds, and snap peas. We divided into teams: a Planting Team, a Watering Team, a Research Team, and a Documentation Team. I was on the Research Team and also helped with Documentation.

The hardest part was waiting. Plants grow slowly! We checked every day and nothing seemed to happen for two weeks. Then one morning, we saw tiny green sprouts and the whole class cheered.

By June, our garden had real tomatoes on the vines. We made pasta sauce from them and ate it at our end-of-year class party. Best pasta sauce I've ever tasted — probably because we grew it ourselves.

I learned that patience is the most important skill in gardening. And in life.`
  },
];

export default function Blog() {
  return (
    <div className="min-h-screen">
      <Navbar />

      <section className="pt-24 pb-12 bg-gradient-hero">
        <div className="container mx-auto px-4 text-center">
          <span className="section-tag">✍️ Blog</span>
          <h1 className="section-title text-4xl sm:text-5xl mt-2">Emma's Learning Journal</h1>
          <p className="section-subtitle max-w-xl mx-auto">Stories, reflections, and adventures written by Emma herself — and sometimes with a little help from Mom.</p>
        </div>
      </section>

      <section className="py-16 bg-background">
        <div className="container mx-auto px-4">
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
            {blogPosts.map((post) => (
              <div key={post.slug} className="card-hover bg-card border border-border rounded-2xl overflow-hidden flex flex-col">
                <div className="relative h-48 overflow-hidden">
                  <img
                    src={post.img}
                    alt={post.title}
                    className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-500"
                    loading="lazy"
                  />
                  <div className="absolute top-3 left-3">
                    <span className="profile-badge bg-card/95 text-primary shadow-sm px-2.5 py-1 rounded-full text-xs font-semibold font-nunito">
                      {post.category}
                    </span>
                  </div>
                </div>
                <div className="p-5 flex flex-col flex-1">
                  <div className="flex items-center gap-3 mb-3">
                    <span className="flex items-center gap-1 text-xs text-muted-foreground">
                      <Clock className="w-3 h-3" /> {post.date}
                    </span>
                    <span className="flex items-center gap-1 text-xs text-muted-foreground">
                      <Tag className="w-3 h-3" /> {post.readTime}
                    </span>
                  </div>
                  <h3 className="font-nunito font-bold text-base text-foreground mb-2 leading-snug flex-1">{post.title}</h3>
                  <p className="text-sm text-muted-foreground leading-relaxed mb-4 line-clamp-3">{post.excerpt}</p>
                  <Link
                    to={`/blog/${post.slug}`}
                    className="btn-outline self-start !py-2 !px-4 text-xs"
                  >
                    Read More <ArrowRight className="w-3 h-3" />
                  </Link>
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
