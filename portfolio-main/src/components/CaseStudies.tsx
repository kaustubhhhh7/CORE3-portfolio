import { Card, CardContent } from "@/components/ui/card";
import { ArrowUpRight } from "lucide-react";
import { Link } from "react-router-dom";
import AnimatedSection from "./AnimatedSection";

const caseStudies = [
  {
    client: "Auraasync",
    industry: "Fashion & AI",
    summary: "AI-powered fashion analysis platform rebuilt with modern architecture, resulting in improved user engagement and faster load times.",
    metrics: ["+65% user engagement", "2.1s faster load time", "95+ Lighthouse score"],
    image: "https://images.unsplash.com/photo-1441986300917-64674bd600d8?w=800&h=600&fit=crop",
    live: "https://auraasync.in",
  },
  {
    client: "FRA Dashboard",
    industry: "Government & Social Impact",
    summary: "Digital transformation for Forest Rights Administration, streamlining government processes with improved accessibility and performance.",
    metrics: ["+42% user adoption", "1.8s faster TTFB", "WCAG AA compliant"],
    image: "https://images.unsplash.com/photo-1451187580459-43490279c0fa?w=800&h=600&fit=crop",
    live: "https://hackathonfra.netlify.app/",
  },
  {
    client: "Kavach",
    industry: "Healthcare",
    summary: "Pediatric healthcare platform optimized for performance, enabling faster appointment scheduling and improved patient experience.",
    metrics: ["+58% appointment bookings", "1.5s faster interactions", "Mobile-first optimized"],
    image: "https://images.unsplash.com/photo-1559757175-0eb30cd8c063?w=800&h=600&fit=crop",
    live: "https://kavacchh.netlify.app/",
  },
  {
    client: "Advocate Law",
    industry: "Legal Services",
    summary: "Professional digital presence for legal counsel, focusing on trust, clarity, and client accessibility.",
    metrics: ["+35% inquiries", "Semantic HTML", "Fast Response"],
    image: "https://images.unsplash.com/photo-1589829085413-56de8ae18c73?w=800&h=600&fit=crop",
    live: "https://lawfirm-advocate.netlify.app/",
  },
  {
    client: "ScrollScape",
    industry: "Creative Portfolio",
    summary: "Immersive scrolling experience showcasing creative work with dynamic animations and smooth transitions.",
    metrics: ["High engagement", "GSAP Animations", "Unique UI"],
    image: "https://images.unsplash.com/photo-1618005182384-a83a8bd57fbe?w=800&h=600&fit=crop",
    live: "https://scrollscape-frontend.netlify.app/",
  },
  {
    client: "Core3 Real Estate",
    industry: "Real Estate",
    summary: "Premium property listing platform with advanced search capabilities and high-quality visual presentation.",
    metrics: ["+40% leads", "Virtual Tours", "Interactive Map"],
    image: "https://images.unsplash.com/photo-1560518883-ce09059eeffa?w=800&h=600&fit=crop",
    live: "https://real-estate-core3.netlify.app/",
  },
  {
    client: "ResuCraft",
    industry: "Career & Productivity",
    summary: "Intuitive resume building tool helping professionals craft ATS-friendly resumes with ease and precision.",
    metrics: ["User-friendly", "Real-time preview", "PDF Export"],
    image: "https://images.unsplash.com/photo-1586281380349-632531db7ed4?w=800&h=600&fit=crop",
    live: "https://resucraft-resu-builder.netlify.app/",
  },
  {
    client: "Polite Project",
    industry: "Web Application",
    summary: "A modern, responsive web application demonstrating clean architecture and efficient state management.",
    metrics: ["Responsive Design", "Fast Loading", "Modern Stack"],
    image: "https://images.unsplash.com/photo-1519389950473-47ba0277781c?w=800&h=600&fit=crop",
    live: "https://polite-blini-ac02ab.netlify.app/",
  },
];

