"use client"

import { useState, useEffect } from "react"
import { useTasksContext } from "@/lib/contexts/tasks-context"
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from "@/components/ui/select"
import { Input } from "@/components/ui/input"
import { Button } from "@/components/ui/button"
import { Badge } from "@/components/ui/badge"
import { Plus } from "lucide-react"

interface CategorySelectProps {
  value: string | null
  onValueChange: (value: string | null) => void
}

export function CategorySelect({ value, onValueChange }: CategorySelectProps) {
  const { categories, createCategory } = useTasksContext()
  const [isAddingNew, setIsAddingNew] = useState(false)
  const [newCategoryName, setNewCategoryName] = useState("")
  // #region agent log
  useEffect(() => {
    fetch('http://127.0.0.1:7243/ingest/d9302b10-45c2-4254-bbac-256243501ce1',{method:'POST',headers:{'Content-Type':'application/json'},body:JSON.stringify({location:'category-select.tsx:22',message:'CategorySelect value prop changed',data:{value,isAddingNew,selectedCategory:categories.find((cat) => cat.id === value)?.name},timestamp:Date.now(),sessionId:'debug-session',runId:'run1',hypothesisId:'C'})}).catch(()=>{});
  }, [value, categories, isAddingNew]);
  // #endregion

  const handleAddCategory = () => {
    if (newCategoryName.trim()) {
      const newCategory = createCategory(newCategoryName.trim())
      onValueChange(newCategory.id)
      setNewCategoryName("")
      setIsAddingNew(false)
    }
  }

  const handleValueChange = (newValue: string) => {
    if (newValue === "none") {
      onValueChange(null)
    } else if (newValue === "__add_new__") {
      setIsAddingNew(true)
    } else {
      onValueChange(newValue)
    }
  }

  const selectedCategory = categories.find((cat) => cat.id === value)

  return (
    <div className="space-y-2">
      {!isAddingNew && (
        <Select value={value || "none"} onValueChange={handleValueChange}>
          <SelectTrigger className="h-11 shadow-sm">
            <SelectValue placeholder="Select category">
              {selectedCategory ? (
                <Badge variant="secondary" className="font-medium">{selectedCategory.name}</Badge>
              ) : (
                <span className="text-muted-foreground">Select category</span>
              )}
            </SelectValue>
          </SelectTrigger>
          <SelectContent>
            <SelectItem value="none">No category</SelectItem>
            {categories.map((category) => (
              <SelectItem key={category.id} value={category.id}>
                <div className="flex items-center gap-2">
                  {category.color && (
                    <div
                      className="h-3 w-3 rounded-full border"
                      style={{ backgroundColor: category.color }}
                    />
                  )}
                  {category.name}
                </div>
              </SelectItem>
            ))}
            <SelectItem value="__add_new__" className="text-primary font-medium">
              <div className="flex items-center gap-2">
                <Plus className="h-4 w-4" />
                Add new category
              </div>
            </SelectItem>
          </SelectContent>
        </Select>
      )}

      {isAddingNew && (
        <div className="flex gap-2 p-3 bg-blue-50 rounded-lg border border-blue-100">
          <Input
            placeholder="Category name"
            value={newCategoryName}
            onChange={(e) => setNewCategoryName(e.target.value)}
            onKeyDown={(e) => {
              if (e.key === "Enter") {
                handleAddCategory()
              } else if (e.key === "Escape") {
                setIsAddingNew(false)
                setNewCategoryName("")
              }
            }}
            autoFocus
            className="h-9"
          />
          <Button type="button" onClick={handleAddCategory} size="sm" className="h-9">
            Add
          </Button>
          <Button
            type="button"
            onClick={() => {
              setIsAddingNew(false)
              setNewCategoryName("")
            }}
            variant="outline"
            size="sm"
            className="h-9"
          >
            Cancel
          </Button>
        </div>
      )}
    </div>
  )
}
