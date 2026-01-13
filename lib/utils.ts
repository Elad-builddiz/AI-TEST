import { type ClassValue, clsx } from "clsx"
import { twMerge } from "tailwind-merge"
import { format, isToday, isFuture, parseISO, startOfDay } from "date-fns"
import { Task } from "./types"

export function cn(...inputs: ClassValue[]) {
  return twMerge(clsx(inputs))
}

export function formatDate(date: Date | string): string {
  const dateObj = typeof date === "string" ? parseISO(date) : date
  return format(dateObj, "EEEE, dd.MM.yyyy")
}

export function formatDateShort(date: Date | string): string {
  const dateObj = typeof date === "string" ? parseISO(date) : date
  return format(dateObj, "dd.MM.yyyy")
}

export function isTodayDate(date: Date | string | null): boolean {
  if (!date) return false
  try {
    // Handle both ISO format and YYYY-MM-DD format
    const dateStr = typeof date === "string" ? date : date.toISOString()
    const dateObj = dateStr.includes("T") ? parseISO(dateStr) : parseISO(dateStr + "T00:00:00")
    return isToday(dateObj)
  } catch (error) {
    console.error("Error parsing date:", date, error)
    return false
  }
}

export function isUpcomingDate(date: Date | string | null): boolean {
  if (!date) return false
  try {
    // Handle both ISO format and YYYY-MM-DD format
    const dateStr = typeof date === "string" ? date : date.toISOString()
    const dateObj = dateStr.includes("T") ? parseISO(dateStr) : parseISO(dateStr + "T00:00:00")
    return isFuture(startOfDay(dateObj))
  } catch (error) {
    console.error("Error parsing date:", date, error)
    return false
  }
}

export function groupTasksByDate(tasks: Task[]): Record<string, Task[]> {
  const grouped: Record<string, Task[]> = {}
  
  tasks.forEach((task) => {
    if (!task.deadline) return
    
    const dateKey = task.deadline.split("T")[0] // Get YYYY-MM-DD part
    if (!grouped[dateKey]) {
      grouped[dateKey] = []
    }
    grouped[dateKey].push(task)
  })
  
  return grouped
}

const priorityOrder: Record<"low" | "medium" | "high", number> = {
  low: 1,
  medium: 2,
  high: 3,
}

export function sortTasksByPriority(tasks: Task[]): Task[] {
  return [...tasks].sort((a, b) => {
    return priorityOrder[b.priority] - priorityOrder[a.priority]
  })
}

export function sortTasksByDate(tasks: Task[]): Task[] {
  return [...tasks].sort((a, b) => {
    if (!a.deadline && !b.deadline) return 0
    if (!a.deadline) return 1
    if (!b.deadline) return -1
    return a.deadline.localeCompare(b.deadline)
  })
}

export function sortTasksByCreatedAt(tasks: Task[]): Task[] {
  return [...tasks].sort((a, b) => {
    return a.createdAt.localeCompare(b.createdAt)
  })
}

export function getTodayDateString(): string {
  return new Date().toISOString().split("T")[0]
}

export function getTomorrowDateString(): string {
  const tomorrow = new Date()
  tomorrow.setDate(tomorrow.getDate() + 1)
  return tomorrow.toISOString().split("T")[0]
}
