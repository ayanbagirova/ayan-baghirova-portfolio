/** Shared by Experience and Education — one row = one TimelineItem. */
export interface TimelineItem {
  title: string
  subtitle: string
  /** Shown in the left column of each row */
  period: string
  points: string[]
  tags: string[]
}

export const experience: TimelineItem[] = [
  {
    title: 'Frontend Developer',
    subtitle: 'Webluna Software',
    period: 'Internship',
    points: [
      'Developed responsive websites using modern frontend technologies.',
      'Translated Figma designs into functional web interfaces.',
      'Worked with frontend and backend integration.',
    ],
    tags: ['React', 'TypeScript', 'Figma'],
  },
  {
    title: 'Frontend Developer',
    subtitle: 'Globalsoft',
    period: 'Internship',
    points: ['Built web applications using HTML, CSS, JavaScript, React and other technologies.'],
    tags: ['HTML', 'CSS', 'JavaScript', 'React','Next'],
  },
 
]
