import * as React from "react"
import { render } from "@testing-library/react"

import Star from "../star"

describe("Star component", () => {
  const screenSize = 800

  beforeAll(() => {
    jest.spyOn(global.Math, "random").mockReturnValue(0.5)
  })

  afterAll(() => {
    jest.restoreAllMocks()
  })

  it("renders with the correct styles", () => {
    const { container } = render(<Star screenSize={screenSize} />)
    const svg = container.querySelector("svg")

    expect(svg).not.toBeNull()
    expect(svg?.style.height).toBe("0.2rem")
    expect(svg?.style.width).toBe("0.2rem")
    expect(svg?.style.left).toBe("400px")
    expect(svg?.style.top).toBe("10rem")
  })

  it("sets animate duration correctly", () => {
    const { container } = render(<Star screenSize={screenSize} />)
    const animate = container.querySelector("animate")

    expect(animate?.getAttribute("dur")).toBe("1s")
  })
})
