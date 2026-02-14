import React from 'react'

export default function LanguageToggle(){
  return (
    <div className="flex items-center gap-2">
      <button aria-label="Switch to English" className="px-2 py-1 border rounded">EN</button>
      <button aria-label="Switch to Arabic" className="px-2 py-1 border rounded">AR</button>
    </div>
  )
}
