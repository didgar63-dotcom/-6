'use client'
import { useState } from 'react'

export default function FactAssistModal() {
  const [open, setOpen] = useState(false)
  return (
    <div>
      <button onClick={()=>setOpen(true)} className="btn bg-[var(--gold)] text-black font-bold rounded-full">Fact Assist</button>
      {open && (
        <div className="fixed inset-0 bg-black/60 flex items-center justify-center z-50">
          <div className="card max-w-md">
            <h3 className="text-xl font-bold">Fact Assist (Demo)</h3>
            <p className="mt-2 text-sm text-gray-200">This demo shows warnings & suggestions before publishing.</p>
            <div className="mt-4 flex justify-end gap-2">
              <button onClick={()=>setOpen(false)} className="btn bg-gray-200 text-black rounded-lg">Close</button>
            </div>
          </div>
        </div>
      )}
    </div>
  )
}
