"use client"

import {useState} from "react"

export function CopyButton({text, label}: {text: string; label: string}) {
  const [ok, setOk] = useState(false)
  return (
    <button
      onClick={() => {
        navigator.clipboard.writeText(text).then(() => {
          setOk(true)
          setTimeout(() => setOk(false), 1500)
        })
      }}
      className="rounded-md bg-white/10 px-3 py-1.5 text-xs hover:bg-white/15"
    >
      {ok ? "✅" : "📋"} {label}
    </button>
  )
}