import { Button } from "@/components/ui/button";
import { Mail, Phone, MessageCircle } from "lucide-react";
import { Link } from "react-router-dom";
import AnimatedSection from "./AnimatedSection";

const Footer = () => {
  return (
    <footer className="relative overflow-hidden border-t border-border/40 bg-background">
      <div className="absolute inset-0 pointer-events-none opacity-50 bg-gradient-to-t from-primary/5 via-transparent to-transparent" />
      <div className="container relative z-10 px-4 sm:px-6 py-16 sm:py-20 md:py-24 lg:py-32 space-y-12 md:space-y-16">
        <AnimatedSection animation="fade-up" className="text-center max-w-4xl mx-auto space-y-10">
          <h2 className="display-heading text-4xl sm:text-5xl md:text-6xl lg:text-7xl xl:text-8xl text-foreground tracking-tight break-words px-2">
            LET'S COLLABORATE
          </h2>
          <p className="section-subheading max-w-2xl mx-auto">
            Tell us about your next launch. We'll respond with a tailored plan.
          </p>
          <div className="flex flex-wrap justify-center gap-3 sm:gap-4">
            <Button variant="outline" className="rounded-full px-6 py-3 text-xs font-semibold tracking-[0.2em] uppercase border-2 border-primary text-primary hover:bg-primary hover:text-primary-foreground transition-all duration-300" asChild>
              <Link to="/contact">Start a project</Link>
            </Button>
            <Button variant="outline" className="rounded-full px-6 py-3 text-xs font-semibold tracking-[0.2em] uppercase border-2 border-foreground/30 text-foreground hover:bg-foreground hover:text-background transition-all duration-300" asChild>
              <Link to="/projects">See latest work</Link>
            </Button>
          </div>
        </AnimatedSection>

        <AnimatedSection animation="fade-up" delay={200}>
          <div className="grid gap-4 sm:gap-6 md:grid-cols-3 text-center md:text-left">
            <a href="mailto:core3dev@gmail.com" className="flex items-center justify-center md:justify-start gap-3 text-muted-foreground hover:text-foreground transition-all duration-300 group min-w-0">
              <div className="flex-shrink-0 w-10 h-10 rounded-full bg-primary/10 flex items-center justify-center group-hover:bg-primary/20 group-hover:scale-110 transition-all duration-300">
                <Mail className="w-5 h-5 text-primary" />
              </div>
              <span className="group-hover:translate-x-1 transition-transform duration-300 break-all text-sm sm:text-base">core3dev@gmail.com</span>
            </a>
            <a href="tel:+918097387412" className="flex items-center justify-center md:justify-start gap-3 text-muted-foreground hover:text-foreground transition-all duration-300 group min-w-0">
              <div className="flex-shrink-0 w-10 h-10 rounded-full bg-primary/10 flex items-center justify-center group-hover:bg-primary/20 group-hover:scale-110 transition-all duration-300">
                <Phone className="w-5 h-5 text-primary" />
              </div>
              <span className="group-hover:translate-x-1 transition-transform duration-300 text-sm sm:text-base">+91 80973 87412</span>
            </a>
            <a href="https://wa.me/918097387412" className="flex items-center justify-center md:justify-start gap-3 text-muted-foreground hover:text-foreground transition-all duration-300 group min-w-0" target="_blank" rel="noreferrer">
              <div className="flex-shrink-0 w-10 h-10 rounded-full bg-primary/10 flex items-center justify-center group-hover:bg-primary/20 group-hover:scale-110 transition-all duration-300">
                <MessageCircle className="w-5 h-5 text-primary" />
              </div>
              <span className="group-hover:translate-x-1 transition-transform duration-300 text-sm sm:text-base">WhatsApp Core3</span>
            </a>
          </div>
        </AnimatedSection>

        <AnimatedSection animation="fade-up" delay={300}>
          <div className="border-t border-border/50 pt-6 sm:pt-8 text-xs sm:text-sm text-muted-foreground flex flex-col md:flex-row items-center justify-between gap-4 text-center md:text-left">
            <p className="break-words">© {new Date().getFullYear()} CORE3. Modern, trustworthy, high-performance websites.</p>
            <div className="flex gap-8 text-xs uppercase tracking-[0.25em] font-medium">
              <span className="hover:text-primary transition-colors duration-300 cursor-default">Trust</span>
              <span className="hover:text-primary transition-colors duration-300 cursor-default">Design</span>
              <span className="hover:text-primary transition-colors duration-300 cursor-default">Development</span>
            </div>
          </div>
        </AnimatedSection>
      </div>
    </footer>
  );
};

export default Footer;