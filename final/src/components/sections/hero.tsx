"use client";

import Link from "next/link";
import { motion, useReducedMotion } from "framer-motion";
import { ArrowRight, Play } from "lucide-react";

import { Section } from "@/components/shared/section";
import { Eyebrow } from "@/components/shared/eyebrow";
import { Button } from "@/components/ui/button";
import { heroStats } from "@/data/stats";
import { staggerContainer, staggerItem } from "@/lib/animations";

/**
 * Homepage hero. The one section allowed a genuinely custom composition
 * (decorative grid + radial glow, staggered entrance) — everything below
 * it reuses <Section>/<AnimatedReveal> plainly. Self-contained and
 * reusable: drop <Hero /> into any route group that wants this exact
 * opening moment.
 */
export function Hero() {
  const shouldReduceMotion = useReducedMotion();

  return (
    <Section
      spacing="lg"
      className="relative overflow-hidden pt-20 md:pt-28"
      aria-labelledby="hero-heading"
    >
      {/* Decorative backdrop — grid + radial glow, purely presentational */}
      <div className="pointer-events-none absolute inset-0 -z-10" aria-hidden>
        <div
          className="absolute inset-0 opacity-[0.35] dark:opacity-[0.25]"
          style={{
            backgroundImage:
              "linear-gradient(to right, var(--border) 1px, transparent 1px), linear-gradient(to bottom, var(--border) 1px, transparent 1px)",
            backgroundSize: "56px 56px",
            maskImage: "radial-gradient(ellipse 80% 60% at 50% 0%, black 40%, transparent 90%)",
          }}
        />
        <div className="absolute left-1/2 top-[-10%] h-[560px] w-[560px] -translate-x-1/2 rounded-full bg-[image:var(--gradient-radial-glow)] blur-2xl" />
      </div>

      <motion.div
        initial={shouldReduceMotion ? undefined : "hidden"}
        animate={shouldReduceMotion ? undefined : "visible"}
        variants={staggerContainer}
        className="flex flex-col items-center gap-8 text-center"
      >
        <motion.div variants={staggerItem}>
          <Eyebrow>Digital Product &amp; Brand Agency</Eyebrow>
        </motion.div>

        <motion.h1
          id="hero-heading"
          variants={staggerItem}
          className="max-w-4xl text-hero font-semibold leading-[var(--text-hero--line-height)] text-balance"
        >
          We build products that
          <br className="hidden sm:block" /> <span className="gradient-text">compound</span>, not just launch
        </motion.h1>

        <motion.p
          variants={staggerItem}
          className="max-w-2xl text-balance text-lg text-muted-foreground"
        >
          Codexa is a senior-only product design and engineering studio.
          We take ambitious companies from first sketch to shipped software
          — and stay on for what happens after launch.
        </motion.p>

        <motion.div variants={staggerItem} className="flex flex-col gap-3 sm:flex-row">
          <Button asChild size="lg" className="hover-glow group">
            <Link href="/contact">
              Start a project
              <ArrowRight className="size-4 transition-transform duration-300 group-hover:translate-x-1" />
            </Link>
          </Button>
          <Button asChild variant="outline" size="lg" className="hover-lift group">
            <Link href="/work">
              <Play className="size-4" />
              View our work
            </Link>
          </Button>
        </motion.div>

        <motion.dl
          variants={staggerItem}
          className="mt-8 grid w-full max-w-3xl grid-cols-2 gap-y-8 border-t border-border pt-10 sm:grid-cols-4"
        >
          {heroStats.map((stat) => (
            <div key={stat.label} className="flex flex-col items-center gap-1">
              <dt className="sr-only">{stat.label}</dt>
              <dd className="font-display text-3xl font-semibold sm:text-4xl">{stat.value}</dd>
              <dd className="text-xs text-muted-foreground sm:text-sm">{stat.label}</dd>
            </div>
          ))}
        </motion.dl>
      </motion.div>
    </Section>
  );
}
