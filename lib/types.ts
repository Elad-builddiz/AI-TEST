export type Priority = "low" | "medium" | "high"
export type Status = "active" | "completed"

export interface Task {
  id: string
  title: string
  priority: Priority
  deadline: string | null // ISO date string
  categoryId: string | null
  status: Status
  createdAt: string // ISO date string
  completedAt: string | null // ISO date string
}

export interface Category {
  id: string
  name: string
  color?: string // Tailwind class or hex color
}
