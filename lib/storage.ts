import { Task, Category } from "./types"

const TASKS_STORAGE_KEY = "tasks"
const CATEGORIES_STORAGE_KEY = "categories"

export function getTasks(): Task[] {
  if (typeof window === "undefined") return []
  
  try {
    const stored = localStorage.getItem(TASKS_STORAGE_KEY)
    if (!stored) return []
    return JSON.parse(stored) as Task[]
  } catch (error) {
    console.error("Error reading tasks from localStorage:", error)
    return []
  }
}

export function saveTasks(tasks: Task[]): void {
  if (typeof window === "undefined") return
  
  try {
    localStorage.setItem(TASKS_STORAGE_KEY, JSON.stringify(tasks))
  } catch (error) {
    console.error("Error saving tasks to localStorage:", error)
  }
}

export function getCategories(): Category[] {
  if (typeof window === "undefined") return []
  
  try {
    const stored = localStorage.getItem(CATEGORIES_STORAGE_KEY)
    if (!stored) return []
    return JSON.parse(stored) as Category[]
  } catch (error) {
    console.error("Error reading categories from localStorage:", error)
    return []
  }
}

export function saveCategories(categories: Category[]): void {
  if (typeof window === "undefined") return
  
  try {
    localStorage.setItem(CATEGORIES_STORAGE_KEY, JSON.stringify(categories))
  } catch (error) {
    console.error("Error saving categories to localStorage:", error)
  }
}
