"use client"

import { Task } from "@/lib/types"
import { TaskSection } from "./task-section"

interface TaskListProps {
  todayTasks: Task[]
  upcomingTasks: Task[]
  inboxTasks: Task[]
  onEdit: (task: Task) => void
}

export function TaskList({
  todayTasks,
  upcomingTasks,
  inboxTasks,
  onEdit,
}: TaskListProps) {
  return (
    <div className="space-y-6">
      <TaskSection
        title="Today"
        tasks={todayTasks}
        type="today"
        onEdit={onEdit}
      />
      <TaskSection
        title="Upcoming"
        tasks={upcomingTasks}
        type="upcoming"
        onEdit={onEdit}
      />
      <TaskSection
        title="Inbox"
        tasks={inboxTasks}
        type="inbox"
        onEdit={onEdit}
      />
    </div>
  )
}
