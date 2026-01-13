"use client"

import { Task } from "@/lib/types"
import { useTasksContext } from "@/lib/contexts/tasks-context"
import { formatDateShort } from "@/lib/utils"
import { parseISO } from "date-fns"
import { Checkbox } from "@/components/ui/checkbox"
import { Badge } from "@/components/ui/badge"
import { Button } from "@/components/ui/button"
import { Pencil, Trash2, Calendar } from "lucide-react"
import { useState } from "react"

interface TaskItemProps {
  task: Task
  onEdit: (task: Task) => void
}

const priorityColors = {
  low: "bg-green-100 text-green-800 border-green-200",
  medium: "bg-yellow-100 text-yellow-800 border-yellow-200",
  high: "bg-red-100 text-red-800 border-red-200",
}

export function TaskItem({ task, onEdit }: TaskItemProps) {
  const { toggleComplete, deleteTask, postponeTask, getCategoryById } = useTasksContext()
  const category = getCategoryById(task.categoryId)

  const handleToggleComplete = () => {
    toggleComplete(task.id)
  }

  const handleDelete = () => {
    if (confirm("Are you sure you want to delete this task?")) {
      deleteTask(task.id)
    }
  }

  const handlePostpone = () => {
    postponeTask(task.id)
  }

  return (
    <div
      className={`group flex items-start gap-4 rounded-lg border bg-white p-4 shadow-sm transition-all hover:shadow-md hover:border-primary/20 ${
        task.status === "completed" ? "opacity-60 bg-gray-50" : ""
      }`}
    >
      <Checkbox
        checked={task.status === "completed"}
        onCheckedChange={handleToggleComplete}
        className="mt-1 shrink-0 h-5 w-5"
      />
      <div className="flex-1 min-w-0 space-y-3">
        <div className="flex items-start justify-between gap-2">
          <h3
            className={`text-base font-semibold break-words ${
              task.status === "completed" ? "line-through text-muted-foreground" : "text-gray-800"
            }`}
          >
            {task.title}
          </h3>
        </div>
        <div className="flex flex-wrap items-center gap-2">
          <Badge
            variant="outline"
            className={`${priorityColors[task.priority]} text-xs font-medium px-2 py-0.5`}
          >
            {task.priority.charAt(0).toUpperCase() + task.priority.slice(1)}
          </Badge>
          {category && (
            <Badge variant="secondary" className="text-xs font-medium px-2 py-0.5">{category.name}</Badge>
          )}
          {task.deadline && (
            <span className="text-xs text-muted-foreground font-medium px-2 py-0.5 bg-gray-100 rounded">
              {formatDateShort(task.deadline.includes("T") ? task.deadline : task.deadline + "T00:00:00")}
            </span>
          )}
        </div>
      </div>
      <div className="flex items-center gap-1 shrink-0 opacity-100 sm:opacity-0 transition-opacity sm:group-hover:opacity-100">
        {task.status === "active" && (
          <>
            <Button
              variant="ghost"
              size="icon"
              onClick={() => onEdit(task)}
              className="h-9 w-9 hover:bg-blue-50 hover:text-blue-600"
            >
              <Pencil className="h-4 w-4" />
            </Button>
            {task.deadline && (
              <Button
                variant="ghost"
                size="icon"
                onClick={handlePostpone}
                className="h-9 w-9 hover:bg-purple-50 hover:text-purple-600"
                title="Move to tomorrow"
              >
                <Calendar className="h-4 w-4" />
              </Button>
            )}
            <Button
              variant="ghost"
              size="icon"
              onClick={handleDelete}
              className="h-9 w-9 text-destructive hover:bg-red-50 hover:text-red-600"
            >
              <Trash2 className="h-4 w-4" />
            </Button>
          </>
        )}
      </div>
    </div>
  )
}
