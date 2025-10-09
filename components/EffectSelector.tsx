"use client"

import {cn} from "@/lib/utils"
import {useTranslations} from "next-intl"
import {EffectId} from "@/lib/effects"

export function EffectSelector({
  effects,
  selected,
  onSelect
}: {
  effects: EffectId[]
  selected: EffectId
  onSelect: (id: EffectId) => void
}) {
  const t = useTranslations("app.effects.items")
  const list = Array.isArray(effects) ? effects : []

  return (
    <ul className="grid grid-cols-2 gap-2 md:grid-cols-1">
      {list.map((id) => {
        const active = id === selected
        return (
          <li key={id}>
            <button
              aria-pressed={active}
              onClick={() => onSelect(id)}
              className={cn(
                "group w-full rounded-xl border px-4 py-3 text-left text-sm font-medium transition focus:outline-none focus-visible:ring-2 focus-visible:ring-primary-500",
                active
                  ? "btn-primary-selected"
                  : "btn-outline"
              )}
            >
              <div className="flex items-center justify-between">
                <span className="font-medium">{t(`${id}.name`)}</span>
                <span
                  className={cn(
                    "h-2 w-2 rounded-full transition",
                    active ? "bg-emerald-500" : "bg-white/20 group-hover:bg-white/30"
                  )}
                />
              </div>
            </button>
          </li>
        )
      })}
    </ul>
  )
}