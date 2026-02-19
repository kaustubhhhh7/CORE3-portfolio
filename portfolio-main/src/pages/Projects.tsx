import CaseStudies from "@/components/CaseStudies";
import { Button } from "@/components/ui/button";
import { Link } from "react-router-dom";

import SEO from "@/components/SEO";

const ProjectsPage = () => {
  return (
    <main className="space-y-0 bg-background min-h-screen">
      <SEO
        title="Case Studies & Portfolio - Digital Success Stories | Core3"
        description="Explore our portfolio of high-performance websites and digital transformation projects. From financial institutions to SaaS scale-ups."
        canonical="/projects"
      />
      <section className="w-full pt-24 md:pt-32 pb-16 md:pb-24 relative overflow-hidden">
        <div className="container px-4 sm:px-6 space-y-8 sm:space-y-10 max-w-5xl mx-auto text-center">
          <p className="eyebrow text-primary/80 tracking-[0.3em]">Core3 Portfolio</p>
          <h1 className="display-heading text-5xl md:text-6xl lg:text-7xl xl:text-8xl leading-[0.95] text-balance">
            Case-study rigor for every <span className="text-muted-foreground">digital masterpiece</span>.
          </h1>
          <p className="section-subheading max-w-2xl mx-auto">
            From financial institutions to SaaS scale-ups, we merge compelling storytelling with technical excellence.
            Each project is measured, documented, and supported.
          </p>
          <div className="pt-4">
            <Button variant="outline" className="rounded-full px-8 py-3 text-xs font-semibold tracking-[0.2em] uppercase border-2 border-primary text-primary hover:bg-primary hover:text-primary-foreground transition-all duration-300" asChild>
              <Link to="/contact">Start a project</Link>
            </Button>
          </div>
        </div>
      </section>

      <CaseStudies />

      <section className="w-full py-24 md:py-32 border-t border-border">
        <div className="container px-4 sm:px-6 text-center space-y-6 sm:space-y-8 max-w-3xl mx-auto">
          <h2 className="section-heading">More work behind the curtain?</h2>
          <p className="section-subheading">
            We keep a deeper archive of website design and development work for NDAs and in-progress launches.
            Share a bit about your team and we'll curate a relevant portfolio reel.
          </p>
          <Button variant="outline" className="rounded-full px-8 py-3 text-xs font-semibold tracking-[0.2em] uppercase border-2 border-foreground/30 hover:bg-foreground hover:text-background transition-all duration-300" asChild>
            <Link to="/contact">Unlock private case studies</Link>
          </Button>
        </div>
      </section>
    </main>
  );
};

export default ProjectsPage;

