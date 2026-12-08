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

  it("spawns a streak on the pen's interval", () => {
    const { container } = render(<Comet />)

    expect(container.querySelector(".comets")).not.toBeNull()
    expect(container.querySelector(".comet")).toBeNull()

    act(() => {
      jest.advanceTimersByTime(1500)
    })

    const comet = container.querySelector(".comet")
    expect(comet).not.toBeNull()
    expect(comet?.style.left).toMatch(/px$/)
    expect(comet?.style.top).toMatch(/px$/)
  })

  it("removes a streak when its animation finishes", () => {
    const { container } = render(<Comet />)

    act(() => {
      jest.advanceTimersByTime(1500)
    })

    const comet = container.querySelector(".comet")
    act(() => {
      comet?.dispatchEvent(new Event("animationend", { bubbles: true }))
    })

    expect(container.querySelector(".comet")).toBeNull()
  })

  it("does not spawn when reduced motion is preferred", () => {
    window.matchMedia = jest.fn().mockReturnValue({ matches: true })
    const { container } = render(<Comet />)

    act(() => {
      jest.advanceTimersByTime(6000)
    })

    expect(container.querySelector(".comet")).toBeNull()
  })
})
