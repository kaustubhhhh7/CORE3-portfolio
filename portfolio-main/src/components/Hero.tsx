
import { useEffect, useState, useRef } from "react";
import { gsap } from "gsap";
import { cn } from "@/lib/utils";

interface Slide {
  id: number;
  image: string;
  title: string;
  subtitle?: string;
}

interface HeroProps {
  introTransitioning?: boolean;
}

// Premium website development agency themed images - luxury perspective
const slides: Slide[] = [
  {
    id: 1,
    image: "https://images.unsplash.com/photo-1460925895917-afdab827c52f?w=1920&q=80",
    title: "CORE3",
    subtitle: "CRAFTING PREMIUM DIGITAL EXPERIENCES",
  },
  {
    id: 2,
    image: "https://images.unsplash.com/photo-1498050108023-c5249f4df085?w=1920&q=80",
    title: "DESIGN. DEVELOP. ELEVATE.",
    subtitle: "We Build Digital Experiences With Precision and Luxury",
  },
  {
    id: 3,
    image: "https://images.unsplash.com/photo-1551650975-87deedd944c3?w=1920&q=80",
    title: "MODERN DESIGN THINKING",
    subtitle: "Where strategy meets exceptional execution",
  },
  {
    id: 4,
    image: "https://images.unsplash.com/photo-1522071820081-009f0129c71c?w=1920&q=80",
    title: "CRAFTED WITH PRECISION",
    subtitle: "High-performance websites built to scale",
  },
  {
    id: 5,
    image: "https://images.unsplash.com/photo-1552664730-d307ca884978?w=1920&q=80",
    title: "WEB EXPERIENCES CRAFTED FOR THE ELITE",
    subtitle: "Premium digital solutions for discerning clients",
  },
];

