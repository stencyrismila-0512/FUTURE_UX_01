import { useState } from "react";
import {
  Phone,
  MapPin,
  Clock,
  Star,
  ChevronDown,
  ChevronUp,
  Menu,
  X,
  Check,
  ArrowRight,
  Mail,
  Shield,
  Award,
  Users,
  Smile,
  Heart,
  Zap,
  Sparkles,
  CalendarCheck,
} from "lucide-react";

type Page = "home" | "services" | "contact";

const NAV_LINKS: { label: string; page: Page }[] = [
  { label: "Home", page: "home" },
  { label: "Services", page: "services" },
  { label: "Contact", page: "contact" },
];

function Navbar({ current, navigate }: { current: Page; navigate: (p: Page) => void }) {
  const [open, setOpen] = useState(false);

  return (
    <header className="fixed top-0 left-0 right-0 z-50 bg-white/95 backdrop-blur-sm border-b border-border">
      <div className="max-w-6xl mx-auto px-6 h-16 flex items-center justify-between">
        <button
          onClick={() => navigate("home")}
          className="flex items-center gap-2.5 group"
        >
          <div className="w-8 h-8 rounded-full bg-primary flex items-center justify-center">
            <Smile size={16} className="text-white" />
          </div>
          <span style={{ fontFamily: "DM Serif Display, serif" }} className="text-lg font-normal text-foreground tracking-tight">
            PureSmile<span className="text-primary">Dental</span>
          </span>
        </button>

        <nav className="hidden md:flex items-center gap-8">
          {NAV_LINKS.map((l) => (
            <button
              key={l.page}
              onClick={() => navigate(l.page)}
              className={`text-sm font-medium transition-colors ${
                current === l.page
                  ? "text-primary"
                  : "text-muted-foreground hover:text-foreground"
              }`}
            >
              {l.label}
            </button>
          ))}
        </nav>

        <div className="hidden md:flex items-center gap-3">
          <a href="tel:+15551234567" className="flex items-center gap-1.5 text-sm font-medium text-foreground hover:text-primary transition-colors">
            <Phone size={14} className="text-primary" />
            (555) 123-4567
          </a>
          <button
            onClick={() => navigate("contact")}
            className="bg-primary text-white text-sm font-semibold px-4 py-2 rounded-md hover:bg-blue-700 transition-colors"
          >
            Book Appointment
          </button>
        </div>

        <button className="md:hidden text-foreground" onClick={() => setOpen(!open)}>
          {open ? <X size={20} /> : <Menu size={20} />}
        </button>
      </div>

      {open && (
        <div className="md:hidden bg-white border-t border-border px-6 py-4 flex flex-col gap-4">
          {NAV_LINKS.map((l) => (
            <button
              key={l.page}
              onClick={() => { navigate(l.page); setOpen(false); }}
              className={`text-left text-sm font-medium ${current === l.page ? "text-primary" : "text-foreground"}`}
            >
              {l.label}
            </button>
          ))}
          <button
            onClick={() => { navigate("contact"); setOpen(false); }}
            className="bg-primary text-white text-sm font-semibold px-4 py-2.5 rounded-md w-full mt-1"
          >
            Book Appointment
          </button>
        </div>
      )}
    </header>
  );
}

function Footer({ navigate }: { navigate: (p: Page) => void }) {
  return (
    <footer className="bg-foreground text-white pt-14 pb-8">
      <div className="max-w-6xl mx-auto px-6">
        <div className="grid grid-cols-1 md:grid-cols-4 gap-10 mb-12">
          <div className="md:col-span-2">
            <div className="flex items-center gap-2.5 mb-4">
              <div className="w-8 h-8 rounded-full bg-primary flex items-center justify-center">
                <Smile size={16} className="text-white" />
              </div>
              <span style={{ fontFamily: "DM Serif Display, serif" }} className="text-lg">
                PureSmile<span className="text-blue-400">Dental</span>
              </span>
            </div>
            <p className="text-white/60 text-sm leading-relaxed max-w-xs">
              Providing exceptional dental care in a comfortable, modern environment. Your healthy smile is our priority.
            </p>
          </div>
          <div>
            <h4 className="text-sm font-semibold mb-4 text-white/80 uppercase tracking-wider">Pages</h4>
            <div className="flex flex-col gap-2.5">
              {NAV_LINKS.map((l) => (
                <button key={l.page} onClick={() => navigate(l.page)} className="text-sm text-white/60 hover:text-white text-left transition-colors">
                  {l.label}
                </button>
              ))}
            </div>
          </div>
          <div>
            <h4 className="text-sm font-semibold mb-4 text-white/80 uppercase tracking-wider">Contact</h4>
            <div className="flex flex-col gap-3 text-sm text-white/60">
              <span className="flex items-start gap-2">
                <MapPin size={14} className="text-blue-400 mt-0.5 shrink-0" />
                241 Wellness Blvd, Suite 300<br />San Francisco, CA 94102
              </span>
              <span className="flex items-center gap-2">
                <Phone size={14} className="text-blue-400 shrink-0" />
                (555) 123-4567
              </span>
              <span className="flex items-center gap-2">
                <Mail size={14} className="text-blue-400 shrink-0" />
                hello@puresmile.dental
              </span>
            </div>
          </div>
        </div>
        <div className="border-t border-white/10 pt-6 flex flex-col md:flex-row items-center justify-between gap-3 text-xs text-white/40">
          <span>© 2024 PureSmile Dental. All rights reserved.</span>
          <span>Privacy Policy · Terms of Service</span>
        </div>
      </div>
    </footer>
  );
}

