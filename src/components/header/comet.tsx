import * as React from "react"

// Adapted from https://codepen.io/rdilorenzo73/pen/GRMavqY
const SPAWN_MS = 1000
const MAX_COMETS = 100

interface Comet {
  id: number
  x: number
  y: number
}

const prefersReducedMotion = () =>
  window.matchMedia?.("(prefers-reduced-motion: reduce)").matches ?? false

const CometField = () => {
  const [comets, setComets] = React.useState<Comet[]>([])
  const fieldRef = React.useRef<HTMLDivElement>(null)

  React.useEffect(() => {
    if (prefersReducedMotion()) return undefined

    const spawn = () => {
      const field = fieldRef.current
      const header = field?.parentElement?.getBoundingClientRect()
      const width = header?.width || field?.clientWidth || window.innerWidth
      const height = header?.height || field?.clientHeight || window.innerHeight
      let x = Math.round(Math.random() * width)
      let y = Math.round(Math.random() * height)

      // The field is rotated, so map a random header point back into it.
      if (field && header && typeof DOMMatrix !== "undefined") {
        const matrix = new DOMMatrix(getComputedStyle(field).transform)
        const [originX, originY] = getComputedStyle(field)
          .transformOrigin.split(" ")
          .map(value => parseFloat(value))

        if (
          matrix.isInvertible &&
          Number.isFinite(originX) &&
          Number.isFinite(originY)
        ) {
          const point = matrix
            .inverse()
            .transformPoint(new DOMPoint(x - originX, y - originY))
          x = Math.round(point.x + originX)
          y = Math.round(point.y + originY)
        }
      }

      setComets(current => {
        const next = [
          ...current,
          {
            id: Date.now() + Math.random(),
            x,
            y,
          },
        ]

        return next.length > MAX_COMETS
          ? next.slice(next.length - MAX_COMETS)
          : next
      })
    }

    const interval = window.setInterval(spawn, SPAWN_MS)
    return () => window.clearInterval(interval)
  }, [])

  return (
    <div className="comets" ref={fieldRef} aria-hidden="true">
      {comets.map(comet => (
        <span
          key={comet.id}
          className="comet"
          style={{ left: `${comet.x}px`, top: `${comet.y}px` }}
          onAnimationEnd={() =>
            setComets(current => current.filter(item => item.id !== comet.id))
          }
        />
      ))}
    </div>
  )
}

export default CometField
