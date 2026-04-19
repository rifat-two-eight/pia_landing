"use client"

import { motion } from "framer-motion"
import { Moon, Sun, Cloud, Stars } from "lucide-react"

export default function Phases() {
  const phases = [
    {
      name: "Menstrual",
      days: "Days 1-5",
      description: "Focus on rest and warm, mineral-rich foods like soups and stews.",
      icon: Moon,
      color: "bg-blue-50 text-blue-600",
      accent: "border-blue-100"
    },
    {
      name: "Follicular",
      days: "Days 6-12",
      description: "Energy is rising. Incorporate fresh, light foods and fermented vegetables.",
      icon: Cloud,
      color: "bg-green-50 text-green-600",
      accent: "border-green-100"
    },
    {
      name: "Ovulatory",
      days: "Days 13-16",
      description: "Peak energy. Focus on raw veggies, fruits, and light proteins.",
      icon: Sun,
      color: "bg-orange-50 text-orange-600",
      accent: "border-orange-100"
    },
    {
      name: "Luteal",
      days: "Days 17-28",
      description: "Nurture your body with complex carbs and magnesium-rich foods.",
      icon: Stars,
      color: "bg-purple-50 text-purple-600",
      accent: "border-purple-100"
    }
  ]

  return (
    <section className="py-24 bg-white">
      <div className="container mx-auto px-6">
        <div className="flex flex-col md:flex-row justify-between items-end mb-16 gap-8">
          <div className="max-w-2xl">
            <motion.h2 
              initial={{ opacity: 0, x: -20 }}
              whileInView={{ opacity: 1, x: 0 }}
              className="text-4xl md:text-5xl font-bold mb-6 text-secondary-foreground"
            >
              Sync With Your Cycle
            </motion.h2>
            <p className="text-lg text-muted-foreground">
              Your nutritional needs change as your hormones fluctuate. We guide you through each of the four distinct phases with precision and care.
            </p>
          </div>
          <button className="bg-secondary text-secondary-foreground px-8 py-3 rounded-full font-bold hover:bg-primary hover:text-white transition-all whitespace-nowrap">
            View Sample Menu
          </button>
        </div>

        <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-6">
          {phases.map((phase, i) => (
            <motion.div
              key={phase.name}
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              transition={{ delay: i * 0.1 }}
              className={`p-8 rounded-3xl border ${phase.accent} hover:shadow-2xl hover:shadow-primary/5 transition-all group relative overflow-hidden`}
            >
              <div className={`w-12 h-12 rounded-2xl ${phase.color} flex items-center justify-center mb-6 group-hover:scale-110 transition-transform`}>
                <phase.icon size={24} />
              </div>
              <span className="text-sm font-bold text-primary mb-2 block uppercase tracking-widest">{phase.days}</span>
              <h3 className="text-2xl font-bold mb-4 text-secondary-foreground">{phase.name}</h3>
              <p className="text-muted-foreground leading-relaxed">{phase.description}</p>
              
              {/* Subtle background decoration */}
              <div className={`absolute -bottom-6 -right-6 w-24 h-24 rounded-full ${phase.color.split(' ')[0]} opacity-10 group-hover:scale-150 transition-transform`} />
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  )
}
