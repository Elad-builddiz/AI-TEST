"use client"

import { useState, useEffect, useCallback } from "react"
import { Category } from "../types"
import { getCategories, saveCategories } from "../storage"

export function useCategories() {
  const [categories, setCategories] = useState<Category[]>([])

  // Load categories from localStorage on mount
  useEffect(() => {
    setCategories(getCategories())
  }, [])

  // Save to localStorage whenever categories change
  useEffect(() => {
    if (categories.length > 0 || getCategories().length > 0) {
      saveCategories(categories)
    }
  }, [categories])

  const createCategory = useCallback(
    (name: string, color?: string) => {
      // Check if category with same name already exists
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
      // Only delete if not used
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

  return {
    categories,
    createCategory,
    deleteCategory,
    getCategoryById,
  }
}
