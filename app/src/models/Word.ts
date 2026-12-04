export type WordLevel = 'new' | 'hard' | 'learned'

export interface Word {
  id: string
  word: string
  translation: string
  context: string
  contextTranslation: string
  level: WordLevel
  nextReview: number
}