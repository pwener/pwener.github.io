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
            <p>Hello web traveler! My name is Phelipe Wener and I'm a software engineer.</p>
            <p>
            Professionally, it all started back in 2008, when I was 15 years old. I spent hours designing and writing blogs. This experience, together with my fascination with the impact of the web and social networks, led me to take some technical courses like HTML/CSS and Java. It didn't take me long to realize there was so much to create: the world was going through a major digital transformation, and I was eager to be part of it. All of this was the first motivation for me to study Software Engineering.
            </p>
            <p>
              At university, I became interested in several topics in Software
              Engineering: Quality, Architecture and Requirements specially. Discovering ways to bring quality to software and to
              the process of creating it. That's basically the key theme I intend to write about on this blog. Welcome!
            </p>
          </div>
        </div>
      </div>
      <Footer />
    </>
  )
}

export default AboutPage
