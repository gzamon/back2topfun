import * as React from "react"

export function Label(props: React.LabelHTMLAttributes<HTMLLabelElement>) {
  const {className, ...rest} = props
  return <label {...rest} className={["text-sm text-gray-700", className].filter(Boolean).join(" ")} />
}

export default Label