// ─── FAQ Accordion ──────────────────────────────────────────────────────────

const FAQS = [
  {
    q: "How often should I visit the dentist?",
    a: "We recommend visiting every six months for a routine cleaning and examination. Patients with specific conditions like gum disease may benefit from more frequent visits.",
  },
  {
    q: "Do you accept dental insurance?",
    a: "Yes, we accept most major dental insurance plans. Our team will verify your benefits before your appointment and help maximize your coverage.",
  },
  {
    q: "What should I expect during my first visit?",
    a: "Your first visit includes a comprehensive oral exam, full-mouth X-rays, a professional cleaning, and a personalized treatment plan discussion with your dentist.",
  },
  {
    q: "Is teeth whitening safe?",
    a: "Absolutely. Our professional whitening treatments are clinically tested and supervised by your dentist, delivering safe, predictable results that far exceed over-the-counter products.",
  },
  {
    q: "What financing options are available?",
    a: "We offer 0% interest financing through CareCredit and in-house payment plans. We believe great dental care should be accessible to everyone.",
  },
  {
    q: "Do you treat dental anxiety?",
    a: "Yes. We offer nitrous oxide sedation and a calm, supportive environment designed specifically for anxious patients. Just let us know and we'll take extra care.",
  },
];

function FAQAccordion() {
  const [openIdx, setOpenIdx] = useState<number | null>(null);
  return (
    <div className="divide-y divide-border">
      {FAQS.map((faq, i) => (
        <div key={i}>
          <button
            className="w-full flex items-center justify-between py-5 text-left gap-4 group"
            onClick={() => setOpenIdx(openIdx === i ? null : i)}
          >
            <span className="font-medium text-foreground text-sm md:text-base group-hover:text-primary transition-colors">
              {faq.q}
            </span>
            {openIdx === i ? (
              <ChevronUp size={18} className="text-primary shrink-0" />
            ) : (
              <ChevronDown size={18} className="text-muted-foreground shrink-0" />
            )}
          </button>
          {openIdx === i && (
            <p className="pb-5 text-sm text-muted-foreground leading-relaxed">
              {faq.a}
            </p>
          )}
        </div>
      ))}
    </div>
  );
}

// ─── Appointment Form ────────────────────────────────────────────────────────

