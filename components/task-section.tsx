"use client"

import { Task } from "@/lib/types"
import { Badge } from "@/components/ui/badge"
import { TaskItem } from "./task-item"
import { ChevronDown, ChevronUp } from "lucide-react"
import { useState } from "react"
import { formatDateShort, groupTasksByDate } from "@/lib/utils"

interface TaskSectionProps {
  title: string
  tasks: Task[]
  type: "today" | "upcoming" | "inbox"
  onEdit: (task: Task) => void
}

export function TaskSection({
  title,
  tasks,
  type,
  onEdit,
}: TaskSectionProps) {
  const [isCollapsed, setIsCollapsed] = useState(false)

  if (tasks.length === 0) {
    return (
      <div className="rounded-xl border bg-white shadow-sm p-5 sm:p-6">
        <div className="flex items-center justify-between mb-2">
          <h2 className="text-lg font-bold sm:text-xl text-gray-800">{title}</h2>
          <Badge variant="secondary" className="font-semibold">0</Badge>
        </div>
        <p className="mt-4 text-sm text-muted-foreground italic">
          No tasks in this section
        </p>
      </div>
    )
  }

  if (type === "upcoming") {
    const groupedTasks = groupTasksByDate(tasks)
    const sortedDates = Object.keys(groupedTasks).sort()

    return (
      <div className="rounded-xl border bg-white shadow-sm p-5 sm:p-6">
        <button
          onClick={() => setIsCollapsed(!isCollapsed)}
          className="flex w-full items-center justify-between hover:opacity-80 transition-opacity mb-2"
        >
          <div className="flex items-center gap-3">
            <h2 className="text-lg font-bold sm:text-xl text-gray-800">{title}</h2>
            <Badge variant="secondary" className="font-semibold">{tasks.length}</Badge>
          </div>
          {isCollapsed ? (
            <ChevronDown className="h-5 w-5 text-gray-500" />
          ) : (
            <ChevronUp className="h-5 w-5 text-gray-500" />
          )}
        </button>
        {!isCollapsed && (
          <div className="mt-4 space-y-6">
            {sortedDates.map((date) => (
              <div key={date}>
                <h3 className="mb-3 text-sm font-semibold text-gray-600 uppercase tracking-wide">
                  {formatDateShort(date)}
                </h3>
                <div className="space-y-3">
                  {groupedTasks[date].map((task) => (
                    <TaskItem key={task.id} task={task} onEdit={onEdit} />
                  ))}
                </div>
              </div>
            ))}
          </div>
        )}
      </div>
    )
  }

  return (
    <div className="rounded-xl border bg-white shadow-sm p-5 sm:p-6">
      <div className="flex items-center justify-between mb-2">
        <h2 className="text-lg font-bold sm:text-xl text-gray-800">{title}</h2>
        <Badge variant="secondary" className="font-semibold">{tasks.length}</Badge>
      </div>
      <div className="mt-4 space-y-3">
        {tasks.map((task) => (
          <TaskItem key={task.id} task={task} onEdit={onEdit} />
        ))}
      </div>
    </div>
  )
}
