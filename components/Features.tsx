"use client"

import { motion } from "framer-motion"
import {
  Heart,
  Search,
  Zap,
  Smile,
  CheckCircle2
} from "lucide-react"
import Image from "next/image"

export default function Features() {
  const benefits = [
    {
      title: "Balanced Cycle",
      text: "Feel more balanced and energized throughout every phase of your cycle.",
      icon: Heart,
      color: "bg-primary/10 text-primary"
    },
    {
      title: "Understand Your Body",
      text: "Gain deep insights into what your body needs and when it needs it.",
      icon: Search,
      color: "bg-secondary text-secondary-foreground"
    },
    {
      title: "Realistic Support",
      text: "Support your health in a simple, realistic way that fits your busy life.",
      icon: Zap,
      color: "bg-accent text-secondary-foreground"
    },
    {
      title: "Enjoyable Self-Care",
      text: "Turn self-care into something easy, intuitive, and truly enjoyable.",
      icon: Smile,
      color: "bg-primary/20 text-secondary-foreground"
    }
  ]

  return (
    <section id="features" className="py-24 bg-white">
      <div className="container mx-auto px-6">
        <div className="text-center max-w-3xl mx-auto mb-16">
          <motion.h2
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            className="text-4xl md:text-5xl font-bold mb-6 text-secondary-foreground"
          >
            Empowering Your Wellness Journey
          </motion.h2>
          <motion.p
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.1 }}
            className="text-lg text-muted-foreground"
          >
            With a calm, supportive, and expert approach, Flofuel empowers you to take control of your health naturally.
          </motion.p>
        </div>

        <div className="grid sm:grid-cols-2 lg:grid-cols-4 gap-8">
          {benefits.map((benefit, i) => (
            <motion.div
              key={benefit.title}
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              transition={{ delay: i * 0.1 }}
              viewport={{ once: true }}
              className="p-8 rounded-3xl border border-secondary/20 hover:border-primary/30 transition-all hover:shadow-xl hover:shadow-primary/5 group bg-gray-50/50"
            >
              <div className={`w-14 h-14 rounded-2xl ${benefit.color} flex items-center justify-center mb-6 group-hover:scale-110 transition-transform`}>
                <benefit.icon size={28} />
              </div>
              <h3 className="text-xl font-bold mb-4 text-secondary-foreground">{benefit.title}</h3>
              <p className="text-muted-foreground leading-relaxed">{benefit.text}</p>
            </motion.div>
          ))}
        </div>

        <motion.div
          initial={{ opacity: 0, scale: 0.95 }}
          whileInView={{ opacity: 1, scale: 1 }}
          className="mt-20 p-10 rounded-[3rem] bg-secondary/30 border border-secondary/50 flex flex-col md:flex-row items-center gap-12"
        >
          <div className="flex-1">
            <h3 className="text-3xl font-bold mb-6 text-secondary-foreground">Easy recipes and guidance tailored to each phase.</h3>
            <ul className="space-y-4">
              {[
                "Phase-specific nutrition guidance",
                "Simple, personalized meal plans",
                "Stress-free grocery lists",
                "Expert-backed wellness tips"
              ].map((item) => (
                <li key={item} className="flex items-center gap-3 text-secondary-foreground/80 font-medium">
                  <CheckCircle2 size={20} className="text-primary" />
                  {item}
                </li>
              ))}
            </ul>
          </div>
          <div className="flex-1 w-full relative aspect-video rounded-2xl overflow-hidden shadow-lg">
            <div className="absolute inset-0 bg-gradient-to-tr from-primary/20 to-transparent z-10" />
            <Image
              src="/wellness.png"
              alt="Tailored phase guidance"
              fill
              className="object-cover"
            />
          </div>
        </motion.div>
      </div>
    </section>
  )
}
