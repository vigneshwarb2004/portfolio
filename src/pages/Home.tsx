import { Button } from "@/components/ui/button";
import { Link } from "react-router-dom";
import { ArrowRight, Sparkles, ExternalLink } from "lucide-react";
import heroBg from "@/assets/hero-bg.jpg";
import portfolio1 from "@/assets/portfolio-1.jpg";
import portfolio2 from "@/assets/portfolio-2.jpg";
import portfolio3 from "@/assets/portfolio-3.jpg";
import portfolio4 from "@/assets/portfolio-4.jpg";
import portfolio5 from "@/assets/portfolio-5.jpg";
import portfolio6 from "@/assets/portfolio-6.jpg";

const Home = () => {
  const portfolioItems = [
    { id: 1, title: "Logo Design", image: portfolio1, category: "Branding" },
    { id: 6, title: "Brand Identity", image: portfolio6, category: "Branding" },
    { id: 2, title: "Flyer", image: portfolio2, category: "Print" },
    { id: 3, title: "Package Design", image: portfolio3, category: "Packaging" },
    { id: 4, title: "Social Media", image: portfolio4, category: "Digital" },
    { id: 5, title: "Menu Card Design", image: portfolio5, category: "Print" },
  ];

  const scrollToPortfolio = () => {
    const portfolioSection = document.getElementById("portfolio-section");
    portfolioSection?.scrollIntoView({ behavior: "smooth" });
  };

  return (
    <div className="min-h-screen">
      {/* Hero Section */}
      <section className="relative min-h-screen flex items-center justify-center overflow-hidden pt-20">
        {/* Background Decorative Grid */}
        <div className="absolute inset-0 bg-grid-slate-900/[0.04] dark:bg-grid-white/[0.02] bg-[size:30px_30px]" />
        <div
          className="absolute inset-0 bg-cover bg-center opacity-10 dark:opacity-20 transition-opacity duration-500"
          style={{ backgroundImage: `url(${heroBg})` }}
        />
        <div className="absolute inset-0 bg-gradient-to-b from-background via-background/95 to-background/90" />
        
        <div className="container mx-auto px-4 relative z-10">
          <div className="max-w-4xl mx-auto text-center space-y-8 animate-fade-in-up">
            <div className="inline-flex items-center gap-2 px-4 py-1.5 rounded-full bg-card/60 dark:bg-card/30 backdrop-blur-md border border-border shadow-sm mb-4">
              <Sparkles className="w-4 h-4 text-primary animate-pulse" />
              <span className="text-xs font-semibold uppercase tracking-wider text-muted-foreground">
                Available for freelance projects
              </span>
            </div>
            
            <h1 className="font-poppins text-5xl md:text-7xl lg:text-8xl font-black text-foreground leading-tight tracking-tight">
              Hi, I'm{" "}
              <span className="gradient-text">VIGNESHWAR B</span>
            </h1>
            
            <h2 className="font-poppins text-2xl md:text-4xl font-bold tracking-tight text-foreground/90 max-w-3xl mx-auto">
              Creative Graphic Designer & Visual Artist
            </h2>
            
            <p className="font-opensans text-lg md:text-xl text-muted-foreground max-w-2xl mx-auto leading-relaxed">
              Transforming complex ideas into clean, powerful, and emotionally resonant visual designs.
            </p>
            
            <div className="flex flex-col sm:flex-row gap-4 justify-center pt-6">
              <Button variant="hero" size="lg" onClick={scrollToPortfolio} className="h-13 px-8 text-base">
                View My Work
                <ArrowRight className="ml-2 w-5 h-5" />
              </Button>
              <Button variant="neon" size="lg" asChild className="h-13 px-8 text-base">
                <Link to="/contact">Contact Me</Link>
              </Button>
            </div>
          </div>
        </div>
        
        {/* Floating Decorative Orbs */}
        <div className="absolute top-1/4 left-10 w-48 h-48 rounded-full bg-primary/10 blur-3xl animate-float" />
        <div className="absolute bottom-1/4 right-10 w-64 h-64 rounded-full bg-teal/10 blur-3xl animate-float" style={{ animationDelay: "2s" }} />
      </section>

      {/* Featured Works Section */}
      <section id="portfolio-section" className="py-24 border-t border-border/30 bg-background/50">
        <div className="container mx-auto px-4">
          <div className="text-center mb-16 animate-fade-in-up">
            <h2 className="font-poppins text-4xl md:text-5xl font-black mb-4 tracking-tight text-foreground">
              Featured Designs
            </h2>
            <p className="text-muted-foreground font-opensans max-w-xl mx-auto text-base">
              A curated collection of branding, digital layout, and print designs created with strategy and passion.
            </p>
            <div className="w-20 h-1 bg-gradient-accent mx-auto rounded-full mt-6" />
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8 mb-16">
            {portfolioItems.map((item, index) => (
              <div
                key={item.id}
                className="group relative overflow-hidden rounded-2xl bg-card border border-border/50 hover:border-primary/50 shadow-md hover:shadow-xl hover:-translate-y-1.5 transition-all duration-500 animate-fade-in-up"
                style={{ animationDelay: `${index * 0.1}s` }}
              >
                <div className="aspect-[4/3] overflow-hidden bg-muted">
                  <img
                    src={item.image}
                    alt={item.title}
                    className="w-full h-full object-cover transition-transform duration-700 group-hover:scale-105"
                  />
                </div>
                <div className="absolute inset-0 bg-gradient-to-t from-black/95 via-black/40 to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-300 flex items-end p-6">
                  <div className="w-full text-left">
                    <span className="text-xs font-semibold text-primary uppercase tracking-widest">
                      {item.category}
                    </span>
                    <h3 className="font-poppins text-xl font-bold text-white mt-1">
                      {item.title}
                    </h3>
                  </div>
                </div>
                {/* Micro-interaction hover arrow */}
                <div className="absolute top-4 right-4 w-10 h-10 rounded-full bg-white text-black flex items-center justify-center opacity-0 group-hover:opacity-100 -translate-y-2 group-hover:translate-y-0 transition-all duration-300 shadow-lg">
                  <ExternalLink className="w-4 h-4" />
                </div>
              </div>
            ))}
          </div>

          <div className="text-center animate-fade-in-up">
            <Button variant="hero" size="lg" asChild className="h-13 px-8 text-base">
              <Link to="/contact">
                Work With Me
                <ArrowRight className="ml-2 w-5 h-5" />
              </Link>
            </Button>
          </div>
        </div>
      </section>

      {/* Professional Bio Statement */}
      <section className="py-24 relative overflow-hidden bg-card border-y border-border/40">
        <div className="absolute inset-0 bg-grid-slate-900/[0.02] dark:bg-grid-white/[0.01] bg-[size:20px_20px]" />
        <div className="container mx-auto px-4 relative z-10">
          <div className="max-w-4xl mx-auto text-center space-y-8 animate-fade-in-up">
            <div className="w-12 h-1 bg-gradient-accent mx-auto rounded-full" />
            <blockquote className="font-opensans text-2xl md:text-3xl text-foreground font-semibold leading-relaxed max-w-3xl mx-auto italic">
              "Great design is not just what it looks like and feels like. Design is how it works and the visual dialogue it creates between brand and customer."
            </blockquote>
            <p className="font-poppins text-base font-medium text-primary tracking-widest uppercase">
              — Vigneshwar B
            </p>
            <div className="pt-6">
              <Button variant="neon" size="lg" asChild>
                <Link to="/about">
                  Learn More About Me
                  <ArrowRight className="ml-2" />
                </Link>
              </Button>
            </div>
          </div>
        </div>
      </section>
    </div>
  );
};

export default Home;
