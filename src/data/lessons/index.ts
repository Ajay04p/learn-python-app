import type { LessonContent } from '../../types'
import { module1Lessons } from './module1'
import { module2Lessons } from './module2'
import { module3Lessons } from './module3'

export const allLessonContent: LessonContent[] = [
  ...module1Lessons,
  ...module2Lessons,
  ...module3Lessons,
]

export const lessonContentById: Record<string, LessonContent> = Object.fromEntries(
  allLessonContent.map((l) => [l.id, l]),
)
