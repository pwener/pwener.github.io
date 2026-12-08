import "./style.css"

import * as React from "react"

import BurguerMenu from "../../components/menu/menu"
import Footer from "../../components/footer/footer"
import { StaticImage } from "gatsby-plugin-image"

const AboutPage = () => {
  return (
    <>
      <BurguerMenu />
      <div className="page-wrapper">
        <div className="about">
          <StaticImage
            className="bio-avatar"
            layout="constrained"
            formats={["auto", "webp", "avif"]}
            src="../../images/me.jpg"
            width={150}
            height={150}
            quality={100}
            alt="Profile picture"
          />
          <h2 className="about-header">About me</h2>
          <div className="about-content">
            <p>
              Open to learning new things. I am constantly exploring knowledge
              outside my field of study. I love conversations about science,
              fiction, philosophy, and the arts, especially when they turn into
              wild theories about movies and series. I admire music in its many
              forms, I like to travel and play sports, and I try my hand at a
              few video games.
            </p>
            <p>
              Professionally, it all started when I was around 15. I spent hours
              designing the look of one blog or another. That drive, together
              with my fascination with the impact of social networks, which were
              still gaining momentum, led me at the time to take a technical
              course in HTML/CSS. It did not take long to realize there was so
              much to create: the world was going through a major process of
              computerization, and I was eager to be part of it. That technical
              course had shown me the tip of the iceberg; there was so much to
              learn. I then decided to take another technical course, this time
              in Java, which helped me face many later challenges and was my
              biggest motivation to study Software Engineering.
            </p>
            <p>
              At university, I became interested in several topics in Software
              Engineering. Discovering ways to bring quality to software and to
              the process of creating it became a fascination. That is basically
              the key theme I intend to write about on this blog.
            </p>
          </div>
        </div>
      </div>
      <Footer />
    </>
  )
}

export default AboutPage
