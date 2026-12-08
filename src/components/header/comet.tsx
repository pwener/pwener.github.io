import * as React from "react"

const randomBetween = (min: number, max: number) =>
  Math.random() * (max - min) + min

const HEADER_HEIGHT_REM = 20
const FIRST_DELAY_MS: [number, number] = [2000, 6000]
const GAP_MS: [number, number] = [9000, 22000]

type Direction = "ltr" | "rtl"

interface Flight {
  id: number
  top: number
  duration: number
  length: number
  direction: Direction
  angle: number
  drop: number
}

const createFlight = (): Flight => {
  const direction: Direction = Math.random() < 0.5 ? "ltr" : "rtl"
  const length = randomBetween(7, 13)
  const drop = (Math.random() < 0.7 ? 1 : -1) * randomBetween(1.2, 6)
  const travelPx = Math.max(window.innerWidth, 320) + length * 16
  const angleMagnitude =
    Math.atan((Math.abs(drop) * 16) / travelPx) * (180 / Math.PI)
  const angle =
    (direction === "ltr" ? 1 : -1) * (drop > 0 ? 1 : -1) * angleMagnitude

  const edge = 1.25
  const top =
    drop >= 0
      ? randomBetween(0.4, Math.max(0.8, HEADER_HEIGHT_REM - drop - edge))
      : randomBetween(
          Math.min(HEADER_HEIGHT_REM - edge, Math.abs(drop) + edge),
          HEADER_HEIGHT_REM - edge
        )

  return {
    id: Date.now() + Math.random(),
    top,
    duration: randomBetween(2.2, 3.6),
    length,
    direction,
    angle,
    drop,
  }
}

const prefersReducedMotion = () =>
  window.matchMedia?.("(prefers-reduced-motion: reduce)").matches ?? false

const Comet = () => {
  const [flight, setFlight] = React.useState<Flight | null>(null)
  const timerRef = React.useRef<number>()

  const schedule = React.useCallback((range: [number, number]) => {
    window.clearTimeout(timerRef.current)
    timerRef.current = window.setTimeout(() => {
      setFlight(createFlight())
    }, randomBetween(range[0], range[1]))
  }, [])

  React.useEffect(() => {
    if (prefersReducedMotion()) return undefined

    schedule(FIRST_DELAY_MS)
    return () => window.clearTimeout(timerRef.current)
  }, [schedule])

  if (!flight) return null

  return (
    <span
      className={`comet comet--${flight.direction}`}
      aria-hidden="true"
      onAnimationEnd={() => {
        setFlight(null)
        schedule(GAP_MS)
      }}
      style={
        {
          top: `${flight.top}rem`,
          "--comet-duration": `${flight.duration}s`,
          "--comet-length": `${flight.length}rem`,
          "--comet-angle": `${flight.angle}deg`,
          "--comet-drop": `${flight.drop}rem`,
        } as React.CSSProperties
      }
    />
  )
}

export default Comet
