"use client";

import { motion } from "framer-motion";
import { useRouter } from "next/navigation";
import GlowingButton from "./GlowingButton";

// Reusable Hero Section Component
export default function HeroSection({
  // Content Props
  heading = "Who we are",
  headingAccent = "",
  // Optional eyebrow label rendered above the <h1>
  kicker = "",
  subheading = "We're a leader in No Code digital transformation",
  ctaText = "Book a Free Call",
  ctaLink = "/contact",
  onCtaClick,

  // Styling Props
  gradientFrom = "from-black",
  gradientVia = "via-red-700",
  gradientTo = "to-black",
  textColor = "text-white",
  patternOpacity = "opacity-30",

  // Animation Props
  animationDuration = 0.8,
  staggerDelay = 0.2,

  // Additional Content
  children,
  className = "",
}) {
  const router = useRouter();

  // Animation variants
  const containerVariants = {
    hidden: { opacity: 0 },
    visible: {
      opacity: 1,
      transition: {
        staggerChildren: staggerDelay,
        delayChildren: 0.1
      }
    }
  };

  const itemVariants = {
    hidden: { opacity: 0, y: 30 },
    visible: {
      opacity: 1,
      y: 0,
      transition: {
        type: "spring",
        stiffness: 100,
        damping: 12,
        duration: animationDuration
      }
    }
  };

  const handleCtaClick = (e) => {
    if (onCtaClick) {
      onCtaClick(e);
    } else if (ctaLink) {
      if (ctaLink.startsWith('#')) {
        e.preventDefault();
        const element = document.querySelector(ctaLink);
        if (element) {
          const yOffset = -80;
          const y = element.getBoundingClientRect().top + window.pageYOffset + yOffset;
          window.scrollTo({
            top: y,
            behavior: 'smooth'
          });
        }
      } else {
        router.push(ctaLink);
      }
    }
  };

  return (
    <section className={`relative overflow-hidden bg-gradient-to-br ${gradientFrom} ${gradientVia} ${gradientTo} ${className}`}>
      {/* Background Pattern */}
      <div
        className={`absolute inset-0 ${patternOpacity}`}
        style={{
          backgroundImage: `radial-gradient(circle at 1px 1px, white 1px, transparent 0)`,
          backgroundSize: '30px 30px'
        }}
      />

      {/* Content Container */}
      <div className="relative z-10 mx-auto px-4 sm:px-6 lg:px-8 text-center pt-24 pb-10">
        <motion.div
          variants={containerVariants}
          initial="hidden"
          animate="visible"
          className="max-w-4xl mx-auto"
        >
          {/* Eyebrow Kicker (outside H1 so H1 stays clean for SEO) */}
          {kicker && (
            <motion.p
              variants={itemVariants}
              className="font-['Manrope'] text-xs sm:text-sm font-semibold uppercase tracking-[0.2em] text-white/70 mb-5"
            >
              {kicker}
            </motion.p>
          )}

          {/* Heading */}
          <motion.h1
            variants={itemVariants}
            className={`font-['Marcellus'] text-5xl md:text-6xl lg:text-7xl ${textColor} mb-6`}
          >
            {heading} {headingAccent && (
              <span className="text-transparent bg-clip-text bg-gradient-to-r from-red-100 via-red-200 to-red-400">
                {headingAccent}
              </span>
            )}
          </motion.h1>

          {/* Subheading (Optional) */}
          {subheading && (
            <motion.p
              variants={itemVariants}
              className={`mt-8 ${textColor} text-lg font-['Manrope']`}
            >
              {subheading}
            </motion.p>
          )}

          {/* CTA Button (Optional) */}
          {ctaText && (
            <motion.div
              variants={itemVariants}
              className="mt-10 flex justify-center"
            >
              <GlowingButton
                glowColor="255,255, 255"
                spreadSize="small"
                speed="medium"
                waveCount={3}
                variant="secondary"
                onClick={handleCtaClick}
              >
                {ctaText}
              </GlowingButton>
            </motion.div>
          )}

          {/* Additional Children (for custom content) */}
          {children}
        </motion.div>
      </div>
    </section>
  );
}