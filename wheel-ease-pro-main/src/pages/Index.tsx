import { Link } from "react-router-dom";
import { ArrowRight, Shield, Clock, MapPin, Zap, Star, ChevronRight } from "lucide-react";
import { Button } from "@/components/ui/button";
import heroCar from "@/assets/hero-car.jpg";
import CarCard from "@/components/CarCard";
import { mockCars } from "@/data/mockData";

const features = [
  { icon: Shield, title: "Fully Insured", desc: "Comprehensive insurance on every rental. Drive worry-free.", color: "gradient-primary" },
  { icon: Clock, title: "24/7 Support", desc: "Round-the-clock assistance wherever you are.", color: "gradient-accent" },
  { icon: Zap, title: "Instant Booking", desc: "Book in 60 seconds. No paperwork, no waiting.", color: "gradient-dark" },
];

const testimonials = [
  { name: "Priya Verma", role: "Business Traveler", text: "DriveEase made my Mumbai trip seamless. The car was spotless and pickup was instant!", rating: 5 },
  { name: "Arjun Patel", role: "Weekend Explorer", text: "Best rental experience ever. The BMW was incredible and the price was very fair.", rating: 5 },
  { name: "Sneha Gupta", role: "Family Traveler", text: "We rented a Fortuner for our family road trip. Absolutely loved the service!", rating: 5 },
];

