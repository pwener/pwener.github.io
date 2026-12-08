import * as React from "react"
import { act, render } from "@testing-library/react"

import Comet from "../comet"

describe("Comet component", () => {
  beforeEach(() => {
    jest.useFakeTimers()
    window.matchMedia = jest.fn().mockReturnValue({ matches: false })
  })

  afterEach(() => {
    jest.useRealTimers()
  })

  it("stays hidden until a random delay, then crosses the header", () => {
    const { container } = render(<Comet />)

    expect(container.querySelector(".comet")).toBeNull()

    act(() => {
      jest.advanceTimersByTime(6000)
    })

    const comet = container.querySelector(".comet")
    expect(comet).not.toBeNull()
    expect(comet?.className).toMatch(/comet--(ltr|rtl)/)
    expect(comet?.getAttribute("aria-hidden")).toBe("true")
  })

  it("waits again after a crossing finishes", () => {
    const { container } = render(<Comet />)

    act(() => {
      jest.advanceTimersByTime(6000)
    })

    const comet = container.querySelector(".comet")
    act(() => {
      comet?.dispatchEvent(new Event("animationend", { bubbles: true }))
    })

    expect(container.querySelector(".comet")).toBeNull()

    act(() => {
      jest.advanceTimersByTime(8999)
    })
    expect(container.querySelector(".comet")).toBeNull()

    act(() => {
      jest.advanceTimersByTime(22000)
    })
    expect(container.querySelector(".comet")).not.toBeNull()
  })

  it("does not fly when reduced motion is preferred", () => {
    window.matchMedia = jest.fn().mockReturnValue({ matches: true })
    const { container } = render(<Comet />)

    act(() => {
      jest.advanceTimersByTime(30000)
    })

    expect(container.querySelector(".comet")).toBeNull()
  })
})