function AppointmentForm({ compact = false }: { compact?: boolean }) {
  const [submitted, setSubmitted] = useState(false);
  const [form, setForm] = useState({ name: "", email: "", phone: "", service: "", message: "", date: "" });

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    setSubmitted(true);
  };

  if (submitted) {
    return (
      <div className="flex flex-col items-center justify-center py-12 text-center gap-4">
        <div className="w-14 h-14 rounded-full bg-green-50 flex items-center justify-center">
          <Check size={24} className="text-green-600" />
        </div>
        <div>
          <h3 className="font-semibold text-foreground mb-1">
            Appointment Request Received!
          </h3>
          <p className="text-sm text-muted-foreground">
            We'll call you within 1 business hour to confirm your appointment.
          </p>
        </div>
      </div>
    );
  }

  return (
    <form onSubmit={handleSubmit} className="flex flex-col gap-4">
      <div className={`grid ${compact ? "grid-cols-1" : "grid-cols-1 sm:grid-cols-2"} gap-4`}>
        <div>
          <label className="block text-xs font-semibold text-foreground mb-1.5 uppercase tracking-wide">
            Full Name
          </label>
          <input
            required
            value={form.name}
            onChange={(e) => setForm({ ...form, name: e.target.value })}
            placeholder="Dr. Jane Smith"
            className="w-full px-3.5 py-2.5 rounded-md border border-border bg-input-background text-sm text-foreground placeholder:text-muted-foreground focus:outline-none focus:ring-2 focus:ring-ring focus:border-primary transition"
          />
        </div>
        <div>
          <label className="block text-xs font-semibold text-foreground mb-1.5 uppercase tracking-wide">
            Email Address
          </label>
          <input
            required
            type="email"
            value={form.email}
            onChange={(e) => setForm({ ...form, email: e.target.value })}
            placeholder="jane@example.com"
            className="w-full px-3.5 py-2.5 rounded-md border border-border bg-input-background text-sm text-foreground placeholder:text-muted-foreground focus:outline-none focus:ring-2 focus:ring-ring focus:border-primary transition"
          />
        </div>
        <div>
          <label className="block text-xs font-semibold text-foreground mb-1.5 uppercase tracking-wide">
            Phone Number
          </label>
          <input
            required
            type="tel"
            value={form.phone}
            onChange={(e) => setForm({ ...form, phone: e.target.value })}
            placeholder="(555) 000-0000"
            className="w-full px-3.5 py-2.5 rounded-md border border-border bg-input-background text-sm text-foreground placeholder:text-muted-foreground focus:outline-none focus:ring-2 focus:ring-ring focus:border-primary transition"
          />
        </div>
        <div>
          <label className="block text-xs font-semibold text-foreground mb-1.5 uppercase tracking-wide">
            Preferred Date
          </label>
          <input
            type="date"
            value={form.date}
            onChange={(e) => setForm({ ...form, date: e.target.value })}
            className="w-full px-3.5 py-2.5 rounded-md border border-border bg-input-background text-sm text-foreground focus:outline-none focus:ring-2 focus:ring-ring focus:border-primary transition"
          />
        </div>
      </div>
      <div>
        <label className="block text-xs font-semibold text-foreground mb-1.5 uppercase tracking-wide">
          Service Needed
        </label>
        <select
          value={form.service}
          onChange={(e) => setForm({ ...form, service: e.target.value })}
          className="w-full px-3.5 py-2.5 rounded-md border border-border bg-input-background text-sm text-foreground focus:outline-none focus:ring-2 focus:ring-ring focus:border-primary transition"
        >
          <option value="">Select a service…</option>
          <option>General Checkup & Cleaning</option>
          <option>Teeth Whitening</option>
          <option>Dental Implants</option>
          <option>Invisalign / Orthodontics</option>
          <option>Root Canal Therapy</option>
          <option>Veneers & Cosmetic Dentistry</option>
          <option>Emergency Dental Care</option>
          <option>Other</option>
        </select>
      </div>
      {!compact && (
        <div>
          <label className="block text-xs font-semibold text-foreground mb-1.5 uppercase tracking-wide">
            Message (optional)
          </label>
          <textarea
            rows={3}
            value={form.message}
            onChange={(e) => setForm({ ...form, message: e.target.value })}
            placeholder="Any specific concerns or questions?"
            className="w-full px-3.5 py-2.5 rounded-md border border-border bg-input-background text-sm text-foreground placeholder:text-muted-foreground focus:outline-none focus:ring-2 focus:ring-ring focus:border-primary transition resize-none"
          />
        </div>
      )}
      <button
        type="submit"
        className="w-full bg-primary text-white font-semibold py-3 rounded-md hover:bg-blue-700 active:bg-blue-800 transition-colors flex items-center justify-center gap-2 mt-1"
      >
        <CalendarCheck size={16} />
        Request Appointment
      </button>
      <p className="text-xs text-muted-foreground text-center">
        We respond within 1 business hour · No commitment required
      </p>
    </form>
  );
}

// ─── Testimonials ────────────────────────────────────────────────────────────

const TESTIMONIALS = [
  {
    name: "Sarah Chen",
    role: "Patient since 2019",
    photo: "https://images.unsplash.com/photo-1494790108377-be9c29b29330?w=80&h=80&fit=crop&auto=format",
    text: "I used to dread the dentist. PureSmile completely changed that. The team is warm, gentle, and the office is spotless. My smile has never looked better.",
    stars: 5,
  },
  {
    name: "Marcus Williams",
    role: "Patient since 2021",
    photo: "https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?w=80&h=80&fit=crop&auto=format",
    text: "Had my implants done here after years of putting it off. The procedure was painless and the results are exactly what I wanted. Worth every penny.",
    stars: 5,
  },
  {
    name: "Priya Nair",
    role: "Patient since 2022",
    photo: "https://images.unsplash.com/photo-1438761681033-6461ffad8d80?w=80&h=80&fit=crop&auto=format",
    text: "The Invisalign process was smooth from start to finish. Dr. Reeves walked me through every stage and I finished 3 weeks ahead of schedule. Absolutely thrilled.",
    stars: 5,
  },
];

// ─── Homepage ────────────────────────────────────────────────────────────────

const HOME_SERVICES = [
  { icon: Sparkles, label: "Teeth Whitening", desc: "Professional-grade results in a single visit." },
  { icon: Shield, label: "Preventive Care", desc: "Cleanings, exams, and X-rays to protect your health." },
  { icon: Zap, label: "Dental Implants", desc: "Permanent, natural-looking tooth replacement." },
  { icon: Smile, label: "Cosmetic Dentistry", desc: "Veneers, bonding, and complete smile makeovers." },
];

