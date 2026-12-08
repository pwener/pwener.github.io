import React from "react"

import type { Skills as SkillsItem } from "./interface"
import { Line } from "rc-progress"

const Skills = ({ skills }: { skills: Array<SkillsItem> }) => {
  return (
    <>
      {skills
        .sort((a, b) => b.percent - a.percent)
        .map(skill => (
          <div style={{ textAlign: "left" }}>
            <span>{skill.name}</span>
            <Line
              percent={skill.percent}
              trailWidth={3}
              strokeWidth={3}
              strokeColor="#7f8c8d"
            />
          </div>
        ))}
    </>
  )
}

export default Skills
