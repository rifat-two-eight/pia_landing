"use client"

import { motion } from "framer-motion"
import Image from "next/image"
import { ArrowRight, Sparkles } from "lucide-react"

export default function Hero() {
  return (
    <section className="relative min-h-screen flex items-center pt-24 overflow-hidden bg-white">
      <div className="container mx-auto px-6 grid md:grid-cols-2 gap-12 items-center">
        <motion.div
          initial={{ opacity: 0, x: -50 }}
          animate={{ opacity: 1, x: 0 }}
          transition={{ duration: 0.8, ease: "easeOut" }}
          className="z-10"
        >
          <div className="inline-flex items-center gap-2 bg-accent/50 border border-primary/20 text-secondary-foreground px-4 py-2 rounded-full text-sm font-semibold mb-6">
            <Sparkles size={16} className="text-primary" />
            <span>Feel in sync with your body</span>
          </div>
          <h1 className="text-5xl md:text-7xl font-bold leading-tight mb-6 text-secondary-foreground">
            Nourish Your Body <br />
            With Your Cycle
          </h1>
          <p className="text-xl text-muted-foreground mb-10 leading-relaxed max-w-xl">
            Flofuel helps women feel in sync with their bodies by making cycle-based nutrition simple, personalized, and stress-free.
          </p>
          <div className="flex flex-col sm:flex-row gap-4">
            <button className="bg-primary text-white px-8 py-4 rounded-full text-lg font-bold shadow-xl shadow-primary/20 hover:scale-105 transition-all flex items-center justify-center gap-2">
              Start Your Journey <ArrowRight size={20} />
            </button>
            <button className="bg-white/50 backdrop-blur-sm border border-secondary text-secondary-foreground px-8 py-4 rounded-full text-lg font-bold hover:bg-secondary/30 transition-all">
              Explore Recipes
            </button>
          </div>
          <div className="mt-12 flex items-center gap-4 text-muted-foreground font-medium">
            <div className="flex -space-x-3">
              {[1, 2, 3, 4].map((i) => (
                <div key={i} className="w-10 h-10 rounded-full border-2 border-white bg-secondary flex items-center justify-center overflow-hidden">
                  <span className="text-[10px] text-secondary-foreground font-bold">{i}k+</span>
                </div>
              ))}
            </div>
            <p>Joined by 40,000+ women worldwide</p>
          </div>
        </motion.div>

        <motion.div
          initial={{ opacity: 0, scale: 0.8, rotate: 5 }}
          animate={{ opacity: 1, scale: 1, rotate: 0 }}
          transition={{ duration: 1, ease: "easeOut" }}
          className="relative max-w-sm md:max-w-md mx-auto w-full"
        >
          <div className="relative z-10 rounded-3xl overflow-hidden shadow-2xl border-8 border-white aspect-[4/5]">
            <Image
              src="/hero.png"
              alt="Healthy cycle-based nutrition"
              fill
              className="object-cover"
              priority
            />
          </div>

          {/* Decorative Elements */}
          <motion.div
            animate={{ y: [0, -20, 0] }}
            transition={{ duration: 4, repeat: Infinity }}
            className="absolute -top-10 -right-10 w-32 h-32 bg-primary/20 rounded-full blur-3xl"
          />
          <motion.div
            animate={{ y: [0, 20, 0] }}
            transition={{ duration: 5, repeat: Infinity, delay: 1 }}
            className="absolute -bottom-10 -left-10 w-40 h-40 bg-secondary rounded-full blur-3xl md:blur-2xl"
          />
        </motion.div>
      </div>
    </section>
  )
}
