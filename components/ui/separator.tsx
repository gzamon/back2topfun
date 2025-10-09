import * as React from "react"

export function Separator({className}: {className?: string}) {
  return <div role="separator" aria-orientation="horizontal" className={["h-px w-full bg-white/10", className].filter(Boolean).join(" ")} />
}

export default Separator