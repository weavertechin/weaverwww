import React from 'react'

export default function Blog(){
  return (
    <div className="container mx-auto px-4 py-12">
      <h1 className="text-3xl font-bold mb-6">Blog</h1>
      <div className="grid md:grid-cols-2 gap-6">
        {[1,2,3,4].map(n=> (
          <article key={n} className="p-4 border rounded">
            <h3 className="font-semibold">Article {n}</h3>
            <p className="text-sm text-slate-600">Excerpt</p>
          </article>
        ))}
      </div>
    </div>
  )
}
