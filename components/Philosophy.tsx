"use client"

import { motion } from "framer-motion"
import { Quote } from "lucide-react"

export default function Philosophy() {
  return (
    <section id="philosophy" className="py-24 bg-white relative overflow-hidden">
      {/* Decorative Circles */}
      <div className="absolute top-0 right-0 w-[40rem] h-[40rem] bg-secondary/20 rounded-full -translate-y-1/2 translate-x-1/3 blur-3xl -z-10" />
      <div className="absolute bottom-0 left-0 w-[30rem] h-[30rem] bg-primary/10 rounded-full translate-y-1/3 -translate-x-1/4 blur-3xl -z-10" />

      <div className="container mx-auto px-6">
        <div className="max-w-4xl mx-auto text-center">
          <motion.div
            initial={{ opacity: 0, scale: 0.8 }}
            whileInView={{ opacity: 1, scale: 1 }}
            className="inline-flex items-center justify-center w-16 h-16 bg-white rounded-full shadow-lg mb-10 text-primary"
          >
            <Quote size={32} />
          </motion.div>

          <motion.h2
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            className="text-3xl md:text-5xl font-bold mb-12 text-secondary-foreground leading-tight"
          >
            Flofuel is built on the belief that your body already knows what it needs.
          </motion.h2>

          <div className="grid md:grid-cols-2 gap-12 text-left">
            <motion.div
              initial={{ opacity: 0, x: -30 }}
              whileInView={{ opacity: 1, x: 0 }}
              className="space-y-6"
            >
              <p className="text-xl text-muted-foreground leading-relaxed">
                Instead of forcing rigid routines, we help you listen, adapt, and nourish yourself in a way that feels natural and effortless.
              </p>
              <p className="text-lg text-muted-foreground leading-relaxed">
                This is not about perfection—it's about small, consistent choices that support you every day.
              </p>
            </motion.div>

            <motion.div
              initial={{ opacity: 0, x: 30 }}
              whileInView={{ opacity: 1, x: 0 }}
              className="p-8 bg-accent/30 rounded-[2rem] border border-accent"
            >
              <h4 className="text-2xl font-bold mb-6 text-secondary-foreground">Our Space</h4>
              <p className="text-muted-foreground leading-relaxed mb-6">
                More than a tool, Flofuel is a space where women explore, learn, and connect through cycle-aligned wellness—online and in real life.
              </p>
              <p className="font-semibold text-primary">
                "You're already taking care of yourself. Flofuel helps everything you're doing work even better."
              </p>
            </motion.div>
          </div>
        </div>
      </div>
    </section>
  )
}
