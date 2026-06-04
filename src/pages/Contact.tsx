import { useState } from "react";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Textarea } from "@/components/ui/textarea";
import { Label } from "@/components/ui/label";
import { Phone, Mail, Linkedin, Globe, Instagram, Send } from "lucide-react";
import { toast } from "sonner";

const Contact = () => {
  const [formData, setFormData] = useState({
    name: "",
    email: "",
    message: "",
  });

  const contactInfo = [
    {
      icon: Phone,
      label: "Phone",
      value: "+91 82488 67932",
      href: "tel:+918248867932",
    },
    {
      icon: Mail,
      label: "Email",
      value: "vigneshwarb2004@gmail.com",
      href: "mailto:vigneshwarb2004@gmail.com",
    },
    {
      icon: Linkedin,
      label: "LinkedIn",
      value: "Vigneshwar B",
      href: "https://www.linkedin.com/in/vigneshwar-b-0a5287250/",
    },
    {
      icon: Globe,
      label: "Website",
      value: "VK Solutions",
      href: "https://vigneshwar0731.me",
    },
    {
      icon: Instagram,
      label: "Instagram",
      value: "@vk_solution_0731",
      href: "https://www.instagram.com/vk_solution_0731/",
    },
  ];

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    
    if (!formData.name || !formData.email || !formData.message) {
      toast.error("Please fill in all fields");
      return;
    }

    const message = `Hello! I am ${formData.name}. ${formData.message}`;
    const whatsappUrl = `https://wa.me/918248867932?text=${encodeURIComponent(message)}`;
    
    window.open(whatsappUrl, "_blank");
    toast.success("Redirecting to WhatsApp...");
    
    setFormData({ name: "", email: "", message: "" });
  };

  const handleChange = (
    e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement>
  ) => {
    setFormData({
      ...formData,
      [e.target.name]: e.target.value,
    });
  };

  return (
    <div className="min-h-screen pt-32 pb-20">
      <div className="container mx-auto px-4">
        {/* Header */}
        <div className="text-center mb-16 animate-fade-in-up">
          <h1 className="font-poppins text-5xl md:text-6xl font-black mb-6 tracking-tight text-foreground">
            Let's <span className="gradient-text">Connect</span>
          </h1>
          <p className="font-opensans text-lg md:text-xl text-muted-foreground max-w-2xl mx-auto leading-relaxed">
            Have a project in mind, need design consultations, or just want to say hi? I'd love to hear from you.
          </p>
          <div className="w-20 h-1 bg-gradient-accent mx-auto rounded-full mt-6" />
        </div>

        <div className="max-w-6xl mx-auto grid grid-cols-1 lg:grid-cols-2 gap-12">
          {/* Contact Info */}
          <div className="space-y-8 animate-fade-in-up" style={{ animationDelay: "0.1s" }}>
            <div className="card-glass rounded-3xl p-8 border border-border/40 shadow-elevation">
              <h2 className="font-poppins text-2xl font-bold mb-6 text-foreground tracking-tight">
                Get In Touch
              </h2>

              <div className="space-y-4">
                {contactInfo.map((info, index) => (
                  <a
                    key={index}
                    href={info.href}
                    target={info.href.startsWith("http") ? "_blank" : undefined}
                    rel={
                      info.href.startsWith("http")
                        ? "noopener noreferrer"
                        : undefined
                    }
                    className="flex items-center gap-4 p-4 rounded-2xl bg-card border border-border/40 hover:border-primary/50 hover:shadow-sm transition-all duration-300 group"
                  >
                    <div className="w-12 h-12 rounded-xl bg-primary/10 text-primary flex items-center justify-center group-hover:bg-primary group-hover:text-primary-foreground transition-all duration-300">
                      <info.icon className="w-5 h-5" />
                    </div>
                    <div>
                      <p className="font-opensans text-xs font-semibold text-muted-foreground uppercase tracking-widest">
                        {info.label}
                      </p>
                      <p className="font-poppins text-foreground font-bold text-base mt-0.5">
                        {info.value}
                      </p>
                    </div>
                  </a>
                ))}
              </div>
            </div>

            <div className="card-glass rounded-3xl p-8 border border-border/40 shadow-elevation">
              <h3 className="font-poppins text-xl font-bold mb-5 text-foreground tracking-tight">
                Why Work With Me?
              </h3>
              <ul className="space-y-4 font-opensans text-muted-foreground text-sm">
                <li className="flex items-center gap-3">
                  <div className="w-5 h-5 rounded-full bg-primary/10 flex items-center justify-center text-primary shrink-0">
                    <span className="text-[10px] font-bold">✓</span>
                  </div>
                  <span className="text-foreground/95 font-medium">Fast turnaround times & reliable delivery</span>
                </li>
                <li className="flex items-center gap-3">
                  <div className="w-5 h-5 rounded-full bg-primary/10 flex items-center justify-center text-primary shrink-0">
                    <span className="text-[10px] font-bold">✓</span>
                  </div>
                  <span className="text-foreground/95 font-medium">Collaborative process with revisions</span>
                </li>
                <li className="flex items-center gap-3">
                  <div className="w-5 h-5 rounded-full bg-primary/10 flex items-center justify-center text-primary shrink-0">
                    <span className="text-[10px] font-bold">✓</span>
                  </div>
                  <span className="text-foreground/95 font-medium">Professional & transparent communication</span>
                </li>
                <li className="flex items-center gap-3">
                  <div className="w-5 h-5 rounded-full bg-primary/10 flex items-center justify-center text-primary shrink-0">
                    <span className="text-[10px] font-bold">✓</span>
                  </div>
                  <span className="text-foreground/95 font-medium">High quality designs with original vector source files</span>
                </li>
              </ul>
            </div>
          </div>

          {/* Contact Form */}
          <div className="animate-fade-in-up" style={{ animationDelay: "0.2s" }}>
            <div className="card-glass rounded-3xl p-8 md:p-10 border border-border/40 shadow-elevation">
              <h2 className="font-poppins text-2xl font-bold mb-2 text-foreground tracking-tight">
                Send a Message
              </h2>
              <p className="font-opensans text-sm text-muted-foreground mb-8">
                Fill out the form below and I'll get back to you directly on WhatsApp.
              </p>

              <form onSubmit={handleSubmit} className="space-y-5">
                <div className="space-y-2">
                  <Label htmlFor="name" className="font-poppins text-xs font-bold text-foreground/80 uppercase tracking-wider">
                    Your Name *
                  </Label>
                  <Input
                    id="name"
                    name="name"
                    value={formData.name}
                    onChange={handleChange}
                    placeholder="Enter Your Name"
                    className="bg-card border-border/60 focus-visible:ring-primary focus-visible:ring-offset-0 focus:border-primary transition-all duration-300 h-11"
                    required
                  />
                </div>

                <div className="space-y-2">
                  <Label htmlFor="email" className="font-poppins text-xs font-bold text-foreground/80 uppercase tracking-wider">
                    Email Address *
                  </Label>
                  <Input
                    id="email"
                    name="email"
                    type="email"
                    value={formData.email}
                    onChange={handleChange}
                    placeholder="Enter Your Email"
                    className="bg-card border-border/60 focus-visible:ring-primary focus-visible:ring-offset-0 focus:border-primary transition-all duration-300 h-11"
                    required
                  />
                </div>

                <div className="space-y-2">
                  <Label htmlFor="message" className="font-poppins text-xs font-bold text-foreground/80 uppercase tracking-wider">
                    Your Message *
                  </Label>
                  <Textarea
                    id="message"
                    name="message"
                    value={formData.message}
                    onChange={handleChange}
                    placeholder="Describe your design project in detail..."
                    rows={5}
                    className="bg-card border-border/60 focus-visible:ring-primary focus-visible:ring-offset-0 focus:border-primary transition-all duration-300 min-h-[120px] resize-none"
                    required
                  />
                </div>

                <Button
                  type="submit"
                  variant="hero"
                  size="lg"
                  className="w-full h-12 font-bold"
                >
                  <Send className="mr-2 w-4 h-4" />
                  Send Message on WhatsApp
                </Button>

                <p className="text-xs text-muted-foreground text-center font-opensans leading-relaxed">
                  By submitting this form, you will be redirected to WhatsApp with your pre-filled message to continue our conversation.
                </p>
              </form>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

export default Contact;