const Index = () => {
  const featuredCars = mockCars.filter((c) => c.available).slice(0, 4);

  return (
    <div>
      {/* Hero */}
      <section className="relative flex min-h-[90vh] items-center overflow-hidden">
        <img src={heroCar} alt="Luxury car" className="absolute inset-0 h-full w-full object-cover scale-105" style={{ animation: "float 8s ease-in-out infinite" }} />
        <div className="gradient-hero absolute inset-0" />
        
        {/* Decorative elements */}
        <div className="absolute -right-32 -top-32 h-96 w-96 rounded-full opacity-20" style={{ background: "radial-gradient(circle, hsl(25 95% 53% / 0.4), transparent)" }} />
        <div className="absolute -bottom-32 -left-32 h-80 w-80 rounded-full opacity-15" style={{ background: "radial-gradient(circle, hsl(217 91% 50% / 0.4), transparent)" }} />

        <div className="container relative z-10 mx-auto px-4">
          <div className="max-w-2xl">
            <span className="mb-6 inline-flex items-center gap-2 rounded-full border border-accent/30 bg-accent/10 px-4 py-1.5 text-sm font-semibold text-accent opacity-0 animate-fade-in backdrop-blur-sm">
              <Zap className="h-3.5 w-3.5" /> Premium Car Rentals
            </span>
            <h1 className="mb-6 font-heading text-5xl font-extrabold leading-[1.1] text-primary-foreground opacity-0 animate-fade-in-up md:text-7xl" style={{ animationDelay: "150ms" }}>
              Drive Your <br />
              <span className="gradient-accent-text">Dream Car</span> Today
            </h1>
            <p className="mb-10 max-w-lg text-lg leading-relaxed text-primary-foreground/75 opacity-0 animate-fade-in-up" style={{ animationDelay: "300ms" }}>
              Explore our curated fleet of premium vehicles. Book in minutes, drive in style. No hidden fees, ever.
            </p>
            <div className="flex flex-wrap gap-4 opacity-0 animate-fade-in-up" style={{ animationDelay: "450ms" }}>
              <Link to="/cars">
                <Button variant="accent" size="xl" className="gap-2">
                  Browse Cars <ArrowRight className="h-5 w-5" />
                </Button>
              </Link>
              <Link to="/signup">
                <Button size="xl" variant="outline" className="border-primary-foreground/20 bg-primary-foreground/5 text-primary-foreground backdrop-blur-sm hover:bg-primary-foreground/15 hover:border-primary-foreground/30">
                  Create Account
                </Button>
              </Link>
            </div>

            {/* Trust indicators */}
            <div className="mt-12 flex items-center gap-6 opacity-0 animate-fade-in-up" style={{ animationDelay: "600ms" }}>
              <div className="flex -space-x-2">
                {[1,2,3,4].map(i => (
                  <div key={i} className="flex h-9 w-9 items-center justify-center rounded-full border-2 border-primary-foreground/20 bg-primary/40 text-xs font-bold text-primary-foreground backdrop-blur-sm">
                    {String.fromCharCode(64 + i)}
                  </div>
                ))}
              </div>
              <div>
                <div className="flex items-center gap-1">
                  {[1,2,3,4,5].map(i => <Star key={i} className="h-3.5 w-3.5 fill-accent text-accent" />)}
                </div>
                <p className="text-xs text-primary-foreground/60">Trusted by 10,000+ drivers</p>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Features */}
      <section className="py-24">
        <div className="container mx-auto px-4">
          <div className="mb-14 text-center">
            <span className="mb-3 inline-block text-sm font-semibold uppercase tracking-widest text-primary">Why DriveEase</span>
            <h2 className="font-heading text-4xl font-bold text-foreground">
              The <span className="gradient-text">Premium</span> Experience
            </h2>
          </div>
          <div className="grid gap-6 md:grid-cols-3">
            {features.map((f, i) => (
              <div key={i} className="group premium-card overflow-hidden p-8 opacity-0 animate-fade-in-up" style={{ animationDelay: `${i * 150}ms` }}>
                <div className={`mb-5 flex h-14 w-14 items-center justify-center rounded-2xl ${f.color} shadow-lg transition-transform duration-500 group-hover:scale-110 group-hover:rotate-3`}>
                  <f.icon className="h-7 w-7 text-primary-foreground" />
                </div>
                <h3 className="mb-2 font-heading text-xl font-bold text-card-foreground">{f.title}</h3>
                <p className="text-sm leading-relaxed text-muted-foreground">{f.desc}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Featured Cars */}
      <section className="bg-secondary/40 py-24">
        <div className="container mx-auto px-4">
          <div className="mb-12 flex items-end justify-between">
            <div>
              <span className="mb-3 inline-block text-sm font-semibold uppercase tracking-widest text-accent">Our Fleet</span>
              <h2 className="font-heading text-4xl font-bold text-foreground">Featured Cars</h2>
              <p className="mt-3 max-w-md text-muted-foreground">Hand-picked vehicles for an exceptional driving experience</p>
            </div>
            <Link to="/cars" className="hidden items-center gap-2 rounded-full bg-card px-5 py-2.5 text-sm font-semibold text-primary shadow-sm transition-all hover:shadow-md hover:-translate-y-0.5 md:flex">
              View All <ChevronRight className="h-4 w-4" />
            </Link>
          </div>
          <div className="grid gap-6 sm:grid-cols-2 lg:grid-cols-4">
            {featuredCars.map((car, i) => (
              <div key={car.id} className="opacity-0 animate-fade-in-up" style={{ animationDelay: `${i * 100}ms` }}>
                <CarCard car={car} />
              </div>
            ))}
          </div>
          <Link to="/cars" className="mt-10 flex items-center justify-center gap-2 text-sm font-semibold text-primary hover:underline md:hidden">
            View All Cars <ArrowRight className="h-4 w-4" />
          </Link>
        </div>
      </section>

      {/* Testimonials */}
      <section className="py-24">
        <div className="container mx-auto px-4">
          <div className="mb-14 text-center">
            <span className="mb-3 inline-block text-sm font-semibold uppercase tracking-widest text-accent">Testimonials</span>
            <h2 className="font-heading text-4xl font-bold text-foreground">Loved by Drivers</h2>
          </div>
          <div className="grid gap-6 md:grid-cols-3">
            {testimonials.map((t, i) => (
              <div key={i} className="premium-card p-8 opacity-0 animate-fade-in-up" style={{ animationDelay: `${i * 120}ms` }}>
                <div className="mb-4 flex gap-0.5">
                  {Array.from({ length: t.rating }).map((_, j) => (
                    <Star key={j} className="h-4 w-4 fill-accent text-accent" />
                  ))}
                </div>
                <p className="mb-6 text-sm leading-relaxed text-muted-foreground">"{t.text}"</p>
                <div className="flex items-center gap-3">
                  <div className="flex h-10 w-10 items-center justify-center rounded-full gradient-primary text-sm font-bold text-primary-foreground">
                    {t.name.charAt(0)}
                  </div>
                  <div>
                    <p className="text-sm font-semibold text-card-foreground">{t.name}</p>
                    <p className="text-xs text-muted-foreground">{t.role}</p>
                  </div>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* CTA Section */}
      <section className="py-24">
        <div className="container mx-auto px-4">
          <div className="gradient-dark relative overflow-hidden rounded-3xl p-12 text-center md:p-20">
            <div className="absolute -right-20 -top-20 h-72 w-72 rounded-full opacity-20" style={{ background: "radial-gradient(circle, hsl(25 95% 53%), transparent)" }} />
            <div className="absolute -bottom-20 -left-20 h-60 w-60 rounded-full opacity-15" style={{ background: "radial-gradient(circle, hsl(217 91% 50%), transparent)" }} />
            <div className="relative z-10">
              <h2 className="mb-4 font-heading text-4xl font-bold text-primary-foreground md:text-5xl">
                Ready to Hit the Road?
              </h2>
              <p className="mx-auto mb-8 max-w-lg text-lg text-primary-foreground/70">
                Join thousands of happy drivers. Your dream car is just a click away.
              </p>
              <div className="flex flex-wrap justify-center gap-4">
                <Link to="/cars">
                  <Button variant="accent" size="xl" className="gap-2">
                    Browse Cars <ArrowRight className="h-5 w-5" />
                  </Button>
                </Link>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Footer */}
      <footer className="border-t border-border bg-card py-16">
        <div className="container mx-auto px-4">
          <div className="grid gap-10 md:grid-cols-4">
            <div>
              <div className="mb-4 flex items-center gap-2.5 font-heading text-xl font-bold text-foreground">
                <div className="gradient-primary flex h-10 w-10 items-center justify-center rounded-xl shadow-md shadow-primary/20">
                  <Zap className="h-5 w-5 text-primary-foreground" />
                </div>
                DriveEase
              </div>
              <p className="text-sm leading-relaxed text-muted-foreground">Premium car rentals for every journey. Drive in style, pay with ease.</p>
            </div>
            {[
              { title: "Product", links: ["Browse Cars", "Pricing", "Locations", "FAQ"] },
              { title: "Company", links: ["About Us", "Careers", "Blog", "Press"] },
              { title: "Legal", links: ["Privacy Policy", "Terms of Service", "Refund Policy"] },
            ].map((col) => (
              <div key={col.title}>
                <h4 className="mb-4 text-sm font-bold uppercase tracking-wider text-foreground">{col.title}</h4>
                <ul className="space-y-2.5">
                  {col.links.map((link) => (
                    <li key={link}>
                      <a href="#" className="text-sm text-muted-foreground transition-colors hover:text-foreground">{link}</a>
                    </li>
                  ))}
                </ul>
              </div>
            ))}
          </div>
          <div className="mt-12 border-t border-border pt-8 text-center text-sm text-muted-foreground">
            © 2026 DriveEase. All rights reserved.
          </div>
        </div>
      </footer>
    </div>
  );
};

export default Index;
