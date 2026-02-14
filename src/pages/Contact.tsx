import React from 'react'
import { useState } from 'react'

export default function Contact(){
  const [name,setName]=useState('')
  const [email,setEmail]=useState('')
  const [message,setMessage]=useState('')
  const [errors,setErrors]=useState<string[]>([])

  function validate(){
    const errs:string[]=[]
    if(!name) errs.push('Name is required')
    if(!email || !/^[^@\s]+@[^@\s]+\.[^@\s]+$/.test(email)) errs.push('Valid email required')
    if(!message) errs.push('Message is required')
    setErrors(errs)
    return errs.length===0
  }

  function submit(e:React.FormEvent){
    e.preventDefault()
    if(!validate()) return
    alert('Form submitted (demo)')
  }

  return (
    <div className="container mx-auto px-4 py-12" id="contact">
      <h1 className="text-3xl font-bold mb-6">Contact</h1>
      <form onSubmit={submit} noValidate className="max-w-xl">
        {errors.length>0 && (
          <div className="mb-4 text-red-600" role="alert">
            <ul>
              {errors.map(e=> <li key={e}>{e}</li>)}
            </ul>
          </div>
        )}

        <label className="block mb-2">
          <span className="text-sm">Name</span>
          <input value={name} onChange={e=>setName(e.target.value)} className="mt-1 block w-full border rounded px-3 py-2" />
        </label>

        <label className="block mb-2">
          <span className="text-sm">Email</span>
          <input value={email} onChange={e=>setEmail(e.target.value)} className="mt-1 block w-full border rounded px-3 py-2" />
        </label>

        <label className="block mb-4">
          <span className="text-sm">Message</span>
          <textarea value={message} onChange={e=>setMessage(e.target.value)} className="mt-1 block w-full border rounded px-3 py-2 h-32" />
        </label>

        <button className="bg-[var(--color-primary)] text-white px-4 py-2 rounded">Send</button>

        <section className="mt-8">
          <h2 className="text-lg font-semibold">Offices</h2>
          <ul className="list-disc pl-5 mt-2">
            <li>Bangalore — Address</li>
            <li>Doha — Address</li>
          </ul>
        </section>
      </form>
    </div>
  )
}
