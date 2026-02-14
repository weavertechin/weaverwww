import React from 'react'

export default function CaseStudies(){
  return (
    <div className="container mx-auto px-4 py-12">
      <h1 className="text-3xl font-bold mb-6">Case Studies</h1>
      <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-6">
        {[1,2,3,4,5,6].map(n=> (
          <article key={n} className="p-4 border rounded">
            <h3 className="font-semibold">Project {n}</h3>
            <p className="text-sm text-slate-600">Summary</p>
          </article>
        ))}
      </div>
    </div>
  )
}