function HomePage({ navigate }: { navigate: (p: Page) => void }) {
  return (
    <div>
      {/* Hero */}
      <section className="min-h-screen flex items-center pt-16 bg-white overflow-hidden">
        <div className="max-w-6xl mx-auto px-6 w-full py-20">
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-16 items-center">
            <div>
              <div className="inline-flex items-center gap-2 bg-secondary text-primary text-xs font-semibold px-3 py-1.5 rounded-full mb-6 border border-primary/10">
                <Star size={11} fill="currentColor" />
                Rated #1 Dental Clinic in San Francisco — 2024
              </div>
              <h1
                style={{ fontFamily: "DM Serif Display, serif" }}
                className="text-5xl lg:text-6xl font-normal text-foreground leading-[1.1] mb-6"
              >
                A Smile You'll
                <br />
                <span className="text-primary italic">Love Forever</span>
              </h1>
              <p className="text-base text-muted-foreground leading-relaxed mb-8 max-w-md">
                Expert dental care delivered with precision and warmth. From routine cleanings to full smile transformations — we're with you at every step.
              </p>
              <div className="flex flex-col sm:flex-row gap-3">
                <button
                  onClick={() => navigate("contact")}
                  className="bg-primary text-white font-semibold px-7 py-3.5 rounded-md hover:bg-blue-700 transition-colors flex items-center justify-center gap-2"
                >
                  <CalendarCheck size={16} />
                  Book Free Consultation
                </button>
                <button
                  onClick={() => navigate("services")}
                  className="border border-border text-foreground font-semibold px-7 py-3.5 rounded-md hover:border-primary hover:text-primary transition-colors flex items-center justify-center gap-2"
                >
                  View Services
                  <ArrowRight size={16} />
                </button>
              </div>
              <div className="flex items-center gap-6 mt-10 pt-8 border-t border-border">
                {[
                  { value: "18+", label: "Years Experience" },
                  { value: "4,800+", label: "Happy Patients" },
                  { value: "4.9★", label: "Google Rating" },
                ].map((s) => (
                  <div key={s.label}>
                    <div
                      style={{ fontFamily: "DM Serif Display, serif" }}
                      className="text-2xl font-normal text-primary"
                    >
                      {s.value}
                    </div>
                    <div className="text-xs text-muted-foreground mt-0.5">{s.label}</div>
                  </div>
                ))}
              </div>
            </div>
            <div className="relative">
              <div className="absolute inset-0 bg-secondary rounded-3xl translate-x-4 translate-y-4 -z-10" />
              <img
                src="https://images.unsplash.com/photo-1606811841689-23dfddce3e95?w=700&h=750&fit=crop&auto=format"
                alt="Smiling patient at PureSmile Dental clinic"
                className="w-full h-[520px] object-cover rounded-3xl"
              />
              <div className="absolute -bottom-4 -left-4 bg-white border border-border rounded-xl px-4 py-3 shadow-lg flex items-center gap-3">
                <div className="w-10 h-10 rounded-full bg-green-50 flex items-center justify-center">
                  <Check size={16} className="text-green-600" />
                </div>
                <div>
                  <div className="text-xs font-semibold text-foreground">Today's availability</div>
                  <div className="text-xs text-muted-foreground">3 slots remaining</div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Trust Bar */}
      <section className="bg-primary py-5">
        <div className="max-w-6xl mx-auto px-6">
          <div className="flex flex-wrap justify-center md:justify-between items-center gap-4 text-white/80 text-sm">
            {[
              { icon: Shield, text: "All Insurance Accepted" },
              { icon: Heart, text: "Anxiety-Friendly Environment" },
              { icon: Clock, text: "Same-Day Emergency Appointments" },
              { icon: Award, text: "Board-Certified Dentists" },
              { icon: Users, text: "Family Practice — All Ages" },
            ].map((item) => (
              <div key={item.text} className="flex items-center gap-2 text-white/90">
                <item.icon size={15} className="text-blue-200" />
                <span className="text-sm font-medium">{item.text}</span>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Services Preview */}
      <section className="py-24 bg-white">
        <div className="max-w-6xl mx-auto px-6">
          <div className="text-center mb-14">
            <p className="text-primary text-xs font-semibold uppercase tracking-widest mb-3">Our Services</p>
            <h2
              style={{ fontFamily: "DM Serif Display, serif" }}
              className="text-4xl font-normal text-foreground"
            >
              Comprehensive Care, <span className="text-primary italic">Under One Roof</span>
            </h2>
          </div>
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
            {HOME_SERVICES.map((s) => (
              <div
                key={s.label}
                className="group p-6 rounded-xl border border-border hover:border-primary/30 hover:shadow-md transition-all cursor-default"
              >
                <div className="w-11 h-11 rounded-lg bg-secondary flex items-center justify-center mb-4 group-hover:bg-primary transition-colors">
                  <s.icon size={20} className="text-primary group-hover:text-white transition-colors" />
                </div>
                <h3 className="font-semibold text-foreground mb-2 text-base">{s.label}</h3>
                <p className="text-sm text-muted-foreground leading-relaxed">{s.desc}</p>
              </div>
            ))}
          </div>
          <div className="text-center mt-10">
            <button
              onClick={() => navigate("services")}
              className="border border-primary text-primary font-semibold px-7 py-3 rounded-md hover:bg-primary hover:text-white transition-colors"
            >
              See All Services
            </button>
          </div>
        </div>
      </section>

      {/* Why Choose Us */}
      <section className="py-24 bg-muted">
        <div className="max-w-6xl mx-auto px-6">
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-16 items-center">
            <div className="relative">
              <img
                src="https://images.unsplash.com/photo-1629909613654-28e377c37b09?w=600&h=700&fit=crop&auto=format"
                alt="Modern dental examination room at PureSmile"
                className="w-full h-[480px] object-cover rounded-2xl"
              />
              <div className="absolute top-6 -right-4 bg-white border border-border rounded-xl px-5 py-4 shadow-lg max-w-[180px]">
                <div className="flex gap-0.5 mb-1.5">
                  {[...Array(5)].map((_, i) => (
                    <Star key={i} size={12} className="text-yellow-400 fill-yellow-400" />
                  ))}
                </div>
                <p className="text-xs text-foreground font-medium">"Best dental experience I've ever had."</p>
                <p className="text-xs text-muted-foreground mt-1">— Alex K., Google Review</p>
              </div>
            </div>
            <div>
              <p className="text-primary text-xs font-semibold uppercase tracking-widest mb-3">Why PureSmile</p>
              <h2
                style={{ fontFamily: "DM Serif Display, serif" }}
                className="text-4xl font-normal text-foreground mb-6 leading-snug"
              >
                Where Clinical Excellence Meets <span className="text-primary italic">Genuine Care</span>
              </h2>
              <div className="flex flex-col gap-5">
                {[
                  { icon: Award, title: "Board-Certified Specialists", desc: "Every dentist on our team holds advanced certifications and keeps current with the latest techniques." },
                  { icon: Zap, title: "State-of-the-Art Technology", desc: "Digital X-rays, 3D scanning, and same-day crowns via CEREC technology." },
                  { icon: Heart, title: "Patient-First Approach", desc: "We spend time understanding your goals and ensure every visit is comfortable and anxiety-free." },
                  { icon: Shield, title: "Transparent Pricing", desc: "No hidden fees. Clear treatment plans with upfront cost breakdowns before any work begins." },
                ].map((item) => (
                  <div key={item.title} className="flex gap-4">
                    <div className="w-10 h-10 rounded-lg bg-secondary flex items-center justify-center shrink-0 mt-0.5">
                      <item.icon size={18} className="text-primary" />
                    </div>
                    <div>
                      <h4 className="font-semibold text-foreground text-sm mb-1">{item.title}</h4>
                      <p className="text-sm text-muted-foreground leading-relaxed">{item.desc}</p>
                    </div>
                  </div>
                ))}
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Testimonials */}
      <section className="py-24 bg-white">
        <div className="max-w-6xl mx-auto px-6">
          <div className="text-center mb-14">
            <p className="text-primary text-xs font-semibold uppercase tracking-widest mb-3">Patient Stories</p>
            <h2
              style={{ fontFamily: "DM Serif Display, serif" }}
              className="text-4xl font-normal text-foreground"
            >
              Loved by Thousands of <span className="text-primary italic">Smiles</span>
            </h2>
          </div>
          <div className="grid grid-cols-1 md:grid-cols-3 gap-7">
            {TESTIMONIALS.map((t) => (
              <div key={t.name} className="p-7 rounded-xl border border-border bg-card hover:shadow-md transition-shadow">
                <div className="flex gap-0.5 mb-4">
                  {[...Array(t.stars)].map((_, i) => (
                    <Star key={i} size={14} className="text-yellow-400 fill-yellow-400" />
                  ))}
                </div>
                <p className="text-sm text-foreground leading-relaxed mb-6 italic">"{t.text}"</p>
                <div className="flex items-center gap-3">
                  <img
                    src={t.photo}
                    alt={t.name}
                    className="w-10 h-10 rounded-full object-cover bg-secondary"
                  />
                  <div>
                    <div className="text-sm font-semibold text-foreground">{t.name}</div>
                    <div className="text-xs text-muted-foreground">{t.role}</div>
                  </div>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* FAQs */}
      <section className="py-24 bg-muted">
        <div className="max-w-3xl mx-auto px-6">
          <div className="text-center mb-12">
            <p className="text-primary text-xs font-semibold uppercase tracking-widest mb-3">FAQ</p>
            <h2
              style={{ fontFamily: "DM Serif Display, serif" }}
              className="text-4xl font-normal text-foreground"
            >
              Common Questions
            </h2>
          </div>
          <div className="bg-white rounded-2xl border border-border px-8 py-2">
            <FAQAccordion />
          </div>
        </div>
      </section>

      {/* Lead Form CTA Section */}
      <section className="py-24 bg-white">
        <div className="max-w-6xl mx-auto px-6">
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-16 items-start">
            <div className="lg:sticky lg:top-24">
              <p className="text-primary text-xs font-semibold uppercase tracking-widest mb-3">Book Today</p>
              <h2
                style={{ fontFamily: "DM Serif Display, serif" }}
                className="text-4xl font-normal text-foreground mb-4 leading-snug"
              >
                Ready for a Healthier, <span className="text-primary italic">Brighter Smile?</span>
              </h2>
              <p className="text-muted-foreground text-base leading-relaxed mb-8">
                Schedule your free initial consultation. No pressure, no commitment — just an honest conversation about your smile goals.
              </p>
              <div className="flex flex-col gap-3">
                {[
                  "Free X-rays on your first visit",
                  "Flexible financing available",
                  "Same-day emergency slots",
                  "Transparent pricing — no surprises",
                ].map((item) => (
                  <div key={item} className="flex items-center gap-3 text-sm text-foreground">
                    <div className="w-5 h-5 rounded-full bg-green-50 flex items-center justify-center shrink-0">
                      <Check size={11} className="text-green-600" />
                    </div>
                    {item}
                  </div>
                ))}
              </div>
            </div>
            <div className="bg-white border border-border rounded-2xl p-8 shadow-sm">
              <h3 className="font-semibold text-foreground text-lg mb-6">Request an Appointment</h3>
              <AppointmentForm />
            </div>
          </div>
        </div>
      </section>

      {/* CTA Banner */}
      <section className="bg-primary py-16">
        <div className="max-w-4xl mx-auto px-6 text-center">
          <h2
            style={{ fontFamily: "DM Serif Display, serif" }}
            className="text-3xl md:text-4xl font-normal text-white mb-4"
          >
            Don't wait to achieve the smile you deserve.
          </h2>
          <p className="text-white/75 mb-8">
            Call us now or book online — we have same-day appointments available.
          </p>
          <div className="flex flex-col sm:flex-row justify-center gap-4">
            <a
              href="tel:+15551234567"
              className="bg-white text-primary font-semibold px-8 py-3.5 rounded-md hover:bg-blue-50 transition-colors flex items-center justify-center gap-2"
            >
              <Phone size={16} />
              Call (555) 123-4567
            </a>
            <button
              onClick={() => navigate("contact")}
              className="border-2 border-white/50 text-white font-semibold px-8 py-3.5 rounded-md hover:border-white hover:bg-white/10 transition-colors flex items-center justify-center gap-2"
            >
              <CalendarCheck size={16} />
              Book Online
            </button>
          </div>
        </div>
      </section>
    </div>
  );
}

// ─── Services Page ────────────────────────────────────────────────────────────

const SERVICES_DETAIL = [
  {
    icon: Shield,
    category: "Preventive",
    title: "General Checkup & Cleaning",
    desc: "Comprehensive oral exams, professional scaling and polishing, digital X-rays, and personalized oral hygiene coaching. The foundation of long-term dental health.",
    price: "From $149",
    img: "https://images.unsplash.com/photo-1588776814546-1ffbb9bdf7e4?w=500&h=350&fit=crop&auto=format",
    highlights: ["Digital X-rays included", "Periodontal screening", "Oral cancer check", "Hygiene coaching"],
  },
  {
    icon: Sparkles,
    category: "Cosmetic",
    title: "Professional Teeth Whitening",
    desc: "In-office Zoom whitening delivers results up to 8 shades brighter in a single 90-minute session. Custom take-home trays also available for gradual whitening.",
    price: "From $399",
    img: "https://images.unsplash.com/photo-1609840114035-3c981b782dfe?w=500&h=350&fit=crop&auto=format",
    highlights: ["Up to 8 shades brighter", "Single 90-min session", "Take-home trays available", "Safe for enamel"],
  },
  {
    icon: Zap,
    category: "Restorative",
    title: "Dental Implants",
    desc: "Permanent, titanium-rooted replacements that look, feel, and function like natural teeth. We handle the full process — from extraction to final crown — in-house.",
    price: "From $1,899",
    img: "https://images.unsplash.com/photo-1629909615184-95f5de0a5bc5?w=500&h=350&fit=crop&auto=format",
    highlights: ["Full in-house process", "Titanium root fixture", "Lifetime warranty", "Same-day placement available"],
  },
  {
    icon: Smile,
    category: "Cosmetic",
    title: "Porcelain Veneers",
    desc: "Ultra-thin porcelain shells custom-crafted to cover chips, stains, gaps, and misalignment. Two-visit transformation with results that last 15+ years.",
    price: "From $1,100/tooth",
    img: "https://images.unsplash.com/photo-1558618666-fcd25c85cd64?w=500&h=350&fit=crop&auto=format",
    highlights: ["Two-visit process", "Lasts 15+ years", "Custom-shaded porcelain", "Minimal enamel removal"],
  },
  {
    icon: Heart,
    category: "Orthodontics",
    title: "Invisalign Clear Aligners",
    desc: "Straighten your teeth discreetly with a series of precision-fit, removable clear aligners. Most cases complete in 12–18 months with no dietary restrictions.",
    price: "From $3,200",
    img: "https://images.unsplash.com/photo-1580870069867-74c57ee1bb07?w=500&h=350&fit=crop&auto=format",
    highlights: ["Fully removable", "No food restrictions", "12–18 month average", "Free retainers included"],
  },
  {
    icon: Award,
    category: "Restorative",
    title: "Root Canal Therapy",
    desc: "Pain-free root canal treatment using rotary instrumentation and warm vertical condensation. We've helped thousands of patients keep their natural teeth.",
    price: "From $799",
    img: "https://images.unsplash.com/photo-1576091160550-2173dba999ef?w=500&h=350&fit=crop&auto=format",
    highlights: ["Virtually painless", "Same-day treatment", "Digital precision mapping", "Covered by most insurance"],
  },
];

function ServicesPage({ navigate }: { navigate: (p: Page) => void }) {
  return (
    <div className="pt-16">
      {/* Hero */}
      <section className="py-20 bg-secondary border-b border-border">
        <div className="max-w-6xl mx-auto px-6 text-center">
          <p className="text-primary text-xs font-semibold uppercase tracking-widest mb-3">What We Offer</p>
          <h1
            style={{ fontFamily: "DM Serif Display, serif" }}
            className="text-5xl font-normal text-foreground mb-5"
          >
            Our Dental <span className="text-primary italic">Services</span>
          </h1>
          <p className="text-muted-foreground max-w-xl mx-auto leading-relaxed">
            From preventive care to full smile makeovers, we provide everything your family needs — all under one roof, with the same trusted team.
          </p>
        </div>
      </section>

      {/* Services Grid */}
      <section className="py-20 bg-white">
        <div className="max-w-6xl mx-auto px-6">
          <div className="grid grid-cols-1 md:grid-cols-2 xl:grid-cols-3 gap-8">
            {SERVICES_DETAIL.map((s) => (
              <div key={s.title} className="group rounded-xl border border-border overflow-hidden hover:shadow-lg transition-shadow bg-card">
                <div className="h-48 overflow-hidden bg-secondary">
                  <img
                    src={s.img}
                    alt={s.title}
                    className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-500"
                  />
                </div>
                <div className="p-6">
                  <div className="flex items-center justify-between mb-3">
                    <span className="text-xs font-semibold text-primary uppercase tracking-wide bg-secondary px-2.5 py-1 rounded-full">
                      {s.category}
                    </span>
                    <span className="text-sm font-semibold text-foreground">{s.price}</span>
                  </div>
                  <h3 className="font-semibold text-foreground text-lg mb-2">{s.title}</h3>
                  <p className="text-sm text-muted-foreground leading-relaxed mb-5">{s.desc}</p>
                  <div className="flex flex-col gap-1.5 mb-5">
                    {s.highlights.map((h) => (
                      <div key={h} className="flex items-center gap-2 text-xs text-foreground">
                        <Check size={11} className="text-primary shrink-0" />
                        {h}
                      </div>
                    ))}
                  </div>
                  <button
                    onClick={() => navigate("contact")}
                    className="w-full border border-primary text-primary text-sm font-semibold py-2.5 rounded-md hover:bg-primary hover:text-white transition-colors"
                  >
                    Book This Service
                  </button>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Pricing Strip */}
      <section className="py-16 bg-muted border-y border-border">
        <div className="max-w-6xl mx-auto px-6">
          <div className="text-center mb-10">
            <h2
              style={{ fontFamily: "DM Serif Display, serif" }}
              className="text-3xl font-normal text-foreground"
            >
              Transparent Pricing
            </h2>
            <p className="text-muted-foreground mt-2 text-sm">
              No surprise bills. Review our starting prices — final cost confirmed before treatment.
            </p>
          </div>
          <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-6 gap-4">
            {SERVICES_DETAIL.map((s) => (
              <div key={s.title} className="bg-white rounded-xl border border-border p-4 text-center">
                <div className="w-9 h-9 rounded-lg bg-secondary flex items-center justify-center mx-auto mb-3">
                  <s.icon size={16} className="text-primary" />
                </div>
                <div className="text-xs font-medium text-foreground mb-1 leading-tight">{s.title}</div>
                <div className="text-xs text-primary font-semibold">{s.price}</div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* CTA */}
      <section className="py-20 bg-primary text-white text-center">
        <div className="max-w-2xl mx-auto px-6">
          <h2
            style={{ fontFamily: "DM Serif Display, serif" }}
            className="text-4xl font-normal mb-4"
          >
            Not sure which service is right for you?
          </h2>
          <p className="text-white/75 mb-8">
            Book a free 20-minute consultation with one of our dentists. We'll assess your needs and recommend the best path forward.
          </p>
          <button
            onClick={() => navigate("contact")}
            className="bg-white text-primary font-semibold px-8 py-3.5 rounded-md hover:bg-blue-50 transition-colors inline-flex items-center gap-2"
          >
            <CalendarCheck size={16} />
            Book Free Consultation
          </button>
        </div>
      </section>
    </div>
  );
}

// ─── Contact Page ────────────────────────────────────────────────────────────

function ContactPage() {
  return (
    <div className="pt-16">
      {/* Hero */}
      <section className="py-20 bg-secondary border-b border-border">
        <div className="max-w-6xl mx-auto px-6 text-center">
          <p className="text-primary text-xs font-semibold uppercase tracking-widest mb-3">Get In Touch</p>
          <h1
            style={{ fontFamily: "DM Serif Display, serif" }}
            className="text-5xl font-normal text-foreground mb-5"
          >
            Book Your <span className="text-primary italic">Appointment</span>
          </h1>
          <p className="text-muted-foreground max-w-lg mx-auto leading-relaxed">
            We're accepting new patients. Request your appointment below and our team will confirm within one business hour.
          </p>
        </div>
      </section>

      {/* Content */}
      <section className="py-20 bg-white">
        <div className="max-w-6xl mx-auto px-6">
          <div className="grid grid-cols-1 lg:grid-cols-5 gap-12">
            {/* Form */}
            <div className="lg:col-span-3">
              <div className="bg-white border border-border rounded-2xl p-8 shadow-sm">
                <h2 className="font-semibold text-foreground text-xl mb-2">Request an Appointment</h2>
                <p className="text-sm text-muted-foreground mb-7">Fill in the details below and we'll be in touch shortly.</p>
                <AppointmentForm />
              </div>
            </div>

            {/* Info */}
            <div className="lg:col-span-2 flex flex-col gap-6">
              <div className="bg-muted rounded-xl p-6 border border-border">
                <h3 className="font-semibold text-foreground mb-4 flex items-center gap-2">
                  <MapPin size={16} className="text-primary" />
                  Our Location
                </h3>
                <p className="text-sm text-muted-foreground leading-relaxed mb-4">
                  241 Wellness Blvd, Suite 300<br />
                  San Francisco, CA 94102
                </p>
                <div className="w-full h-36 rounded-lg overflow-hidden bg-secondary border border-border flex items-center justify-center">
                  <div className="text-center">
                    <MapPin size={28} className="text-primary mx-auto mb-2 opacity-50" />
                    <p className="text-xs text-muted-foreground">Interactive map available in production</p>
                  </div>
                </div>
              </div>

              <div className="bg-muted rounded-xl p-6 border border-border">
                <h3 className="font-semibold text-foreground mb-4 flex items-center gap-2">
                  <Clock size={16} className="text-primary" />
                  Office Hours
                </h3>
                <div className="flex flex-col gap-2">
                  {[
                    { day: "Monday – Wednesday", hours: "8:00 AM – 6:00 PM" },
                    { day: "Thursday", hours: "8:00 AM – 7:00 PM" },
                    { day: "Friday", hours: "8:00 AM – 5:00 PM" },
                    { day: "Saturday", hours: "9:00 AM – 3:00 PM" },
                    { day: "Sunday", hours: "Closed" },
                  ].map((row) => (
                    <div key={row.day} className="flex justify-between text-sm">
                      <span className="text-foreground font-medium">{row.day}</span>
                      <span className={row.hours === "Closed" ? "text-red-500 font-medium" : "text-muted-foreground"}>
                        {row.hours}
                      </span>
                    </div>
                  ))}
                </div>
              </div>

              <div className="bg-muted rounded-xl p-6 border border-border">
                <h3 className="font-semibold text-foreground mb-4 flex items-center gap-2">
                  <Phone size={16} className="text-primary" />
                  Direct Contact
                </h3>
                <div className="flex flex-col gap-3">
                  <a href="tel:+15551234567" className="flex items-center gap-2.5 text-sm font-medium text-foreground hover:text-primary transition-colors">
                    <Phone size={14} className="text-primary" />
                    (555) 123-4567
                  </a>
                  <a href="mailto:hello@puresmile.dental" className="flex items-center gap-2.5 text-sm font-medium text-foreground hover:text-primary transition-colors">
                    <Mail size={14} className="text-primary" />
                    hello@puresmile.dental
                  </a>
                </div>
                <div className="mt-4 pt-4 border-t border-border">
                  <div className="flex items-start gap-2.5 bg-green-50 rounded-lg px-3 py-2.5 border border-green-200">
                    <Zap size={14} className="text-green-600 mt-0.5 shrink-0" />
                    <p className="text-xs text-green-700 font-medium">
                      Emergency? Call us — same-day urgent appointments available Mon–Sat.
                    </p>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Testimonials reminder */}
      <section className="py-16 bg-muted border-t border-border">
        <div className="max-w-6xl mx-auto px-6">
          <p className="text-center text-muted-foreground text-sm mb-10">
            Join thousands of patients who trust PureSmile with their smile
          </p>
          <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
            {TESTIMONIALS.map((t) => (
              <div key={t.name} className="bg-white rounded-xl border border-border p-6">
                <div className="flex gap-0.5 mb-3">
                  {[...Array(t.stars)].map((_, i) => (
                    <Star key={i} size={12} className="text-yellow-400 fill-yellow-400" />
                  ))}
                </div>
                <p className="text-sm text-foreground italic leading-relaxed mb-4">"{t.text}"</p>
                <div className="flex items-center gap-3">
                  <img src={t.photo} alt={t.name} className="w-9 h-9 rounded-full object-cover bg-secondary" />
                  <div>
                    <div className="text-sm font-semibold text-foreground">{t.name}</div>
                    <div className="text-xs text-muted-foreground">{t.role}</div>
                  </div>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>
    </div>
  );
}

// ─── App Root ────────────────────────────────────────────────────────────────

export default function App() {
  const [page, setPage] = useState<Page>("home");

  const navigate = (p: Page) => {
    setPage(p);
    window.scrollTo({ top: 0, behavior: "smooth" });
  };

  return (
    <div
      className="min-h-screen bg-background text-foreground"
      style={{ fontFamily: "Inter, sans-serif" }}
    >
      <Navbar current={page} navigate={navigate} />
      <main>
        {page === "home" && <HomePage navigate={navigate} />}
        {page === "services" && <ServicesPage navigate={navigate} />}
        {page === "contact" && <ContactPage />}
      </main>
      <Footer navigate={navigate} />
    </div>
  );
}