const Hero = ({ introTransitioning = false }: HeroProps) => {
  const [currentSlide, setCurrentSlide] = useState(0);
  const [isPaused, setIsPaused] = useState(false);
  const slideRefs = useRef<(HTMLDivElement | null)[]>([]);
  const textRefs = useRef<(HTMLDivElement | null)[]>([]);
  const parallaxRefs = useRef<(HTMLDivElement | null)[]>([]);
  const autoplayRef = useRef<NodeJS.Timeout | null>(null);
  const sectionRef = useRef<HTMLElement>(null);
  const firstSlideTextRef = useRef<HTMLDivElement>(null);

  // Initialize slide refs
  useEffect(() => {
    slideRefs.current = slideRefs.current.slice(0, slides.length);
    textRefs.current = textRefs.current.slice(0, slides.length);
    parallaxRefs.current = parallaxRefs.current.slice(0, slides.length);
  }, []);

  // Parallax effect on mouse movement
  useEffect(() => {
    const handleMouseMove = (e: MouseEvent) => {
      if (!sectionRef.current) return;
      const rect = sectionRef.current.getBoundingClientRect();
      const x = ((e.clientX - rect.left) / rect.width - 0.5) * 20;
      const y = ((e.clientY - rect.top) / rect.height - 0.5) * 20;

      parallaxRefs.current.forEach((ref, index) => {
        if (ref && index === currentSlide) {
          gsap.to(ref, {
            x: x,
            y: y,
            duration: 1.5,
            ease: "power2.out",
          });
        }
      });
    };

    const section = sectionRef.current;
    if (section) {
      section.addEventListener("mousemove", handleMouseMove);
      return () => section.removeEventListener("mousemove", handleMouseMove);
    }
  }, [currentSlide]);

  // Animate slide transition
  useEffect(() => {
    slides.forEach((_, index) => {
      const slideEl = slideRefs.current[index];
      const textEl = textRefs.current[index];

      if (slideEl && textEl) {
        if (slideEl && textEl) {
          if (index === currentSlide) {
            // Reset scale for incoming slide (optional, or let CSS handle it if you added transition-transform)
            gsap.set(slideEl, { scale: 1 }); // Ensure initialized state

            gsap.fromTo(
              textEl,
              {
                opacity: 0,
                y: 40,
                scale: 0.95,
              },
              {
                opacity: 1,
                y: 0,
                scale: 1,
                duration: 1,
                delay: 0.3,
                ease: "power3.out",
              }
            );
          } else {
            // Reset for other slides if needed
            gsap.to(textEl, {
              opacity: 0,
              y: -20,
              scale: 0.98,
              duration: 0.6,
              ease: "power2.in",
            });
          }
        }
      }
    });
  }, [currentSlide]);

  // Autoplay functionality
  useEffect(() => {
    if (isPaused) {
      if (autoplayRef.current) {
        clearInterval(autoplayRef.current);
        autoplayRef.current = null;
      }
      return;
    }

    autoplayRef.current = setInterval(() => {
      setCurrentSlide((prev) => (prev + 1) % slides.length);
    }, 5500);

    return () => {
      if (autoplayRef.current) {
        clearInterval(autoplayRef.current);
      }
    };
  }, [isPaused]);

  const goToSlide = (index: number) => {
    setCurrentSlide(index);
  };

  return (
    <section
      ref={sectionRef}
      className="relative h-screen w-full overflow-hidden"
      onMouseEnter={() => setIsPaused(true)}
      onMouseLeave={() => setIsPaused(false)}
    >

      {/* Slides */}
      {slides.map((slide, index) => (
        <div
          key={slide.id}
          ref={(el) => (slideRefs.current[index] = el)}
          className={cn(
            "absolute inset-0 transition-opacity duration-1000",
            index === currentSlide || (index === 0 && introTransitioning)
              ? "opacity-100"
              : "opacity-0"
          )}
        >
          {/* Background Image with Parallax */}
          <div
            ref={(el) => (parallaxRefs.current[index] = el)}
            className="absolute inset-0 bg-cover bg-center bg-no-repeat"
            style={{
              backgroundImage: `url(${slide.image})`,
              transform: `scale(1.15)`, // Slightly larger scale for better parallax range
            }}
          >
            {/* Optimized overlay for text readability while keeping vibrancy */}
            <div
              className={cn(
                "absolute inset-0 transition-opacity duration-1000",
                index === 0
                  ? "bg-gradient-to-b from-black/60 via-black/40 to-black/70"
                  : "bg-gradient-to-b from-black/50 via-black/30 to-black/60"
              )}
            />
          </div>

          {/* Text Content */}
          <div
            ref={(el) => {
              textRefs.current[index] = el;
              if (index === 0) firstSlideTextRef.current = el;
            }}
            className={cn(
              "absolute inset-0 flex flex-col items-center justify-center z-30 px-4 sm:px-6 md:px-12 lg:px-16 container mx-auto max-w-full min-w-0",
              index === 0 && "justify-center"
            )}
          >
            {index === 0 ? (
              // First slide - Figure Film style: oversized hero text, cream high-contrast (responsive)
              <div className="text-center space-y-6 sm:space-y-8 md:space-y-10 max-w-6xl mx-auto w-full min-w-0 px-1">
                <h1 className="display-heading text-5xl sm:text-6xl md:text-7xl lg:text-8xl xl:text-9xl 2xl:text-[10rem] text-hero-text leading-[0.82] drop-shadow-2xl break-words">
                  {slide.title}
                </h1>

                <div className="flex flex-col items-center gap-4 sm:gap-6">
                  <p className="text-xs sm:text-sm md:text-base lg:text-lg font-normal tracking-[0.2em] sm:tracking-[0.35em] uppercase text-hero-text-muted text-center max-w-3xl px-2">
                    {slide.subtitle}
                  </p>
                  <a
                    href="#services"
                    className="inline-flex items-center gap-2 rounded-full border-2 border-hero-text/60 px-5 py-2.5 sm:px-6 sm:py-3 text-[10px] sm:text-xs font-semibold tracking-[0.15em] sm:tracking-[0.2em] uppercase text-hero-text hover:bg-hero-text hover:text-background transition-all duration-300"
                  >
                    See our work
                    <span className="text-hero-text">→</span>
                  </a>
                </div>
              </div>
            ) : (
              // Other slides - same bold editorial treatment (responsive)
              <div className="text-center space-y-4 sm:space-y-6 max-w-6xl mx-auto w-full min-w-0 px-1">
                <h1 className="display-heading text-4xl sm:text-5xl md:text-7xl lg:text-8xl xl:text-9xl text-hero-text leading-[0.9] drop-shadow-2xl break-words">
                  {slide.title}
                </h1>
                {slide.subtitle && (
                  <p className="text-[10px] sm:text-xs md:text-sm font-medium tracking-[0.15em] sm:tracking-[0.25em] uppercase text-hero-text-muted rounded-full border border-hero-text/40 px-3 py-2 sm:px-5 sm:py-2.5 backdrop-blur-sm inline-block max-w-[90vw]">
                    {slide.subtitle}
                  </p>
                )}
              </div>
            )}
          </div>
        </div>
      ))}

      {/* Navigation Dots - minimal pill style */}
      <div className="absolute bottom-10 left-1/2 -translate-x-1/2 z-40 flex gap-2">
        {slides.map((_, index) => (
          <button
            key={index}
            onClick={() => goToSlide(index)}
            className={cn(
              "h-0.5 rounded-full transition-all duration-300",
              index === currentSlide
                ? "bg-hero-text w-8"
                : "bg-hero-text/40 w-2 hover:bg-hero-text/60"
            )}
            aria-label={`Go to slide ${index + 1}`}
          />
        ))}
      </div>
    </section>
  );
};

export default Hero;
