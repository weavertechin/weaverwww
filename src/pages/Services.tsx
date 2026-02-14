import React from 'react'

export default function Services(){
  return (
    <div className="container mx-auto px-4 py-12">
      <h1 className="text-3xl font-bold mb-6">Services</h1>
      <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-6">
        {["Cloud & DevOps","Custom Software","Data & AI","Security & Compliance","Digital Transformation","Managed Services"].map(s=> (
          <article key={s} className="p-6 border rounded">
            <h3 className="font-semibold">{s}</h3>
            <p className="text-sm text-slate-600 mt-2">Longer description for {s}.</p>
          </article>
        ))}
      </div>
    </div>
  )
}
