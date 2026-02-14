import React from 'react'
import { motion } from 'framer-motion'

export default function Home(){
  return (
    <div className="container mx-auto px-4 py-12">
      <motion.section initial={{ opacity:0, y: 10}} animate={{opacity:1, y:0}} transition={{duration:0.6}} className="grid md:grid-cols-2 gap-8 items-center">
        <div>
          <h1 className="text-4xl font-extrabold mb-4">IT Consultancy for India & Qatar</h1>
          <p className="text-lg text-slate-600 mb-6">We build secure, scalable cloud and software solutions for enterprises operating across India and the Gulf.</p>
          <div className="flex gap-3">
            <a className="bg-[var(--color-primary)] text-white px-4 py-2 rounded" href="#contact">Get in touch</a>
            <a className="border px-4 py-2 rounded" href="#services">Our services</a>
          </div>
        </div>
        <div className="h-64 bg-gradient-to-br from-emerald-200 to-violet-200 rounded-md" aria-hidden />
      </motion.section>

      <section id="services" className="mt-16">
        <h2 className="text-2xl font-semibold mb-6">Services</h2>
        <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-6">
          {["Cloud & DevOps","Custom Software","Data & AI","Security & Compliance","Digital Transformation","Managed Services"].map(s=> (
            <article key={s} className="p-6 border rounded">
              <h3 className="font-semibold">{s}</h3>
              <p className="text-sm text-slate-600 mt-2">Brief description of {s} offering.</p>
            </article>
          ))}
        </div>
      </section>

      <section className="mt-16">
        <h2 className="text-2xl font-semibold mb-6">Testimonials</h2>
        <div className="p-6 border rounded">"Great partner for our Gulf expansion." — Client</div>
      </section>

      <section className="mt-16">
        <h2 className="text-2xl font-semibold mb-6">Regional presence</h2>
        <div className="grid md:grid-cols-2 gap-6 items-center">
          <div>
            <ul className="list-disc pl-5 text-slate-700">
              <li>India — Bangalore, Mumbai</li>
              <li>Qatar — Doha</li>
            </ul>
          </div>
          <div className="h-48 bg-slate-100 rounded flex items-center justify-center">Interactive map placeholder</div>
        </div>
      </section>
    </div>
  )
}
