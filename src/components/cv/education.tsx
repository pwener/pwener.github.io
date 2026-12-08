import React from "react"

import type { Education as EducationItem } from "./interface"

const Education = ({ education }: { education: Array<EducationItem> }) => {
  return (
    <>
      {education.map(({ name, description }) => (
        <div>
          <h2 className="subsection-title">{name}</h2>
          <div>{description}</div>
        </div>
      ))}
    </>
  )
}

export default Education
