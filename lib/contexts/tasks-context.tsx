"use client"

import React, { createContext, useContext, useState, useEffect, useCallback, ReactNode } from "react"
import { Task, Priority, Status, Category } from "../types"
import { getTasks, saveTasks, getCategories, saveCategories } from "../storage"
import {
  isTodayDate,
  isUpcomingDate,
  sortTasksByPriority,
  sortTasksByDate,
  sortTasksByCreatedAt,
  getTodayDateString,
  getTomorrowDateString,
} from "../utils"

interface TasksContextType {
  tasks: Task[]
  categories: Category[]
  createTask: (taskData: {
    title: string
    priority: Priority
    deadline: string | null
    categoryId: string | null
  }) => Task
  updateTask: (id: string, updates: Partial<Task>) => void
  deleteTask: (id: string) => void
  toggleComplete: (id: string) => void
  postponeTask: (id: string) => void
  getTodayTasks: () => Task[]
  getUpcomingTasks: () => Task[]
  getInboxTasks: () => Task[]
  getCompletedTodayTasks: () => Task[]
  getSortedTodayTasks: () => Task[]
  getSortedUpcomingTasks: () => Task[]
  getSortedInboxTasks: () => Task[]
  getTasksCreatedLast7Days: () => Task[]
  getTasksCompletedLast7Days: () => Task[]
  createCategory: (name: string, color?: string) => Category
  deleteCategory: (id: string, isUsed: (categoryId: string) => boolean) => void
  getCategoryById: (id: string | null) => Category | null
}

const TasksContext = createContext<TasksContextType | null>(null)

