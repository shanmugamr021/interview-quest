export type Level = 'advanced' | 'expert'
export type Difficulty = 'easy' | 'medium' | 'hard'

export interface Question {
  id: string
  track: string
  topic: string
  level: Level
  question: string
  options: string[]
  answer: number
  explanation: string
  tags: string[]
  hasDiagram: boolean
  /** Position of the source section in book order (lower = earlier). Quiz questions have none. */
  order?: number
  /** Sub-section inside a topic, e.g. "Day 15: Time complexity" (coding programs). */
  part?: string
  /** Coding problem statement (present when tags include "program"). */
  statement?: string
  /** Coding problem solution markdown (present when tags include "program"). */
  solution?: string
  /** Coding problem difficulty (present when tags include "program"). */
  difficulty?: Difficulty
}

export interface QuestionInput {
  id: string
  track: string
  topic: string
  level?: Level
  question: string
  options?: string[]
  answer?: number
  explanation: string
  tags: string[]
  hasDiagram?: boolean
  order?: number
  part?: string
  statement?: string
  solution?: string
  difficulty?: Difficulty
}

export interface Track {
  id: string
  title: string
  icon: string
  topics: string[]
  questions: Question[]
}

export const TRACK_META: Record<string, { title: string; icon: string; order: number }> = {
  dotnet: { title: '.NET 8 & C#', icon: '⚙️', order: 1 },
  react: { title: 'React', icon: '⚛️', order: 2 },
  azure: { title: 'Azure', icon: '☁️', order: 3 },
  angular: { title: 'Angular', icon: '🅰️', order: 4 },
  sql: { title: 'SQL Server', icon: '🗄️', order: 5 },
  'system-design': { title: 'System Design & Lead', icon: '🏗️', order: 6 },
  coding: { title: 'Coding Programs', icon: '💻', order: 7 },
  dsa: { title: 'DSA', icon: '🧩', order: 8 },
  pyscaler: { title: 'Python (Scaler)', icon: '🐍', order: 9 },
  sqlscaler: { title: 'SQL (Scaler)', icon: '🗃️', order: 10 },
}
