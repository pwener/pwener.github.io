export type Experience = {
  title: string
  role: string
  date: string
  description: string
}

export type Contact = {
  email: string
  number: string
  address: string
  github: string
  linkedin: string
}

export type Education = {
  name: string
  description: string
}

export type Skills = {
  name: string
  percent: number
}

export interface CurriculumProps {
  headers: Array<string>
  name: string
  role: string
  experiences: Array<Experience>
  contact: Contact
  education: Array<Education>
  skills: Array<Skills>
}

export interface LeftProps {
  experiences: Array<Experience>
  headers: Array<string>
}

export interface RightProps {
  contact: Contact
  education: Array<Education>
  skills: Array<Skills>
  headers: Array<string>
}