const CaseStudies = () => {
  return (
    <section className="section-grid-overlay py-16 sm:py-20 md:py-24 lg:py-32 relative overflow-hidden min-w-0">
      <div className="container px-4 sm:px-6 space-y-14 md:space-y-20 lg:space-y-24 relative z-10">
        {/* Figure Film style: split headline FEATURED | WORK */}
        <AnimatedSection animation="fade-up" className="grid grid-cols-1 sm:grid-cols-2 gap-3 md:gap-8 items-end border-b border-white/15 pb-10 md:pb-16">
          <h2 className="display-heading text-4xl sm:text-5xl md:text-6xl lg:text-7xl xl:text-8xl text-foreground break-words">
            FEATURED
          </h2>
          <h2 className="display-heading text-4xl sm:text-5xl md:text-6xl lg:text-7xl xl:text-8xl text-foreground text-left sm:text-right break-words">
            WORK
          </h2>
        </AnimatedSection>

        <AnimatedSection animation="fade-up" className="max-w-3xl space-y-4">
          <p className="text-muted-foreground text-base md:text-lg font-normal max-w-2xl">
            Digital craftsmanship that drives measurable growth. Each project is a testament to our obsession with performance, aesthetic, and user conversion.
          </p>
        </AnimatedSection>

        <div className="grid gap-12 md:gap-16">
          {caseStudies.map((study, index) => (
            <AnimatedSection
              key={study.client}
              animation="fade-up"
              delay={index * 100}
            >
              <Card className="border border-white/10 bg-card/80 backdrop-blur-md rounded-2xl overflow-hidden group hover:border-white/20 transition-all duration-700">
                <CardContent className="p-0">
                  <div className="grid lg:grid-cols-[1.2fr_1fr] gap-0">
                    <div className="relative h-[300px] lg:h-[500px] overflow-hidden">
                      <div className="absolute inset-0 bg-black/30 group-hover:bg-black/10 transition-colors duration-500 z-10" />
                      <img
                        src={study.image}
                        alt={study.client}
                        className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-1000 ease-[cubic-bezier(0.25,1,0.5,1)]"
                      />
                      {/* Editorial overlay: project title on image */}
                      <div className="absolute bottom-0 left-0 right-0 p-4 sm:p-5 md:p-8 bg-gradient-to-t from-black/80 to-transparent z-20">
                        <h3 className="display-heading text-xl sm:text-2xl md:text-3xl lg:text-4xl text-foreground break-words">
                          {study.client.toUpperCase()}
                        </h3>
                      </div>
                    </div>

                    <div className="p-5 sm:p-6 md:p-8 lg:p-12 xl:p-16 flex flex-col justify-center relative bg-card/60 min-w-0">
                      <div className="space-y-6 relative z-10">
                        <p className="text-xs font-semibold text-primary uppercase tracking-[0.25em]">{study.industry}</p>

                        <p className="text-base text-muted-foreground leading-relaxed font-normal">
                          {study.summary}
                        </p>

                        <div className="flex flex-wrap gap-2 pt-2">
                          {study.metrics.map((metric) => (
                            <span key={metric} className="px-3 py-1 rounded-full border border-white/10 text-xs font-medium text-muted-foreground">
                              {metric}
                            </span>
                          ))}
                        </div>
                      </div>

                      <a
                        href={study.live}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="inline-flex items-center gap-2 mt-8 text-xs font-semibold tracking-[0.2em] uppercase text-foreground hover:text-primary transition-all duration-300 group/link w-fit rounded-full border border-white/30 px-4 py-2.5 hover:border-primary/60"
                      >
                        View Project
                        <ArrowUpRight className="w-4 h-4 group-hover/link:translate-x-0.5 group-hover/link:-translate-y-0.5 transition-transform duration-300" />
                      </a>
                    </div>
                  </div>
                </CardContent>
              </Card>
            </AnimatedSection>
          ))}
        </div>

        <AnimatedSection animation="fade-up" className="flex justify-end pt-4">
          <Link
            to="/projects"
            className="inline-flex items-center gap-2 rounded-full border-2 border-white/40 px-5 py-2.5 text-xs font-semibold tracking-[0.2em] uppercase text-foreground hover:bg-foreground hover:text-background transition-all duration-300"
          >
            View all
            <span>→</span>
          </Link>
        </AnimatedSection>
      </div>
    </section>
  );
};

export default CaseStudies;