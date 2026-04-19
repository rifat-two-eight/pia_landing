"use client"

import { motion } from "framer-motion"
import { Leaf, Mail, Instagram, Twitter, Facebook } from "lucide-react"

export default function Footer() {
  return (
    <footer className="bg-secondary-foreground pt-20 pb-10 border-t border-primary/20 text-white">
      <div className="container mx-auto px-6">
        <div className="grid md:grid-cols-3 gap-12 mb-16">
          <div className="col-span-1">
            <div className="flex items-center gap-2 mb-6">
              <div className="w-8 h-8 bg-white rounded-full flex items-center justify-center text-secondary-foreground">
                <Leaf size={18} />
              </div>
              <span className="text-xl font-bold tracking-tight text-white">
                Flofuel
              </span>
            </div>
            <p className="text-secondary/80 leading-relaxed">
              Making cycle-based nutrition simple, personalized, and stress-free for women everywhere.
            </p>
          </div>

          <div>
            <h4 className="text-lg font-bold mb-6 text-white">Explore</h4>
            <ul className="space-y-4">
              {["How it Works", "Recipes", "Success Stories", "Blog"].map((item) => (
                <li key={item}>
                  <a href="#" className="text-secondary/60 hover:text-white transition-colors">{item}</a>
                </li>
              ))}
            </ul>
          </div>

          <div>
            <h4 className="text-lg font-bold mb-6 text-white">Newsletter</h4>
            <p className="text-secondary/60 mb-6">Stay in sync with your health. Weekly tips delivered to your inbox.</p>
            <div className="flex gap-2">
              <input
                type="email"
                placeholder="Your email"
                className="bg-white/10 border border-white/20 rounded-full px-4 py-2 flex-1 focus:outline-none focus:ring-2 focus:ring-primary/20 text-white placeholder:text-white/40"
              />
              <button className="bg-white text-secondary-foreground p-2 rounded-full hover:bg-secondary transition-colors">
                <Mail size={20} />
              </button>
            </div>
          </div>
        </div>

        <div className="pt-10 border-t border-white/10 flex flex-col md:flex-row justify-between items-center gap-6">
          <p className="text-sm text-secondary/40">
            © {new Date().getFullYear()} Flofuel Wellness. All rights reserved.
          </p>
          <div className="flex gap-6">
            <a href="#" className="text-secondary/60 hover:text-white transition-colors"><Instagram size={20} /></a>
            <a href="#" className="text-secondary/60 hover:text-white transition-colors"><Twitter size={20} /></a>
            <a href="#" className="text-secondary/60 hover:text-white transition-colors"><Facebook size={20} /></a>
          </div>
        </div>
      </div>
    </footer>


  )
}
