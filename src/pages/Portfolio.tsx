import { useState, useEffect } from "react";
import { useSearchParams, Link } from "react-router-dom";
import { Button } from "@/components/ui/button";
import { 
  Palette, 
  FileText, 
  Package, 
  Share2, 
  ArrowRight, 
  File, 
  ExternalLink, 
  X,
  ChevronDown,
  Download
} from "lucide-react";
import portfolioData from "../lib/portfolio.json";

// Import existing services assets
import portfolio1 from "@/assets/portfolio-1.jpg";
import portfolio2 from "@/assets/portfolio-2.jpg";
import portfolio3 from "@/assets/portfolio-3.jpg";
import portfolio4 from "@/assets/portfolio-4.jpg";

interface PortfolioCategory {
  Category: string;
  Files: string[];
}

const Portfolio = () => {
  const [searchParams, setSearchParams] = useSearchParams();
  const currentTab = searchParams.get("tab") || "Logo";

  // Lightbox State
  const [selectedImage, setSelectedImage] = useState<string | null>(null);

  // Pagination State for Logos (due to 131 items)
  const [visibleLogosCount, setVisibleLogosCount] = useState(16);
  // Pagination State for Brochures
  const [visibleBrochuresCount, setVisibleBrochuresCount] = useState(3);

  // Reset pagination when tab changes
  useEffect(() => {
    setVisibleLogosCount(16);
    setVisibleBrochuresCount(3);
  }, [currentTab]);

  const tabs = [
    { id: "Logo", label: "Logo Designs" },
    { id: "Flyer", label: "Flyers" },
    { id: "Package Designing", label: "Package Design" },
    { id: "Brochures", label: "Brochures (PDF)" },
    { id: "Labels", label: "Labels" },
    { id: "Services", label: "Our Services" },
  ];

  // Helper to get files for a category
  const getCategoryFiles = (categoryName: string): string[] => {
    const category = (portfolioData as PortfolioCategory[]).find(
      (c) => c.Category === categoryName
    );
    if (!category) return [];
    
    let files = [...category.Files];
    if (categoryName === "Brochures") {
      const priorityFiles = ["Design 1.pdf", "Design 2.pdf", "Design 3.pdf"];
      const otherFiles = files.filter((f) => !priorityFiles.includes(f));
      const existingPriority = priorityFiles.filter((f) => files.includes(f));
      files = [...existingPriority, ...otherFiles];
    }
    return files;
  };

  const handleTabChange = (tabId: string) => {
    setSearchParams({ tab: tabId });
  };

  // Original Services data
  const services = [
    {
      id: 1,
      icon: Palette,
      title: "Logo Design",
      tagline: "Crafting iconic brand marks.",
      description:
        "Simple. Memorable. Impactful. Your logo is the face of your brand, and I ensure it leaves a lasting impression. From concept to completion, I create logos that embody your brand's essence and resonate with your target audience.",
      image: portfolio1,
      features: [
        "Custom brand identity",
        "Multiple concept variations",
        "Vector files included",
        "Brand guidelines",
      ],
    },
    {
      id: 2,
      icon: FileText,
      title: "Flyer Design",
      tagline: "Attention-grabbing promotional designs.",
      description:
        "Whether it's for an event, business promotion, or special announcement, I design flyers that capture attention and drive action. Bold visuals, clear messaging, and strategic layouts ensure your message stands out.",
      image: portfolio2,
      features: [
        "Event & business flyers",
        "Print-ready files",
        "Eye-catching layouts",
        "Fast turnaround",
      ],
    },
    {
      id: 3,
      icon: Package,
      title: "Package Design",
      tagline: "Packaging that sells the story.",
      description:
        "Great packaging doesn't just protect your product—it tells its story and entices customers. I create packaging designs that are both beautiful and functional, helping your product stand out on the shelf and in the hands of your customers.",
      image: portfolio3,
      features: [
        "Product mockups",
        "Label design",
        "3D visualizations",
        "Shelf appeal focus",
      ],
    },
    {
      id: 4,
      icon: Share2,
      title: "Social Media Posters",
      tagline: "Engaging visuals for every scroll.",
      description:
        "In the fast-paced world of social media, you need designs that stop the scroll. I create engaging, on-brand social media graphics that boost your online presence and drive engagement across all platforms.",
      image: portfolio4,
      features: [
        "Platform-optimized",
        "Branded templates",
        "Story & post designs",
        "Consistent aesthetics",
      ],
    },
  ];

  return (
    <div className="min-h-screen pt-32 pb-20">
      <div className="container mx-auto px-4">
        {/* Header */}
        <div className="text-center mb-12 animate-fade-in-up">
          <h1 className="font-poppins text-5xl md:text-6xl font-black mb-6 tracking-tight text-foreground">
            My Creative <span className="gradient-text">Portfolio</span>
          </h1>
          <p className="font-opensans text-lg md:text-xl text-muted-foreground max-w-2xl mx-auto leading-relaxed">
            Explore my work across branding, print, packaging, and digital designs. Use the tabs below to browse categories.
          </p>
          <div className="w-20 h-1 bg-gradient-accent mx-auto rounded-full mt-6" />
        </div>

        {/* Scrollable Categories Tab Selector */}
        <div className="flex justify-center mb-12 animate-fade-in-up" style={{ animationDelay: "0.1s" }}>
          <div className="flex items-center gap-2 p-1.5 rounded-2xl bg-card/60 dark:bg-card/30 backdrop-blur-md border border-border/40 overflow-x-auto max-w-full no-scrollbar shadow-sm">
            {tabs.map((tab) => (
              <button
                key={tab.id}
                onClick={() => handleTabChange(tab.id)}
                className={`px-5 py-2.5 rounded-xl font-poppins text-sm font-semibold transition-all duration-300 whitespace-nowrap ${
                  currentTab === tab.id
                    ? "bg-gradient-accent text-white shadow-glow-blue"
                    : "text-muted-foreground hover:text-foreground hover:bg-muted/40"
                }`}
              >
                {tab.label}
              </button>
            ))}
          </div>
        </div>

        {/* Portfolio Showcase Content */}
        <div className="animate-fade-in-up" style={{ animationDelay: "0.2s" }}>
          
          {/* Logo Tab */}
          {currentTab === "Logo" && (
            <div className="space-y-12">
              <div className="grid grid-cols-2 sm:grid-cols-3 md:grid-cols-4 gap-4 md:gap-6">
                {getCategoryFiles("Logo").slice(0, visibleLogosCount).map((file, idx) => {
                  const url = `/VK Portfolio/Logo/${file}`;
                  return (
                    <div
                      key={idx}
                      onClick={() => setSelectedImage(url)}
                      className="group relative aspect-square overflow-hidden rounded-2xl bg-card/50 border border-border/30 hover:border-primary/50 shadow-sm hover:shadow-glow-blue transition-all duration-500 cursor-pointer"
                    >
                      <img
                        src={url}
                        alt={`Logo Design - Design ${idx + 1}`}
                        className="w-full h-full object-contain p-4 transition-transform duration-500 group-hover:scale-105"
                        loading="lazy"
                      />
                      <div className="absolute inset-0 bg-black/40 opacity-0 group-hover:opacity-100 transition-opacity duration-300 flex items-center justify-center">
                        <ExternalLink className="w-6 h-6 text-white scale-90 group-hover:scale-100 transition-transform duration-300" />
                      </div>
                    </div>
                  );
                })}
              </div>

              {getCategoryFiles("Logo").length > visibleLogosCount && (
                <div className="text-center pt-6">
                  <Button
                    variant="neon"
                    size="lg"
                    onClick={() => setVisibleLogosCount((prev) => prev + 24)}
                    className="gap-2"
                  >
                    Load More Logos <ChevronDown size={18} />
                  </Button>
                </div>
              )}
            </div>
          )}

          {/* Flyer Tab */}
          {currentTab === "Flyer" && (
            <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 gap-6">
              {getCategoryFiles("Flyer").map((file, idx) => {
                const url = `/VK Portfolio/Flyer/${file}`;
                return (
                  <div
                    key={idx}
                    onClick={() => setSelectedImage(url)}
                    className="group relative overflow-hidden rounded-3xl bg-card border border-border/40 shadow-elevation hover:border-primary/50 hover:shadow-glow-blue transition-all duration-500 cursor-pointer"
                  >
                    <div className="aspect-[3/4] overflow-hidden bg-muted">
                      <img
                        src={url}
                        alt={`Flyer Design - Design ${idx + 1}`}
                        className="w-full h-full object-cover transition-transform duration-700 group-hover:scale-105"
                      />
                    </div>
                    <div className="absolute inset-0 bg-gradient-to-t from-black/95 via-black/40 to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-300 flex items-end p-6">
                      <div className="w-full text-left">
                        <span className="text-xs font-semibold text-primary uppercase tracking-widest">
                          Flyer Design
                        </span>
                        <h3 className="font-poppins text-lg font-bold text-white mt-1 truncate">
                          Design {idx + 1}
                        </h3>
                      </div>
                    </div>
                  </div>
                );
              })}
            </div>
          )}

          {/* Package Designing Tab */}
          {currentTab === "Package Designing" && (
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-8 max-w-4xl mx-auto">
              {getCategoryFiles("Package Designing").map((file, idx) => {
                const url = `/VK Portfolio/Package Designing/${file}`;
                return (
                  <div
                    key={idx}
                    onClick={() => setSelectedImage(url)}
                    className="group relative overflow-hidden rounded-3xl bg-card border border-border/40 shadow-elevation hover:border-primary/50 hover:shadow-glow-blue transition-all duration-500 cursor-pointer"
                  >
                    <div className="aspect-[4/3] overflow-hidden bg-muted">
                      <img
                        src={url}
                        alt={`Package Design - Design ${idx + 1}`}
                        className="w-full h-full object-cover transition-transform duration-700 group-hover:scale-105"
                      />
                    </div>
                    <div className="absolute inset-0 bg-gradient-to-t from-black/95 via-black/40 to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-300 flex items-end p-6">
                      <div className="w-full text-left">
                        <span className="text-xs font-semibold text-primary uppercase tracking-widest">
                          Packaging
                        </span>
                        <h3 className="font-poppins text-lg font-bold text-white mt-1 truncate">
                          Design {idx + 1}
                        </h3>
                      </div>
                    </div>
                  </div>
                );
              })}
            </div>
          )}

          {/* Brochures Tab (PDFs) */}
          {currentTab === "Brochures" && (
            <div className="space-y-12">
              <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 gap-6">
                {getCategoryFiles("Brochures").slice(0, visibleBrochuresCount).map((file, idx) => {
                  const url = `/VK Portfolio/Brochures/${file}`;
                  return (
                    <div
                      key={idx}
                      className="card-glass rounded-3xl p-6 border border-border/40 shadow-elevation flex flex-col justify-between hover:border-primary/50 transition-all duration-300 group"
                    >
                      <div className="space-y-4">
                        {/* Document Icon Graphic */}
                        <div className="w-14 h-14 rounded-2xl bg-rose-500/10 flex items-center justify-center text-rose-500 border border-rose-500/20 group-hover:bg-rose-500 group-hover:text-white transition-all duration-300">
                          <File className="w-7 h-7" />
                        </div>
                        <div>
                          <h3 className="font-poppins text-lg font-bold text-foreground leading-snug truncate" title={`Design ${idx + 1}`}>
                            Design {idx + 1}
                          </h3>
                          <p className="font-opensans text-xs text-muted-foreground mt-1 uppercase tracking-wider">
                            Interactive PDF Document
                          </p>
                        </div>
                      </div>
                      <div className="pt-6 border-t border-border/40 mt-6 flex gap-3">
                        <Button
                          variant="neon"
                          size="default"
                          className="w-full text-xs"
                          asChild
                        >
                          <a href={url} target="_blank" rel="noopener noreferrer">
                            Open Document <ExternalLink size={14} className="ml-1.5" />
                          </a>
                        </Button>
                      </div>
                    </div>
                  );
                })}
              </div>

              {getCategoryFiles("Brochures").length > visibleBrochuresCount && (
                <div className="text-center pt-6">
                  <Button
                    variant="neon"
                    size="lg"
                    onClick={() => setVisibleBrochuresCount((prev) => prev + 6)}
                    className="gap-2"
                  >
                    Show More Brochures <ChevronDown size={18} />
                  </Button>
                </div>
              )}
            </div>
          )}

          {/* Labels Tab */}
          {currentTab === "Labels" && (
            <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-2 gap-6 max-w-4xl mx-auto">
              {getCategoryFiles("Labels").map((file, idx) => {
                const url = `/VK Portfolio/Labels/${file}`;
                return (
                  <div
                    key={idx}
                    onClick={() => setSelectedImage(url)}
                    className="group relative overflow-hidden rounded-3xl bg-card border border-border/40 shadow-elevation hover:border-primary/50 hover:shadow-glow-blue transition-all duration-500 cursor-pointer"
                  >
                    <div className="aspect-[4/3] overflow-hidden bg-muted flex items-center justify-center p-4">
                      <img
                        src={url}
                        alt={`Label Design - Design ${idx + 1}`}
                        className="max-h-full max-w-full object-contain transition-transform duration-700 group-hover:scale-105"
                      />
                    </div>
                    <div className="absolute inset-0 bg-gradient-to-t from-black/95 via-black/40 to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-300 flex items-end p-6">
                      <div className="w-full text-left">
                        <span className="text-xs font-semibold text-primary uppercase tracking-widest">
                          Label Design
                        </span>
                        <h3 className="font-poppins text-lg font-bold text-white mt-1 truncate">
                          Design {idx + 1}
                        </h3>
                      </div>
                    </div>
                  </div>
                );
              })}
            </div>
          )}

          {/* Services Tab (Original Content) */}
          {currentTab === "Services" && (
            <div className="space-y-24 mb-12">
              {services.map((service, index) => (
                <div
                  key={service.id}
                  className={`flex flex-col ${
                    index % 2 === 0 ? "lg:flex-row" : "lg:flex-row-reverse"
                  } gap-12 items-center`}
                >
                  {/* Image */}
                  <div className="flex-1 w-full">
                    <div className="relative group overflow-hidden rounded-3xl border border-border/40 shadow-md">
                      <img
                        src={service.image}
                        alt={service.title}
                        className="w-full h-[400px] object-cover transition-transform duration-700 group-hover:scale-105"
                      />
                      <div className="absolute inset-0 bg-black/40 opacity-0 group-hover:opacity-100 transition-opacity duration-300" />
                      <div className="absolute top-6 left-6 w-14 h-14 rounded-2xl bg-card/90 backdrop-blur-md flex items-center justify-center border border-border/40 shadow-md">
                        <service.icon className="w-6 h-6 text-primary" />
                      </div>
                    </div>
                  </div>

                  {/* Content */}
                  <div className="flex-1 w-full space-y-6">
                    <div className="card-glass rounded-3xl p-8 md:p-10 border border-border/40 shadow-elevation">
                      <h2 className="font-poppins text-3xl font-bold tracking-tight text-foreground mb-2">
                        {service.title}
                      </h2>
                      <p className="font-opensans text-base font-semibold text-primary mb-4">
                        {service.tagline}
                      </p>
                      <p className="font-opensans text-muted-foreground leading-relaxed mb-6">
                        {service.description}
                      </p>

                      <div className="space-y-3.5 mb-8 border-t border-border/40 pt-6">
                        {service.features.map((feature, idx) => (
                          <div key={idx} className="flex items-center gap-3">
                            <div className="w-5 h-5 rounded-full bg-primary/10 flex items-center justify-center text-primary shrink-0">
                              <span className="text-[10px] font-bold">✓</span>
                            </div>
                            <span className="font-opensans text-sm text-foreground/90 font-medium">
                              {feature}
                            </span>
                          </div>
                        ))}
                      </div>

                      <Button variant="neon" size="lg" asChild className="w-full sm:w-auto">
                        <Link to="/contact">
                          Request This Service
                          <ArrowRight className="ml-2 w-4 h-4" />
                        </Link>
                      </Button>
                    </div>
                  </div>
                </div>
              ))}
            </div>
          )}

        </div>

        {/* Global CTA Section */}
        <div className="relative overflow-hidden rounded-3xl border border-border/40 shadow-elevation bg-card mt-24">
          <div className="absolute inset-0 bg-grid-slate-900/[0.02] dark:bg-grid-white/[0.01] bg-[size:20px_20px]" />
          <div className="relative z-10 text-center py-20 px-6">
            <h2 className="font-poppins text-4xl md:text-5xl font-black mb-4 text-foreground tracking-tight">
              Ready to start your design project?
            </h2>
            <p className="font-opensans text-base md:text-lg text-muted-foreground max-w-xl mx-auto mb-10">
              Work with me to create layouts and brand assets that truly stand out in print and digital spaces.
            </p>
            <Button variant="hero" size="lg" asChild className="h-13 px-8 text-base">
              <Link to="/contact">
                Contact Me Today
                <ArrowRight className="ml-2 w-5 h-5" />
              </Link>
            </Button>
          </div>
        </div>
      </div>

      {/* Lightbox Overlay */}
      {selectedImage && (
        <div 
          className="fixed inset-0 z-[120] flex items-center justify-center bg-black/95 backdrop-blur-sm p-4 animate-fade-in"
          onClick={() => setSelectedImage(null)}
        >
          {/* Close button */}
          <button 
            className="absolute top-6 right-6 w-12 h-12 rounded-full bg-white/10 hover:bg-white/20 text-white flex items-center justify-center border border-white/10 transition-colors cursor-pointer"
            onClick={() => setSelectedImage(null)}
          >
            <X size={24} />
          </button>
          
          {/* Image container */}
          <div 
            className="relative max-w-5xl max-h-[85vh] flex items-center justify-center"
            onClick={(e) => e.stopPropagation()}
          >
            <img
              src={selectedImage}
              alt="High resolution preview"
              className="max-w-full max-h-[85vh] object-contain rounded-lg shadow-elevation select-none"
            />
          </div>
        </div>
      )}
    </div>
  );
};

export default Portfolio;
