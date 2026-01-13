"use client"

import { useState, useEffect, useCallback } from "react"
import { Task, Priority, Status } from "../types"
import { getTasks, saveTasks } from "../storage"
import {
  isTodayDate,
  isUpcomingDate,
  sortTasksByPriority,
  sortTasksByDate,
  sortTasksByCreatedAt,
  getTodayDateString,
  getTomorrowDateString,
} from "../utils"

export function useTasks() {
  const [tasks, setTasks] = useState<Task[]>([])

  // Load tasks from localStorage on mount
  useEffect(() => {
    setTasks(getTasks())
  }, [])

  // Save to localStorage whenever tasks change
  useEffect(() => {
    saveTasks(tasks)
  }, [tasks])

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
    updateTask(id, { deadline: tomorrow })
  }, [updateTask])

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

  return {
    tasks,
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
  }
}
