const tools = [
  "Next.js",
  "React",
  "TypeScript",
  "Sanity",
  "Shopify",
  "Framer Motion",
  "AWS",
  "Cloudflare",
  "Vercel",
  "Stripe",
  "HubSpot",
  "PostgreSQL",
];

const ToolsTech = () => {
  return (
    <section className="w-full py-16 sm:py-20 md:py-24 lg:py-28 min-w-0">
      <div className="container px-4 sm:px-6 space-y-10 md:space-y-12">
        <div className="text-center space-y-6 max-w-3xl mx-auto">
          <p className="eyebrow">Tools & stack</p>
          <h2 className="section-heading text-balance">Trusted modern stack for reliability and speed.</h2>
          <p className="section-subheading">
            We pair battle-tested technology with your existing workflows, making handoff and future iterations effortless.
          </p>
        </div>

        <div className="grid grid-cols-2 sm:grid-cols-3 lg:grid-cols-4 gap-3">
          {tools.map((tool) => (
            <div
              key={tool}
              className="rounded-full border border-border/70 bg-card/80 px-5 py-3 text-center text-xs font-semibold tracking-[0.15em] uppercase text-muted-foreground hover:border-primary/50 hover:text-foreground transition-all duration-300"
            >
              {tool}
            </div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default ToolsTech;