export function TasksProvider({ children }: { children: ReactNode }) {
  const [tasks, setTasks] = useState<Task[]>([])
  const [categories, setCategories] = useState<Category[]>([])
  const [isLoaded, setIsLoaded] = useState(false)

  // Load data from localStorage on mount
  useEffect(() => {
    setTasks(getTasks())
    setCategories(getCategories())
    setIsLoaded(true)
  }, [])

  // Save tasks to localStorage whenever they change
  useEffect(() => {
    if (isLoaded) {
      saveTasks(tasks)
    }
  }, [tasks, isLoaded])

  // Save categories to localStorage whenever they change
  useEffect(() => {
    if (isLoaded) {
      saveCategories(categories)
    }
  }, [categories, isLoaded])

  const createTask = useCallback(
    (taskData: {
      title: string
      priority: Priority
      deadline: string | null
      categoryId: string | null
    }) => {
      const newTask: Task = {
        id: crypto.randomUUID(),
        title: taskData.title,
        priority: taskData.priority,
        deadline: taskData.deadline,
        categoryId: taskData.categoryId,
        status: "active",
        createdAt: new Date().toISOString(),
        completedAt: null,
      }
      setTasks((prev) => [...prev, newTask])
      return newTask
    },
    []
  )

  const updateTask = useCallback((id: string, updates: Partial<Task>) => {
    setTasks((prev) =>
      prev.map((task) => (task.id === id ? { ...task, ...updates } : task))
    )
  }, [])

  const deleteTask = useCallback((id: string) => {
    setTasks((prev) => prev.filter((task) => task.id !== id))
  }, [])

  const toggleComplete = useCallback((id: string) => {
    setTasks((prev) =>
      prev.map((task) => {
        if (task.id === id) {
          const newStatus: Status =
            task.status === "active" ? "completed" : "active"
          return {
            ...task,
            status: newStatus,
            completedAt:
              newStatus === "completed" ? new Date().toISOString() : null,
          }
        }
        return task
      })
    )
  }, [])

  const postponeTask = useCallback((id: string) => {
    const tomorrow = getTomorrowDateString()
    setTasks((prev) =>
      prev.map((task) =>
        task.id === id ? { ...task, deadline: new Date(tomorrow + "T00:00:00Z").toISOString() } : task
      )
    )
  }, [])

  // Filtering functions
  const getTodayTasks = useCallback(() => {
    return tasks.filter(
      (task) => task.status === "active" && isTodayDate(task.deadline)
    )
  }, [tasks])

  const getUpcomingTasks = useCallback(() => {
    return tasks.filter(
      (task) => task.status === "active" && isUpcomingDate(task.deadline)
    )
  }, [tasks])

  const getInboxTasks = useCallback(() => {
    return tasks.filter(
      (task) => task.status === "active" && !task.deadline
    )
  }, [tasks])

  const getCompletedTodayTasks = useCallback(() => {
    const today = getTodayDateString()
    return tasks.filter(
      (task) =>
        task.status === "completed" &&
        task.completedAt &&
        task.completedAt.startsWith(today)
    )
  }, [tasks])

  // Sorting functions
  const getSortedTodayTasks = useCallback(() => {
    const todayTasks = getTodayTasks()
    const sortedByPriority = sortTasksByPriority(todayTasks)
    return sortTasksByCreatedAt(sortedByPriority)
  }, [getTodayTasks])

  const getSortedUpcomingTasks = useCallback(() => {
    const upcomingTasks = getUpcomingTasks()
    const sortedByDate = sortTasksByDate(upcomingTasks)
    return sortTasksByPriority(sortedByDate)
  }, [getUpcomingTasks])

  const getSortedInboxTasks = useCallback(() => {
    const inboxTasks = getInboxTasks()
    return sortTasksByPriority(inboxTasks)
  }, [getInboxTasks])

  // Stats functions
  const getTasksCreatedLast7Days = useCallback(() => {
    const sevenDaysAgo = new Date()
    sevenDaysAgo.setDate(sevenDaysAgo.getDate() - 7)
    
    return tasks.filter((task) => {
      const createdAt = new Date(task.createdAt)
      return createdAt >= sevenDaysAgo
    })
  }, [tasks])

  const getTasksCompletedLast7Days = useCallback(() => {
    const sevenDaysAgo = new Date()
    sevenDaysAgo.setDate(sevenDaysAgo.getDate() - 7)
    
    return tasks.filter((task) => {
      if (!task.completedAt) return false
      const completedAt = new Date(task.completedAt)
      return completedAt >= sevenDaysAgo
    })
  }, [tasks])

  // Category functions
  const createCategory = useCallback(
    (name: string, color?: string) => {
      const existing = categories.find(
        (cat) => cat.name.toLowerCase() === name.toLowerCase()
      )
      if (existing) {
        return existing
      }

      const newCategory: Category = {
        id: crypto.randomUUID(),
        name,
        color,
      }
      setCategories((prev) => [...prev, newCategory])
      return newCategory
    },
    [categories]
  )

  const deleteCategory = useCallback(
    (id: string, isUsed: (categoryId: string) => boolean) => {
      if (isUsed(id)) {
        throw new Error("Cannot delete category that is in use")
      }
      setCategories((prev) => prev.filter((cat) => cat.id !== id))
    },
    []
  )

  const getCategoryById = useCallback(
    (id: string | null) => {
      if (!id) return null
      return categories.find((cat) => cat.id === id) || null
    },
    [categories]
  )

  return (
    <TasksContext.Provider
      value={{
        tasks,
        categories,
        createTask,
        updateTask,
        deleteTask,
        toggleComplete,
        postponeTask,
        getTodayTasks,
        getUpcomingTasks,
        getInboxTasks,
        getCompletedTodayTasks,
        getSortedTodayTasks,
        getSortedUpcomingTasks,
        getSortedInboxTasks,
        getTasksCreatedLast7Days,
        getTasksCompletedLast7Days,
        createCategory,
        deleteCategory,
        getCategoryById,
      }}
    >
      {children}
    </TasksContext.Provider>
  )
}

export function useTasksContext() {
  const context = useContext(TasksContext)
  if (!context) {
    throw new Error("useTasksContext must be used within a TasksProvider")
  }
  return context
}
