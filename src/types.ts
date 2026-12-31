export type InitiativeId = 'brandex' | 'geniusphere' | 'tribe'

export interface Initiative {
  id: InitiativeId
  badge: string
  name: string
  role: string
  summary: string
  cardBg: string
  pillBg: string
  pillText: string
  location: string
  details: string[]
  focus: { title: string; text: string }[]
  externalUrl?: string
  externalLabel?: string
}

export interface MediaItem {
  id: string
  title: string
  category: InitiativeId | 'codeclub' | 'certificates' | 'offclock'
  type: 'photo' | 'video'
  caption: string
  dateLabel: string
  duration?: string
  /** Drop your real photo/video in public/media/ and set src: '/media/your-file.jpg' */
  src?: string
  poster?: string
  bg: string
  featured?: boolean
}

export interface Experiment {
  tag: string
  tagColor: string
  title: string
  description: string
}

export interface TimelineEntry {
  year: string
  title: string
  subtitle: string
  note: string
  bg: string
}
