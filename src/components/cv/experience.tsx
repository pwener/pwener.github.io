import React from "react"

import type { Experience as ExperienceItem } from "./interface"

const Experience = ({ experiences }: { experiences: Array<ExperienceItem> }) => {
  return (
    <>
      {experiences.map(({ title, role, date, description }: ExperienceItem) => (
        <div>
          <h2 className="subsection-title">{title}</h2>
          <div className="role">{role}</div>
          <div>{date}</div>
          <div>{description}</div>
        </div>
      ))}
    </>
  )
}

export default Experience
