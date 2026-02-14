import React from 'react'
import { motion } from 'framer-motion'

const testimonials = [
  {id:1, text:'Excellent partner for regional expansion.', author:'CTO, FinTech'},
  {id:2, text:'Helped us scale cloud infra securely.', author:'Head of Ops'},
  {id:3, text:'Timely and professional delivery.', author:'Product Lead'}
]

export default function TestimonialCarousel(){
  return (
    <div className="overflow-hidden">
      <motion.div className="flex gap-4" animate={{ x: [0, -300, 0]}} transition={{ repeat: Infinity, duration: 8 }}>
        {testimonials.map(t=> (
          <blockquote key={t.id} className="p-4 border rounded min-w-[280px] bg-white">
            <p className="text-slate-700">{t.text}</p>
            <footer className="text-sm text-slate-500 mt-2">— {t.author}</footer>
          </blockquote>
        ))}
      </motion.div>
    </div>
  )
}
