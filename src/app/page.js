import DarkVeil from './darkveil';
// import Navbar from './navbar';
import { Header } from '../components/header-2';
import Hero from './Hero';
import {LogoCloud} from '../components/logo-cloud-3';
import SpotlightCard from './SpotlightCard';
//import { cn } from '../lib/utils';
import IconCloudDemo from './logoglobe'
export default function Home() {
  return (
    <>
    <div className="absolute inset-0 z-0 pointer-events-none">
            <DarkVeil />
          </div>
    <Header />
    {/* <Navbar /> */}
    <Hero />
    <IconCloudDemo/>
    <div className="w-full place-content-center">
    {/* <div
        aria-hidden="true"
        className={cn(
          "-z-10 -top-1/2 -translate-x-1/2 pointer-events-none absolute left-1/2 h-[120vmin] w-[120vmin] rounded-b-full",
          "bg-[radial-gradient(ellipse_at_center,--theme(--color-foreground/.1),transparent_50%)]",
          "blur-[30px]"
        )}
      /> */}

      <section className="relative mx-auto max-w-3xl">
        <h2 className="mb-5 text-center font-medium text-white text-xl tracking-tight md:text-3xl">
          <span className="text-white">Trusted by experts.</span>
          <br />
          <span className="font-semibold text-teal-400">Used by the leaders.</span>
        </h2>
        <div className="mx-auto my-5 h-px max-w-sm bg-border [mask-image:linear-gradient(to_right,transparent,black,transparent)]" />

        <LogoCloud logos={logos} />

        <div className="mt-5 h-px bg-border [mask-image:linear-gradient(to_right,transparent,black,transparent)]" />
      </section>
    </div>
    <section className="relative pt-20 mx-auto max-w-3xl">
        <h2 className="mb-5 text-center font-medium text-white text-xl tracking-tight md:text-3xl">
          <span className="text-white">Take the leap.</span>
          <br />
          <span className="font-semibold text-teal-400">Be the part of 1% club.</span>
        </h2>
    </section>
    <section className="px-6 py-16 lg:py-24">
      {/* 2-column layout: left content + right card slot */}
      <div className="mx-auto max-w-7xl grid grid-cols-1 lg:grid-cols-12 gap-8 items-start">
        {/* LEFT: content (spans 7/12 on large screens) */}
        <div className="lg:col-span-7 flex flex-col items-start text-left">
          {/* Main headline (left-aligned) */}
          <h1
            className="font-extrabold text-white text-3xl sm:text-4xl md:text-5xl lg:text-6xl leading-tight"
            style={{ lineHeight: 0.95 }}
          >
            Built for the ambitious.
          </h1>

        {/* Primary paragraph — SEO optimized, keyword-rich */}
        <p
  className="mt-8 text-[15px] sm:text-base md:text-lg text-gray-200 font-light leading-relaxed"
>
  We’re a product-driven web design and development team that builds
  fast, accessible, and{" "}
  <span className="underline decoration-2 decoration-teal-400 underline-offset-4">
    SEO-optimized
  </span>{" "}
  websites for startups and enterprises. From brand identity and{" "}
  <span className="underline decoration-2 decoration-teal-400 underline-offset-4">
    conversion-focused UX
  </span>{" "}
  to production-grade front-end{" "}
  <span className="underline decoration-2 decoration-teal-400 underline-offset-4">
    performance
  </span>{" "}
  and search engine optimization, we craft sites that convert visitors into
  users and stand up to real-world traffic. Our process blends{" "}
  <span className="underline decoration-2 decoration-teal-400 underline-offset-4">
    design thinking
  </span>
  , modern web engineering, and{" "}
  <span className="underline decoration-2 decoration-teal-400 underline-offset-4">
    data-driven experimentation
  </span>{" "}
  so your product launches faster and ranks higher.
</p>

        {/* Secondary paragraph — short supporting line */}
        <p className="mt-8 text-[14px] sm:text-sm md:text-base text-gray-300 font-normal leading-relaxed">
          Trusted by product teams and founders to deliver measurable results —
          performance audits, accessibility compliance, analytics setup, and
          ongoing optimization included.
        </p>
      </div>
      <div className="lg:col-span-5 flex items-start justify-center lg:justify-end">
          <div className="w-full max-w-md">
            {/* Placeholder card — replace with your actual Card component.
                Kept minimal so it doesn't steal focus from left content. */}
            <SpotlightCard
  className="custom-spotlight-card p-8 md:p-10 lg:p-12"
  spotlightColor="rgba(0, 229, 255, 0.2)"
>
  <h2 className="text-2xl md:text-3xl font-semibold text-white mb-4">
    Who’s this for?
  </h2>

  <p className="text-[15px] sm:text-base text-gray-200 leading-relaxed font-light">
    For founders, teams, and ambitious builders who want high-performance
    websites engineered for real-world results. Perfect for those who value
    clean design, modern development, and infrastructure that scales.
  </p>
</SpotlightCard>

          </div>
        </div>
      </div>
      
    </section>
    </>
  );
}
const logos = [
  // {
  //   src: "https://svgl.app/library/nvidia-wordmark-light.svg",
  //   alt: "Nvidia Logo",
  // },
  {
    src: "https://svgl.app/library/supabase_wordmark_light.svg",
    alt: "Supabase Logo",
  },
  {
    src: "https://svgl.app/library/openai_wordmark_light.svg",
    alt: "OpenAI Logo",
  },
  {
    src: "https://svgl.app/library/turso-wordmark-light.svg",
    alt: "Turso Logo",
  },
  {
    src: "https://svgl.app/library/vercel_wordmark.svg",
    alt: "Vercel Logo",
  },
  {
    src: "https://svgl.app/library/github_wordmark_light.svg",
    alt: "GitHub Logo",
  },
  {
    src: "https://svgl.app/library/claude-ai-wordmark-icon_light.svg",
    alt: "Claude AI Logo",
  },
  {
    src: "https://svgl.app/library/clerk-wordmark-light.svg",
    alt: "Clerk Logo",
  },
];
