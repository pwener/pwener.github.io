import React from "react"

import { FaEnvelope } from "@react-icons/all-files/fa/FaEnvelope"
import { FaGithub } from "@react-icons/all-files/fa/FaGithub"
import { FaHome } from "@react-icons/all-files/fa/FaHome"
import { FaLinkedin } from "@react-icons/all-files/fa/FaLinkedin"
import { FaPhone } from "@react-icons/all-files/fa/FaPhone"

interface ContactProps {
  email: string
  number: string
  address: string
  github: string
  linkedin: string
}

const Contact = ({ email, number, address, github, linkedin }: ContactProps) => {
  return (
    <div>
      <div>
        {email} <FaEnvelope />
      </div>
      <div>
        {number} <FaPhone />
      </div>
      <div>
        {address} <FaHome />
      </div>
      <div>
        <a href={"https://github.com/" + github}>
          {"https://github.com/" + github}
        </a>
        &nbsp;
        <FaGithub />
      </div>
      <div>
        <a href={linkedin}>{linkedin}</a>
        &nbsp;
        <FaLinkedin />
      </div>
    </div>
  )
}

export default Contact
