"use client"

import {useState} from "react"
import {Label} from "@/components/ui/label"
import {Slider} from "@/components/ui/slider"

import {EffectParams, DEFAULT_PARAMS} from "@/lib/effects"

export function EffectControls({
  params,
  onChange,
  labels
}: {
  params: EffectParams
  onChange: (next: EffectParams) => void
  labels: {speed: string; size: string; color: string; reset: string}
}) {
  const [local, setLocal] = useState(params)

  const set = (patch: Partial<EffectParams>) => {
    const next = {...local, ...patch}
    setLocal(next)
    onChange(next)
  }

  return (
    <div className="space-y-4">
      {/* Speed */}
      <div>
        <div className="mb-2 flex items-center justify-between">
          <Label className="text-xs text-white/70">{labels.speed}</Label>
          <span className="text-xs text-white/60">{local.speed.toFixed(2)}s</span>
        </div>
        <Slider
          value={[local.speed]}
          min={0.2}
          max={3}
          step={0.05}
          onValueChange={(v) => set({speed: v[0] ?? local.speed})}
        />
      </div>

      {/* Size */}
      <div>
        <div className="mb-2 flex items-center justify-between">
          <Label className="text-xs text-white/70">{labels.size}</Label>
          <span className="text-xs text-white/60">{local.size}px</span>
        </div>
        <Slider
          value={[local.size]}
          min={64}
          max={240}
          step={2}
          onValueChange={(v) => set({size: Math.round(v[0] ?? local.size)})}
        />
      </div>

      {/* Color */}
      <div>
        <div className="mb-2 flex items-center justify-between">
          <Label className="text-xs text-white/70">{labels.color}</Label>
          <span className="text-xs text-white/60">{local.color}</span>
        </div>
        <input
          type="color"
          aria-label={labels.color}
          className="h-9 w-full cursor-pointer appearance-none rounded-md border border-white/10 bg-transparent p-1"
          value={local.color}
          onChange={(e) => set({color: e.target.value})}
        />
      </div>

      <div className="pt-1">
        <button
          onClick={() => {
            setLocal(DEFAULT_PARAMS)
            onChange(DEFAULT_PARAMS)
          }}
          className="w-full rounded-md bg-gradient-to-r from-[#7B42F6] via-[#FF52A8] to-[#00A3FF] px-3 py-2 text-sm font-medium text-white shadow-[0_0_20px_rgba(0,163,255,.35)] transition hover:brightness-110"
        >
          {labels.reset}
        </button>
      </div>
    </div>
  )
}