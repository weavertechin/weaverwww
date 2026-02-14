import React from 'react'

export default function About(){
  return (
    <div className="container mx-auto px-4 py-12">
      <h1 className="text-3xl font-bold mb-6">About Us</h1>
      <p className="text-slate-700">We are an IT consultancy with teams in India and Qatar. Our mission is to help enterprises build reliable products.</p>

      <section className="mt-8">
        <h2 className="text-2xl font-semibold mb-4">Our team</h2>
        <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-6">
          {["Alice","Bob","Charlie"].map(n => (
            <div key={n} className="p-4 border rounded">
              <div className="h-24 bg-slate-100 mb-3" />
              <h3 className="font-medium">{n}</h3>
              <p className="text-sm text-slate-600">Role description</p>
            </div>
          ))}
        </div>
      </section>

      <section className="mt-8">
        <h2 className="text-2xl font-semibold mb-4">Offices</h2>
        <ul className="list-disc pl-5">
          <li>Bangalore, India</li>
          <li>Doha, Qatar</li>
        </ul>
      </section>
    </div>
  )
}
