import { useState } from "react";
import Navbar from "@/components/Navbar";
import Footer from "@/components/Footer";
import { Mail, Phone, MapPin, Instagram, Youtube, Facebook, Send, CheckCircle } from "lucide-react";

export default function Contact() {
  const [form, setForm] = useState({ name: "", email: "", subject: "", message: "" });
  const [errors, setErrors] = useState<Record<string, string>>({});
  const [submitted, setSubmitted] = useState(false);

  const validate = () => {
    const newErrors: Record<string, string> = {};
    if (!form.name.trim()) newErrors.name = "Name is required.";
    if (!form.email.trim()) newErrors.email = "Email is required.";
    else if (!/\S+@\S+\.\S+/.test(form.email)) newErrors.email = "Please enter a valid email.";
    if (!form.message.trim()) newErrors.message = "Message is required.";
    else if (form.message.trim().length < 20) newErrors.message = "Message must be at least 20 characters.";
    return newErrors;
  };

  const handleChange = (e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement | HTMLSelectElement>) => {
    setForm((prev) => ({ ...prev, [e.target.name]: e.target.value }));
    if (errors[e.target.name]) setErrors((prev) => ({ ...prev, [e.target.name]: "" }));
  };

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    const newErrors = validate();
    if (Object.keys(newErrors).length > 0) {
      setErrors(newErrors);
      return;
    }
    setSubmitted(true);
  };

  return (
    <div className="min-h-screen">
      <Navbar />

      <section className="pt-24 pb-12 bg-gradient-hero">
        <div className="container mx-auto px-4 text-center">
          <span className="section-tag">📬 Contact</span>
          <h1 className="section-title text-4xl sm:text-5xl mt-2">Get in Touch</h1>
          <p className="section-subtitle max-w-xl mx-auto">
            Interested in Emma's profile? Want to collaborate or invite her to an event? Emma's parents would love to hear from you.
          </p>
        </div>
      </section>

      <section className="py-16 bg-background">
        <div className="container mx-auto px-4">
          <div className="grid grid-cols-1 lg:grid-cols-5 gap-10 max-w-5xl mx-auto">
            {/* Contact Info */}
            <div className="lg:col-span-2 space-y-6">
              <div>
                <h2 className="font-nunito font-bold text-2xl text-foreground mb-2">Parent Contact</h2>
                <p className="text-sm text-muted-foreground">David & Jennifer Wilson are happy to respond to all inquiries within 24–48 hours.</p>
              </div>

              <div className="space-y-4">
                {[
                  { icon: <Mail className="w-4 h-4" />, label: "Email", value: "parent@emmawilson.com", color: "bg-primary-light text-primary" },
                  { icon: <Phone className="w-4 h-4" />, label: "Phone", value: "+1 (555) 234-5678", color: "bg-gold-light text-gold" },
                  { icon: <MapPin className="w-4 h-4" />, label: "Location", value: "Portland, Oregon, USA", color: "bg-secondary text-secondary-foreground" },
                ].map((item) => (
                  <div key={item.label} className="flex items-center gap-3">
                    <div className={`w-9 h-9 rounded-xl ${item.color} flex items-center justify-center flex-shrink-0`}>
                      {item.icon}
                    </div>
                    <div>
                      <p className="text-xs text-muted-foreground font-medium">{item.label}</p>
                      <p className="text-sm font-semibold text-foreground font-nunito">{item.value}</p>
                    </div>
                  </div>
                ))}
              </div>

              {/* Social Media */}
              <div>
                <h3 className="font-nunito font-bold text-sm text-foreground mb-3">Follow Emma's Journey</h3>
                <div className="flex gap-3">
                  {[
                    { icon: <Instagram className="w-4 h-4" />, label: "@emmawilson_art", color: "hover:bg-primary-light hover:text-primary" },
                    { icon: <Youtube className="w-4 h-4" />, label: "Emma's Videos", color: "hover:bg-gold-light hover:text-gold" },
                    { icon: <Facebook className="w-4 h-4" />, label: "Emma Wilson", color: "hover:bg-secondary hover:text-secondary-foreground" },
                  ].map((s) => (
                    <button
                      key={s.label}
                      title={s.label}
                      className={`w-10 h-10 rounded-xl bg-muted flex items-center justify-center text-muted-foreground transition-all duration-200 ${s.color}`}
                    >
                      {s.icon}
                    </button>
                  ))}
                </div>
              </div>

              {/* Availability Note */}
              <div className="bg-primary-light rounded-2xl p-4">
                <p className="font-nunito font-bold text-sm text-primary mb-1">📋 Open For</p>
                <ul className="space-y-1">
                  {[
                    "School competitions & events",
                    "Art commissions & exhibitions",
                    "Music recitals & performances",
                    "Media features & interviews",
                  ].map((item) => (
                    <li key={item} className="flex items-center gap-1.5 text-xs text-primary/80">
                      <CheckCircle className="w-3 h-3 flex-shrink-0" /> {item}
                    </li>
                  ))}
                </ul>
              </div>
            </div>

            {/* Contact Form */}
            <div className="lg:col-span-3">
              {submitted ? (
                <div className="h-full flex flex-col items-center justify-center text-center bg-gradient-hero rounded-2xl p-10 border border-border">
                  <div className="w-16 h-16 rounded-full bg-primary-light flex items-center justify-center mb-4">
                    <CheckCircle className="w-8 h-8 text-primary" />
                  </div>
                  <h3 className="font-nunito font-extrabold text-2xl text-foreground mb-2">Message Sent! 🎉</h3>
                  <p className="text-muted-foreground text-sm max-w-xs">
                    Thank you for reaching out! David & Jennifer will get back to you within 24–48 hours.
                  </p>
                  <button
                    onClick={() => { setSubmitted(false); setForm({ name: "", email: "", subject: "", message: "" }); }}
                    className="btn-outline mt-6"
                  >
                    Send Another Message
                  </button>
                </div>
              ) : (
                <form onSubmit={handleSubmit} className="bg-card border border-border rounded-2xl p-7 space-y-5 shadow-card">
                  <h3 className="font-nunito font-bold text-xl text-foreground">Send a Message</h3>

                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-5">
                    <div>
                      <label className="block text-xs font-semibold text-foreground mb-1.5 font-nunito">Your Name *</label>
                      <input
                        type="text"
                        name="name"
                        value={form.name}
                        onChange={handleChange}
                        placeholder="John Smith"
                        className={`w-full px-4 py-2.5 rounded-xl border text-sm bg-background text-foreground placeholder:text-muted-foreground focus:outline-none focus:ring-2 focus:ring-primary/30 transition-all ${errors.name ? "border-destructive" : "border-input"}`}
                      />
                      {errors.name && <p className="text-destructive text-xs mt-1">{errors.name}</p>}
                    </div>
                    <div>
                      <label className="block text-xs font-semibold text-foreground mb-1.5 font-nunito">Email Address *</label>
                      <input
                        type="email"
                        name="email"
                        value={form.email}
                        onChange={handleChange}
                        placeholder="john@example.com"
                        className={`w-full px-4 py-2.5 rounded-xl border text-sm bg-background text-foreground placeholder:text-muted-foreground focus:outline-none focus:ring-2 focus:ring-primary/30 transition-all ${errors.email ? "border-destructive" : "border-input"}`}
                      />
                      {errors.email && <p className="text-destructive text-xs mt-1">{errors.email}</p>}
                    </div>
                  </div>

                  <div>
                    <label className="block text-xs font-semibold text-foreground mb-1.5 font-nunito">Subject</label>
                    <select
                      name="subject"
                      value={form.subject}
                      onChange={handleChange}
                      className="w-full px-4 py-2.5 rounded-xl border border-input text-sm bg-background text-foreground focus:outline-none focus:ring-2 focus:ring-primary/30 transition-all"
                    >
                      <option value="">Select a subject...</option>
                      <option>School Competition Invitation</option>
                      <option>Art Commission Request</option>
                      <option>Music Performance Inquiry</option>
                      <option>Media Feature Request</option>
                      <option>General Inquiry</option>
                    </select>
                  </div>

                  <div>
                    <label className="block text-xs font-semibold text-foreground mb-1.5 font-nunito">Message *</label>
                    <textarea
                      name="message"
                      value={form.message}
                      onChange={handleChange}
                      rows={5}
                      placeholder="Write your message here..."
                      className={`w-full px-4 py-2.5 rounded-xl border text-sm bg-background text-foreground placeholder:text-muted-foreground focus:outline-none focus:ring-2 focus:ring-primary/30 transition-all resize-none ${errors.message ? "border-destructive" : "border-input"}`}
                    />
                    {errors.message && <p className="text-destructive text-xs mt-1">{errors.message}</p>}
                  </div>

                  <button type="submit" className="btn-primary w-full justify-center">
                    Send Message <Send className="w-4 h-4" />
                  </button>
                </form>
              )}
            </div>
          </div>
        </div>
      </section>

      <Footer />
    </div>
  );
}
